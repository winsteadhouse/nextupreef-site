'use client';
// Dosing: what you dose, today's doses, how your tank is holding, and history.
// Mirrors the app's Dosing screen (mobile/app/control/dosing.tsx): same sections, same
// rules for what is due and what counts as steady. Device health lives on Control &
// Integrations; each product links to the device that delivers it.
import { useMemo, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { DOSING_SYSTEMS, PART_OPTIONS, fromDbParam, isAppAutomated, primaryParamOf, type DosingProduct } from '@/lib/dosing-constants';
import { PARAM_LABEL, PARAM_UNIT, STABLE_SLOPE, calendarDaysBetween, fmtDose, hourLabel, parseNum, trendOf, utcHourToLocal, type Pt, type TestParam } from '@/lib/dosing-math';

export type DoseEvent = { id: string; product_id: string | null; outlet_id: string | null; amount_ml: number; dosed_at: string; source: string; note: string | null };
export type DoserLink = { hasApex: boolean; hasHydros: boolean; hasReefDose: boolean; hasJebao: boolean; outlets: { id: string; name: string; kind: string | null; seen: string | null }[] };

const DAY = 86400000;
const startOfToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
const timeLabel = (iso: string) => new Date(iso).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
const dayLabel = (iso: string) => { const t = new Date(iso).getTime(), s = startOfToday(); return t >= s ? 'Today' : t >= s - DAY ? 'Yesterday' : new Date(iso).toLocaleDateString([], { month: 'short', day: 'numeric' }); };
const fmt = (v: number, dec?: number) => (dec == null ? fmtDose(v) : String(Number(v.toFixed(dec))));
const productName = (p: DosingProduct) => `${p.product_brand ?? ''} ${p.product_name ?? ''}`.trim() || 'Dosing product';
const intervalDays = (p: DosingProduct) => { const s = (p.schedule || '').toLowerCase(); return s.startsWith('every ') ? Math.max(1, parseInt(s.replace(/[^0-9]/g, ''), 10) || 1) : 1; };
const isAsNeeded = (p: DosingProduct) => ['as_needed', 'as needed'].includes((p.schedule || '').toLowerCase()) || !p.daily_amount;
const sysOf = (p: DosingProduct) => DOSING_SYSTEMS.find((s) => s.id === p.dosing_system);
const colorOf = (p: DosingProduct) => sysOf(p)?.color ?? '#0EA5E9';
const unitOfEvent = (e: DoseEvent, products: DosingProduct[]) => (e.note?.startsWith('unit:') ? e.note.slice(5) : products.find((x) => x.id === e.product_id)?.dose_unit ?? 'mL');
const COVER_LABEL: Record<string, string> = { alk: 'Alk', ca: 'Calcium', mg: 'Magnesium', ph: 'pH', trace: 'Trace', no3: 'Nitrate', po4: 'Phosphate', carbon: 'Carbon' };

const card: CSSProperties = { background: 'var(--panel)', border: '1px solid var(--hair)', borderRadius: 'var(--r)', padding: '14px 16px' };
const pillBtn = (bg: string, fg = '#04201d'): CSSProperties => ({ display: 'inline-flex', alignItems: 'center', gap: 6, background: bg, color: fg, border: 0, borderRadius: 999, padding: '8px 14px', font: 'inherit', fontSize: 12.5, fontWeight: 800, cursor: 'pointer', whiteSpace: 'nowrap' });
const ghost: CSSProperties = { background: 'transparent', border: '1px solid var(--hair-2)', color: 'var(--mid)', borderRadius: 9, padding: '7px 12px', font: 'inherit', fontSize: 12.5, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' };

function useMounted(): boolean { return useSyncExternalStore(() => () => {}, () => true, () => false); }

function Section({ title, right, children }: { title: string; right?: ReactNode; children: ReactNode }) {
  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--hi)' }}>{title}</h2>
        {right ? <span style={{ fontSize: 12.5 }}>{right}</span> : null}
      </div>
      {children}
    </section>
  );
}

/** How a product reaches the tank, and the page that shows that device. */
function deliveryOf(p: DosingProduct, links: DoserLink): { text: string; href?: string } {
  if (p.apex_did) return { text: 'Apex outlet ' + p.apex_did, href: '/control/apex' };
  if (p.outlet_id) { const o = links.outlets.find((x) => x.id === p.outlet_id); return { text: 'Smart plug' + (o ? ' · ' + o.name : ''), href: '/control/outlets' }; }
  if (p.redsea_integration_id) return { text: 'Red Sea ReefDose' + (p.redsea_head ? ' · head ' + p.redsea_head : '') + ', set in ReefBeat', href: '/control/redsea' };
  const how = String(p.delivery ?? p.method ?? 'manual').toLowerCase();
  if (how === 'manual') return { text: 'By hand' };
  if (how === 'ato') return { text: 'Through your top-off' };
  if (how === 'reactor') return { text: 'Calcium reactor' };
  if (how === 'drip') return { text: 'Drip' };
  return { text: p.equipment_name ? 'Your doser · ' + p.equipment_name : 'Your own doser' };
}

export default function DosingClient({ userId, tank, products, events: initialEvents, series, alkEver, links, canCalc }: {
  userId: string; tank: { id: string; name: string }; products: DosingProduct[]; events: DoseEvent[]; series: Record<TestParam, Pt[]>; alkEver: number; links: DoserLink; canCalc: boolean;
}) {
  const router = useRouter();
  const mounted = useMounted();
  const [events, setEvents] = useState(initialEvents);
  const [logFor, setLogFor] = useState<string | null>(null);
  const [amt, setAmt] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const eventsByProduct = useMemo(() => {
    const m: Record<string, DoseEvent[]> = {};
    for (const e of events) if (e.product_id) (m[e.product_id] ||= []).push(e);
    return m;
  }, [events]);

  if (!mounted) return <div><h1>Dosing</h1><p style={{ color: 'var(--mid)', marginTop: 8 }}>Loading…</p></div>;

  const todayStart = startOfToday();
  const outletToday: Record<string, number> = {};
  for (const e of events) if (e.outlet_id && new Date(e.dosed_at).getTime() >= todayStart) outletToday[e.outlet_id] = (outletToday[e.outlet_id] ?? 0) + e.amount_ml;

  const scheduled = products.filter((p) => !isAsNeeded(p));
  const asNeeded = products.filter((p) => isAsNeeded(p) && !isAppAutomated(p));
  const manualDue = scheduled.filter((p) => !isAppAutomated(p) && (p.delivery ?? p.method) === 'manual');
  const ownAuto = scheduled.filter((p) => !isAppAutomated(p) && (p.delivery ?? p.method) !== 'manual');
  const appAuto = products.filter(isAppAutomated);
  const doserOutletsWithoutProduct = links.outlets.filter((o) => o.kind === 'doser' && !products.some((p) => p.outlet_id === o.id));

  async function logDose(p: DosingProduct, amount: number) {
    setErr(null);
    const { data, error } = await createClient().from('dose_events').insert({
      user_id: userId, tank_id: tank.id, product_id: p.id, amount_ml: amount, dosed_at: new Date().toISOString(),
      source: 'user_log', note: 'unit:' + (p.dose_unit || 'mL'),
    }).select('id, product_id, outlet_id, amount_ml, dosed_at, source, note').single();
    if (error || !data) { setErr("Couldn't log dose: " + (error?.message ?? 'unknown error')); return; }
    const d = data as Record<string, unknown>;
    setEvents((prev) => [{ id: String(d.id), product_id: (d.product_id as string) ?? null, outlet_id: (d.outlet_id as string) ?? null, amount_ml: Number(d.amount_ml), dosed_at: String(d.dosed_at), source: String(d.source), note: (d.note as string) ?? null }, ...prev]);
    router.refresh();
  }
  async function undo(e: DoseEvent, name: string) {
    if (!confirm(`Remove this dose?\n${name}: ${fmt(e.amount_ml)} ${unitOfEvent(e, products)} at ${timeLabel(e.dosed_at)}`)) return;
    const { error } = await createClient().from('dose_events').delete().eq('id', e.id);
    if (error) { setErr("Couldn't remove it: " + error.message); return; }
    setEvents((prev) => prev.filter((x) => x.id !== e.id));
    router.refresh();
  }
  const openLog = (p: DosingProduct) => { setLogFor(p.id); setAmt(p.daily_amount ? String(p.daily_amount) : ''); };
  // A plain function, not a component: a component defined here would remount the input on every keystroke.
  const logBox = (p: DosingProduct) => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
      <input autoFocus inputMode='decimal' value={amt} onChange={(e) => setAmt(e.target.value)} aria-label='Amount dosed'
        onKeyDown={(e) => { if (e.key === 'Enter' && parseNum(amt) > 0) { logDose(p, parseNum(amt)); setLogFor(null); } if (e.key === 'Escape') setLogFor(null); }}
        style={{ width: 110, background: 'var(--panel-2)', border: '1px solid var(--hair-2)', borderRadius: 9, padding: '8px 10px', color: 'var(--hi)', font: 'inherit', fontSize: 15, fontWeight: 800 }} />
      <span style={{ fontSize: 13, color: 'var(--mid)', fontWeight: 700 }}>{p.dose_unit || 'mL'}</span>
      <button type='button' style={{ ...pillBtn('var(--cyan)'), opacity: parseNum(amt) > 0 ? 1 : 0.5 }} disabled={!(parseNum(amt) > 0)} onClick={() => { logDose(p, parseNum(amt)); setLogFor(null); }}>Log dose</button>
      <button type='button' style={ghost} onClick={() => setLogFor(null)}>Cancel</button>
    </div>
  );

  // Balance: same rule as the app's BalanceCard.
  const balance = (['alk', 'ca', 'mg'] as TestParam[]).map((p) => {
    const pts = series[p]; const last = pts.length ? pts[pts.length - 1] : null;
    const tr = trendOf(pts, 21);
    const noisy = tr ? Math.abs(tr.slope) < 2 * tr.se : false;
    const stable = tr ? Math.abs(tr.slope) <= STABLE_SLOPE[p] || noisy : null;
    return { p, last, tr, stable, noisy };
  });

  // Last 30 days, per product: daily totals (pump-confirmed and hand-logged).
  const days = Array.from({ length: 30 }, (_, i) => startOfToday() - (29 - i) * DAY);
  const daily = (pid: string, outletId: string | null) => days.map((d) => events.filter((e) => (e.product_id === pid || (outletId && e.outlet_id === outletId && !e.product_id)) && new Date(e.dosed_at).getTime() >= d && new Date(e.dosed_at).getTime() < d + DAY).reduce((s, e) => s + e.amount_ml, 0));

  const checklist = [
    { done: products.length > 0, title: 'Add what you dose', body: 'Add every supplement in the app, whether by hand, your own pump, or a smart plug.' },
    { done: products.every((p) => (isAsNeeded(p) ? true : !!p.daily_amount && !!(p.delivery ?? p.method))), title: 'Set how much and how', body: 'Amount per day and how it is dosed, so reminders and the calculator work.' },
    { done: Math.max(alkEver, series.alk.length) >= 3, title: 'Log alk 3+ times', body: 'Test at the same time of day. Your trend and how to adjust show here.', href: '/log' },
  ];
  const left = checklist.filter((c) => !c.done).length;
  const recent = showAll ? events : events.slice(0, 12);
  const nameOfEvent = (e: DoseEvent) => { const p = products.find((x) => x.id === e.product_id); return p ? productName(p) : links.outlets.find((o) => o.id === e.outlet_id)?.name ?? 'Dose'; };

  return (
    <div style={{ maxWidth: 1180, display: 'flex', flexDirection: 'column', gap: 24, paddingBottom: 40 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12, flexWrap: 'wrap' }}>
        <div><h1>Dosing</h1><div style={{ fontSize: 13, color: 'var(--mid)', marginTop: 4 }}>{tank.name}</div></div>
        <Link href='/dosing/calculator' style={{ ...pillBtn('var(--cyan)'), textDecoration: 'none' }}>Dose calculator</Link>
      </div>
      {err ? <div role='alert' style={{ fontSize: 13, color: '#FFB4B4', background: 'rgba(255,93,93,.10)', border: '1px solid rgba(255,93,93,.35)', borderRadius: 10, padding: '10px 12px' }}>{err}</div> : null}

      {!products.length ? (
        <div style={{ ...card, textAlign: 'center', padding: 28 }}>
          <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--hi)' }}>Track what you dose</div>
          <div style={{ fontSize: 13, color: 'var(--mid)', marginTop: 8, lineHeight: 1.6 }}>Add your supplements in the NextUpReef app, whether you dose by hand, with your own pump, or through a smart plug. They show up here with a daily checklist, history and the dose calculator.</div>
        </div>
      ) : null}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: 24, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, minWidth: 0 }}>
          {asNeeded.length ? (
            <Section title='As needed'>
              {asNeeded.map((p) => {
                const last = (eventsByProduct[p.id] ?? [])[0];
                return (
                  <div key={p.id} style={{ ...card, borderLeft: '3px solid ' + colorOf(p), display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--hi)' }}>{productName(p)}</div>
                        <div style={{ fontSize: 12, color: 'var(--mid)', marginTop: 2 }}>{last ? `Last dosed ${dayLabel(last.dosed_at).toLowerCase()} · ${fmt(last.amount_ml)} ${p.dose_unit}` : 'No doses logged yet'}</div>
                      </div>
                      {logFor !== p.id ? <button type='button' style={ghost} onClick={() => openLog(p)}>+ Log dose</button> : null}
                    </div>
                    {logFor === p.id ? logBox(p) : null}
                  </div>
                );
              })}
            </Section>
          ) : null}

          {manualDue.length || ownAuto.length || appAuto.length ? (
            <Section title='Today'>
              {manualDue.map((p) => {
                const evs = eventsByProduct[p.id] ?? [];
                const every = intervalDays(p);
                const dpd = every === 1 ? Math.max(1, p.doses_per_day ?? 1) : 1;
                const per = every === 1 ? Number(p.daily_amount ?? 0) / dpd : Number(p.daily_amount ?? 0);
                const today = evs.filter((e) => new Date(e.dosed_at).getTime() >= todayStart);
                const last = evs[0];
                const daysSince = last ? calendarDaysBetween(new Date(last.dosed_at).getTime(), Date.now()) : null;
                const dueToday = every === 1 || daysSince == null || daysSince >= every;
                const done = every === 1 ? today.length >= dpd : today.length > 0;
                const nextIn = !dueToday && daysSince != null ? every - daysSince : 0;
                return (
                  <div key={p.id} style={{ ...card, borderLeft: '3px solid ' + colorOf(p), borderColor: done ? 'rgba(54,216,155,.35)' : 'var(--hair)', borderLeftColor: colorOf(p), display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--hi)' }}>{productName(p)}</div>
                        <div style={{ fontSize: 12, color: 'var(--mid)', marginTop: 2 }}>
                          {fmt(per)} {p.dose_unit}{every === 1 ? (dpd > 1 ? ` · ${today.length} of ${dpd} logged today` : ' today') : ` every ${every} days`}
                          {p.reminder_hour_utc != null ? ` · reminder ${hourLabel(utcHourToLocal(p.reminder_hour_utc))}` : ''}
                        </div>
                      </div>
                      {done ? (
                        <button type='button' style={pillBtn('rgba(54,216,155,.16)', 'var(--good)')} onClick={() => today[0] && undo(today[0], productName(p))} title='Remove this dose'>✓ {today[0] ? timeLabel(today[0].dosed_at) : 'Done'}</button>
                      ) : dueToday ? (
                        <button type='button' style={{ ...pillBtn(colorOf(p), '#fff'), opacity: per > 0 ? 1 : 0.5 }} disabled={!(per > 0)} onClick={() => logDose(p, per)}>Log {fmt(per)} {p.dose_unit}</button>
                      ) : <span style={{ fontSize: 12, color: 'var(--dim)', fontWeight: 700 }}>in {nextIn}d</span>}
                    </div>
                    {every === 1 && dpd > 1 ? <div style={{ display: 'flex', gap: 4 }}>{Array.from({ length: dpd }, (_, i) => <span key={i} style={{ flex: 1, height: 5, borderRadius: 3, background: i < today.length ? 'var(--good)' : 'var(--raised)' }} />)}</div> : null}
                  </div>
                );
              })}
              {appAuto.map((p) => {
                const target = Number(p.daily_amount ?? 0);
                const dosed = p.outlet_id ? outletToday[p.outlet_id] ?? 0 : null;
                const prog = target > 0 && dosed != null ? Math.min(1, dosed / target) : 0;
                const d = deliveryOf(p, links);
                return (
                  <div key={p.id} style={{ ...card, display: 'flex', flexDirection: 'column', gap: 9 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--hi)' }}>{productName(p)}</div>
                        <div style={{ fontSize: 12, color: 'var(--mid)', marginTop: 2 }}>{p.apex_did ? 'Runs on your Apex' : 'Smart plug'} · {target ? `${fmt(target)} mL/day${p.apex_did && p.doses_per_day ? ` in ${p.doses_per_day} doses` : ''}` : 'no schedule yet'}{d.href ? <> · <Link href={d.href} style={{ color: 'var(--cyan)', textDecoration: 'none' }}>device</Link></> : null}</div>
                      </div>
                      {dosed != null && target > 0 ? <span style={{ fontSize: 13, fontWeight: 800, color: 'var(--hi)' }}>{fmt(dosed)}/{fmt(target, 0)} mL</span> : <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--royal)' }}>{p.apex_did ? 'ON SCHEDULE' : 'AUTOMATED'}</span>}
                    </div>
                    {dosed != null && target > 0 ? <div style={{ height: 5, borderRadius: 3, background: 'var(--raised)', overflow: 'hidden' }}><div style={{ height: '100%', width: prog * 100 + '%', background: 'var(--royal)' }} /></div> : null}
                  </div>
                );
              })}
              {ownAuto.map((p) => (
                <div key={p.id} style={{ ...card, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--hi)' }}>{productName(p)}</div>
                    <div style={{ fontSize: 12, color: 'var(--mid)', marginTop: 2 }}>{p.daily_amount ? `${fmt(Number(p.daily_amount))} ${p.dose_unit}${intervalDays(p) === 1 ? '/day' : ` every ${intervalDays(p)} days`}` : 'amount not set'} · {deliveryOf(p, links).text}</div>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--dim)' }}>RUNS ITSELF</span>
                </div>
              ))}
            </Section>
          ) : null}

          {products.length ? (
            <Section title='Your products' right={<span style={{ color: 'var(--dim)' }}>Add or edit products in the app</span>}>
              <div style={{ ...card, padding: '2px 16px' }}>
                {products.map((p, i) => {
                  const param = primaryParamOf(p);
                  const sys = sysOf(p);
                  const part = p.part && p.part !== 'all' ? PART_OPTIONS.find((o) => o.id === p.part)?.label.replace(' bottle', '') : null;
                  const covered = (p.parameters_covered?.length ? p.parameters_covered : sys?.covers ?? []).map((c) => COVER_LABEL[fromDbParam(c)]).filter(Boolean);
                  const tags = [covered.length > 1 ? covered.join(' + ') : part ?? (param ? PARAM_LABEL[param] : null), sys && sys.id !== 'other' ? sys.label : null, p.strength ? 'strength set' : null].filter(Boolean).join(' · ');
                  const d = deliveryOf(p, links);
                  return (
                    <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '12px 0', borderTop: i ? '1px solid var(--hair)' : 'none' }}>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--hi)', display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ width: 8, height: 8, borderRadius: 3, background: colorOf(p), flex: 'none' }} />{productName(p)}</div>
                        <div style={{ fontSize: 12, color: 'var(--mid)', marginTop: 2 }}>{tags || 'Finish setting this up in the app'}</div>
                        <div style={{ fontSize: 11.5, color: 'var(--dim)', marginTop: 2 }}>{d.href ? <Link href={d.href} style={{ color: 'var(--cyan)', textDecoration: 'none' }}>{d.text} ›</Link> : d.text}</div>
                      </div>
                      <div style={{ textAlign: 'right', flex: 'none' }}>
                        <div style={{ fontSize: 13.5, fontWeight: 800, color: 'var(--hi)' }}>{isAsNeeded(p) ? 'As needed' : `${fmt(Number(p.daily_amount))} ${p.dose_unit}`}</div>
                        <div style={{ fontSize: 11, color: 'var(--dim)' }}>{isAsNeeded(p) ? '' : intervalDays(p) === 1 ? 'per day' + (p.doses_per_day && p.doses_per_day > 1 ? ' · ' + p.doses_per_day + ' doses' : '') : 'every ' + intervalDays(p) + ' days'}</div>
                        {!p.daily_amount && !isAsNeeded(p) ? <div style={{ fontSize: 11, color: 'var(--amber)' }}>add amount</div> : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Section>
          ) : null}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, minWidth: 0 }}>
          {balance.some((c) => c.last) ? (
            <Section title='Balance · last 3 weeks' right={<Link href='/dosing/calculator' style={{ color: 'var(--cyan)', textDecoration: 'none', fontWeight: 700 }}>Dial in ›</Link>}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 10 }}>
                {balance.map(({ p, last, tr, stable, noisy }) => {
                  const tone = tr == null ? 'dim' : stable ? 'good' : 'amber';
                  const col = tone === 'good' ? 'var(--good)' : tone === 'amber' ? 'var(--amber)' : 'var(--dim)';
                  return (
                    <Link key={p} href={'/dosing/calculator?param=' + p} style={{ ...card, padding: '12px 13px', textDecoration: 'none', borderColor: tone === 'good' ? 'rgba(54,216,155,.3)' : tone === 'amber' ? 'rgba(246,166,35,.32)' : 'var(--hair)' }}>
                      <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--mid)', display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 6, height: 6, borderRadius: 6, background: col }} />{PARAM_LABEL[p]}</div>
                      <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--hi)', marginTop: 4 }}>{last ? fmt(last.v, p === 'alk' ? 2 : 0) : '–'} <span style={{ fontSize: 11, color: 'var(--dim)', fontWeight: 600 }}>{PARAM_UNIT[p]}</span></div>
                      <div style={{ fontSize: 11.5, fontWeight: 700, color: col, marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {tr == null ? 'need 3 tests in 3 weeks' : noisy && Math.abs(tr.slope) > STABLE_SLOPE[p] ? 'no clear trend' : stable ? 'steady' : (tr.slope < 0 ? '▼ ' : '▲ ') + fmt(Math.abs(tr.slope), p === 'alk' ? 2 : 1) + '/day'}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </Section>
          ) : null}

          {left && products.length ? (
            <div style={{ ...card, borderColor: 'rgba(91,141,239,.35)' }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--hi)', marginBottom: 6 }}>Get set up · {checklist.length - left} of {checklist.length} done</div>
              {checklist.map((c) => (
                <div key={c.title} style={{ display: 'flex', gap: 10, padding: '6px 0' }}>
                  <span style={{ color: c.done ? 'var(--good)' : 'var(--dim)', fontWeight: 800 }}>{c.done ? '✓' : '○'}</span>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: c.done ? 'var(--dim)' : 'var(--hi)', textDecoration: c.done ? 'line-through' : 'none' }}>{c.href && !c.done ? <Link href={c.href} style={{ color: 'inherit' }}>{c.title}</Link> : c.title}</div>
                    {!c.done ? <div style={{ fontSize: 12, color: 'var(--mid)', marginTop: 1 }}>{c.body}</div> : null}
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          {products.length ? (
            <Section title='Last 30 days' right={<span style={{ color: 'var(--dim)' }}>amount dosed per day</span>}>
              <div style={{ ...card, display: 'flex', flexDirection: 'column', gap: 14 }}>
                {products.filter((p) => !isAsNeeded(p) || (eventsByProduct[p.id] ?? []).length).map((p) => {
                  const vals = daily(p.id, p.outlet_id ?? null);
                  const max = Math.max(...vals, Number(p.daily_amount) || 0, 0.0001);
                  const total = vals.reduce((a, b) => a + b, 0);
                  const daysDosed = vals.filter((v) => v > 0).length;
                  const target = Number(p.daily_amount) || 0;
                  return (
                    <div key={p.id}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, fontSize: 12.5 }}>
                        <span style={{ color: 'var(--hi)', fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{productName(p)}</span>
                        <span style={{ color: 'var(--mid)', flex: 'none' }}>{daysDosed ? `${fmt(total)} ${p.dose_unit} over ${daysDosed} day${daysDosed === 1 ? '' : 's'}` : 'nothing recorded'}</span>
                      </div>
                      <svg viewBox='0 0 300 40' width='100%' height={40} preserveAspectRatio='none' style={{ display: 'block', marginTop: 6 }} role='img' aria-label={`${productName(p)}: ${fmt(total)} ${p.dose_unit} in 30 days`}>
                        {!isAsNeeded(p) && target && intervalDays(p) === 1 ? <line x1={0} x2={300} y1={40 - (target / max) * 36} y2={40 - (target / max) * 36} stroke='rgba(143,161,182,.55)' strokeDasharray='3 3' strokeWidth={1} vectorEffect='non-scaling-stroke' /> : null}
                        {vals.map((v, i) => { const h = v > 0 ? Math.max(2, (v / max) * 36) : 0; return <rect key={i} x={i * 10 + 1.5} y={40 - h} width={7} height={h} rx={1.5} fill={colorOf(p)} opacity={i === 29 ? 1 : 0.75} />; })}
                      </svg>
                    </div>
                  );
                })}
                <div style={{ fontSize: 11.5, color: 'var(--dim)' }}>Dashed line: the daily amount you set. Pump doses count when the plug confirms them; hand doses count when logged.</div>
              </div>
            </Section>
          ) : null}

          {events.length ? (
            <Section title='Recent doses' right={events.length > 12 ? <button type='button' style={{ ...ghost, padding: '3px 9px' }} onClick={() => setShowAll((v) => !v)}>{showAll ? 'Show fewer' : `All ${events.length}`}</button> : undefined}>
              <div style={{ ...card, padding: '2px 16px' }}>
                {recent.map((e, i) => (
                  <div key={e.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 0', borderTop: i ? '1px solid var(--hair)' : 'none', fontSize: 12.5 }}>
                    <span style={{ width: 7, height: 7, borderRadius: 7, background: e.source === 'user_log' ? 'var(--cyan)' : 'var(--royal)', flex: 'none' }} title={e.source === 'user_log' ? 'Logged by hand' : 'Confirmed by the device'} />
                    <span style={{ flex: 1, minWidth: 0, color: 'var(--hi)', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{nameOfEvent(e)}</span>
                    <span style={{ fontWeight: 800, color: 'var(--hi)' }}>{fmt(e.amount_ml)} {unitOfEvent(e, products)}</span>
                    <span style={{ width: 120, textAlign: 'right', color: 'var(--mid)' }}>{dayLabel(e.dosed_at)} {timeLabel(e.dosed_at)}</span>
                    {e.source === 'user_log' ? <button type='button' onClick={() => undo(e, nameOfEvent(e))} title='Remove this dose' aria-label='Remove this dose' style={{ background: 'transparent', border: 0, color: 'var(--dim)', cursor: 'pointer', fontSize: 16, padding: '0 4px' }}>×</button> : <span style={{ width: 22 }} />}
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--dim)' }}>Blue dots were confirmed by the device. Doses you logged by hand can be removed with ×.</div>
            </Section>
          ) : null}

          <Section title='Devices that dose'>
            <div style={{ ...card, padding: '2px 16px' }}>
              {[
                ...doserOutletsWithoutProduct.map((o) => ({ label: o.name, body: 'Doser outlet with no schedule yet. Set one up in the app.', href: '/control/outlets' })),
                { label: 'Shelly smart plugs', body: links.outlets.some((o) => o.kind === 'doser') ? 'Your doser plugs, their power and whether they are reporting.' : 'Plug in a dosing pump; the app runs it and confirms every dose.', href: '/control/outlets' },
                { label: 'Neptune Apex', body: links.hasApex ? 'Apex outlets that dose, and the Apex connection.' : 'Tag an Apex outlet as a doser in the app and it shows here.', href: '/control/apex' },
                { label: 'CoralVue HYDROS', body: links.hasHydros ? 'HYDROS keeps its own schedule; see its outputs and status.' : 'Connect a HYDROS to see what it doses.', href: '/control/hydros' },
                ...(links.hasJebao ? [{ label: 'Jebao', body: 'Pump status and faults.', href: '/control/jebao' }] : []),
                ...(links.hasReefDose ? [{ label: 'ReefDose', body: 'Head levels as last read at home.', href: '/control/redsea' }] : []),
              ].map((r, i) => (
                <Link key={r.label} href={r.href} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '11px 0', borderTop: i ? '1px solid var(--hair)' : 'none', textDecoration: 'none' }}>
                  <span><span style={{ display: 'block', fontSize: 13.5, fontWeight: 700, color: 'var(--hi)' }}>{r.label}</span><span style={{ display: 'block', fontSize: 12, color: 'var(--mid)', marginTop: 2 }}>{r.body}</span></span>
                  <span style={{ color: 'var(--dim)' }} aria-hidden>›</span>
                </Link>
              ))}
            </div>
          </Section>

          {!canCalc ? <div style={{ fontSize: 12, color: 'var(--dim)' }}>The dose calculator is part of Pro.</div> : null}
        </div>
      </div>
    </div>
  );
}
