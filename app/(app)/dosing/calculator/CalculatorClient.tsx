'use client';
// Dose calculator. A port of the app's calculator (mobile/app/control/dose-calculator.tsx):
// same product choices, same trend window (tests after the dose last changed or after the
// last one-off top-up), same steadiness rule, same safety limits, same wording. The maths
// itself is lib/dosing-math.ts, a verbatim copy of the app's. Do not change one without the other.
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { alsoAdds, isAppAutomated, lastDoseChange, primaryParamOf, type DosingProduct } from '@/lib/dosing-constants';
import { CATALOG } from '@/lib/dosing-catalog';
import { nowMs } from '@/lib/devices';
import { DAILY_MAX_RISE, GAL_TO_L, PARAM_LABEL, PARAM_UNIT, correctionPlan, dialIn, dosedMostDays, fmtDose, isSteady, isValidStrength, parseNum, roundDose, spreadOf, trendOf, type Pt, type Strength, type TestParam } from '@/lib/dosing-math';

const DAY = 86400000;
const fmt = (v: number, dec = 2) => String(Number(v.toFixed(dec)));
const productName = (p: { product_brand?: string | null; product_name?: string | null }) => `${p.product_brand ?? ''} ${p.product_name ?? ''}`.trim();
type Choice = { key: string; label: string; unit: string; strength: Strength | null; product?: DosingProduct };
const SANE: Record<TestParam, [number, number]> = { alk: [5, 14], ca: [300, 550], mg: [1000, 1700] };

const card: CSSProperties = { background: 'var(--panel)', border: '1px solid var(--hair)', borderRadius: 'var(--r)', padding: '15px 17px', display: 'flex', flexDirection: 'column', gap: 10 };
const seg = (on: boolean): CSSProperties => ({ flex: 1, padding: '9px 10px', borderRadius: 9, border: 0, font: 'inherit', fontSize: 13, fontWeight: 700, cursor: 'pointer', background: on ? 'var(--raised)' : 'transparent', color: on ? 'var(--hi)' : 'var(--mid)', boxShadow: on ? 'inset 0 0 0 1px var(--hair-2)' : 'none' });
const input: CSSProperties = { flex: 1, minWidth: 0, background: 'var(--panel-2)', border: '1px solid var(--hair-2)', borderRadius: 10, padding: '9px 12px', color: 'var(--hi)', font: 'inherit', fontSize: 16, fontWeight: 800 };
const banner = (tone: 'warn' | 'info' | 'good'): CSSProperties => ({ fontSize: 12.5, lineHeight: 1.55, borderRadius: 10, padding: '10px 12px', color: 'var(--hi)', background: tone === 'warn' ? 'rgba(246,166,35,.08)' : tone === 'good' ? 'rgba(54,216,155,.07)' : 'rgba(91,141,239,.08)', border: '1px solid ' + (tone === 'warn' ? 'rgba(246,166,35,.28)' : tone === 'good' ? 'rgba(54,216,155,.25)' : 'rgba(91,141,239,.28)') });

export default function CalculatorClient({ tankId, tankName, gallons: initialGallons, targets, products, series, handDoses, initialParam, initialProduct }: {
  tankId: string; tankName: string; gallons: number; targets: Record<TestParam, number>; products: DosingProduct[]; series: Record<TestParam, Pt[]>; handDoses: Record<string, number[]>; initialParam: TestParam; initialProduct: string | null;
}) {
  const router = useRouter();
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const [mode, setMode] = useState<'dial' | 'fix'>('dial');
  const [param, setParam] = useState<TestParam>(initialParam);
  const [productKey, setProductKey] = useState<string | null>(initialProduct);
  const [gallons, setGallons] = useState(initialGallons ? String(initialGallons) : '');
  const [current, setCurrent] = useState('');
  const [target, setTarget] = useState('');
  const [applying, setApplying] = useState(false);
  const [msg, setMsg] = useState<{ tone: 'warn' | 'info' | 'good'; title: string; text: string } | null>(null);
  const tracked = useRef(false);
  useEffect(() => {
    if (tracked.current) return; tracked.current = true;
    // The calculator writes no row of its own; this is how its use is counted (same as the app).
    createClient().rpc('track_feature', { p_feature: 'dose_calculator', p_tank: tankId }).then(() => {}, () => {});
  }, [tankId]);

  const tankL = (parseNum(gallons) || 0) * GAL_TO_L;
  const lastReading = series[param].length ? series[param][series[param].length - 1] : null;
  const mine: Choice[] = products
    .filter((p) => primaryParamOf(p) === param || (isValidStrength(p.strength) && p.strength.param === param))
    .map((p) => ({ key: p.id, label: productName(p), unit: p.dose_unit || 'mL', strength: isValidStrength(p.strength) && p.strength.param === param ? p.strength : null, product: p }));
  // Plain chemicals for one-off corrections. Not kalkwasser: evaporation limits the volume.
  const chems: Choice[] = CATALOG.filter((c) => c.strength && c.strength.param === param && c.system !== 'kalkwasser')
    .map((c) => ({ key: 'cat:' + c.name, label: c.name.replace(/ \(.*\)/, ''), unit: c.unit, strength: c.strength ?? null }));
  const isKalk = (c: Choice) => c.product?.dosing_system === 'kalkwasser' || /kalk|limewater/i.test(c.label);
  const isAsNeeded = (c: Choice) => ['as_needed', 'as needed'].includes(String(c.product?.schedule ?? '').toLowerCase());
  const choices = mode === 'dial' ? mine.filter((c) => c.product?.daily_amount && !isAsNeeded(c)) : [...mine.filter((c) => !isKalk(c)), ...chems];
  const chosen = choices.find((c) => c.key === productKey) ?? choices[0] ?? null;

  // Only trust tests taken after the dose last changed (or the product was added).
  const startedAt = chosen?.product?.dose_changed_at ?? (chosen?.product as unknown as { created_at?: string } | undefined)?.created_at ?? null;
  // A one-off top-up also restarts the clock, unless that "as needed" product is really dosed most days.
  const oneOff = useMemo(() => {
    let last = 0; let name = '';
    for (const p of products) {
      if (primaryParamOf(p) !== param) continue;
      const asNeeded = ['as_needed', 'as needed'].includes(String(p.schedule ?? '').toLowerCase()) || !p.daily_amount;
      const times = handDoses[p.id] ?? [];
      if (!asNeeded || !times.length || dosedMostDays(times)) continue;
      if (times[0] > last) { last = times[0]; name = productName(p); }
    }
    return { at: last, name };
  }, [products, handDoses, param]);
  const lastOneOff = oneOff.at;
  // Any regular product dialled in by this parameter changing restarts the clock for all of
  // them (lib/dosing-constants lastDoseChange, same rule as the app and the AI Advisor).
  const lastChange = useMemo(() => (mounted ? lastDoseChange(products as never, param) : { at: 0, index: -1, started: false }), [mounted, products, param]);
  const ownChange = startedAt ? new Date(startedAt).getTime() : 0;
  const changedAt = Math.max(ownChange, lastChange.at, lastOneOff);
  // Why the window starts where it does, in words.
  const windowReason = (() => {
    if (!changedAt || changedAt < (mounted ? nowMs() : 0) - 21 * DAY) return null;
    const when = new Date(changedAt).toLocaleDateString([], { month: 'short', day: 'numeric' });
    if (changedAt === lastOneOff && oneOff.name) return `since ${when}, your last one-off dose of ${oneOff.name}`;
    const p = changedAt === lastChange.at && lastChange.index >= 0 ? products[lastChange.index] : chosen?.product ?? null;
    if (!p) return `since ${when}`;
    const mineToo = chosen?.product && p.id === chosen.product.id;
    const started = changedAt === lastChange.at ? lastChange.started : !chosen?.product?.dose_changed_at;
    return `since ${when}, when ${started ? 'you started' : 'you changed the dose of'} ${mineToo ? 'this product' : productName(p)}`;
  })();
  // Products dialled in by alkalinity that also add this one (kalkwasser adds calcium).
  const alsoBy = param === 'alk' ? [] : products.filter((p) => alsoAdds(p, param));
  const alsoText = alsoBy.length
    ? `${alsoBy.map(productName).join(' and ')} also ${alsoBy.length === 1 ? 'adds' : 'add'} ${PARAM_LABEL[param].toLowerCase()}, but ${alsoBy.length === 1 ? 'it is' : 'they are'} set on the Alkalinity tab: one pump cannot be dialled by two trends. A change there moves ${PARAM_LABEL[param].toLowerCase()} too, so check this trend after any change.`
    : null;
  // Every scheduled product that is dialled in by this parameter. More than one means: change one at a time.
  const sameParam = products.filter((p) => primaryParamOf(p) === param && p.daily_amount && !['as_needed', 'as needed'].includes(String(p.schedule ?? '').toLowerCase()));
  const trend = useMemo(() => (mounted ? trendOf(series[param], 21, mode === 'dial' ? changedAt : 0) : null), [mounted, series, param, mode, changedAt]);
  const steady = useMemo(() => !!trend && isSteady(trend.slope, spreadOf(series[param], 21, mode === 'dial' ? changedAt : 0), param), [trend, series, param, mode, changedAt]);
  const recent = useMemo(() => {
    if (!mounted) return [] as Pt[];
    const cut = Math.max(nowMs() - 21 * DAY, changedAt);
    return series[param].filter((p) => p.t >= cut).sort((a, b) => a.t - b.t);
  }, [mounted, series, param, changedAt]);
  const recentSpanDays = recent.length > 1 ? (recent[recent.length - 1].t - recent[0].t) / DAY : 0;
  const sched = String(chosen?.product?.schedule ?? '').toLowerCase();
  const every = sched.startsWith('every ') ? Math.max(1, parseInt(sched.replace(/[^0-9]/g, ''), 10) || 1) : 1;
  const per = every === 1 ? '/day' : ` every ${every} days`;
  // Cheap to compute, so plain values rather than memos (the React compiler handles them).
  const dial = mode !== 'dial' || !chosen?.product || !trend ? null
    : dialIn({ dose: Number(chosen.product.daily_amount), unit: chosen.unit, slope: trend.slope, slopeSE: trend.se, param, tankL, strength: chosen.strength, everyDays: every });
  const cur = parseNum(current || (lastReading ? String(lastReading.v) : ''));
  const tgt = parseNum(target || String(targets[param]));
  const targetOk = tgt >= SANE[param][0] && tgt <= SANE[param][1];
  const fix = mode !== 'fix' || !chosen?.strength || !(cur > 0) || !(tgt > 0) || !targetOk ? null
    : correctionPlan({ current: cur, target: tgt, param, tankL, strength: chosen.strength, unit: chosen.unit });

  async function apply() {
    if (!dial || !chosen?.product || applying) return;
    const p = chosen.product; const newDose = dial.newDose;
    // An Apex or smart-plug doser holds its dose on the device, which only the app on your home Wi-Fi can reach.
    if (p.apex_did) { setMsg({ tone: 'info', title: 'Set this on the doser', text: `Nothing was changed. To dose ${newDose} ${chosen.unit}${per}, open this doser on the Apex screen in the app and save the new amount so it reaches your Apex.` }); return; }
    if (p.redsea_integration_id) { setMsg({ tone: 'info', title: 'Set this in ReefBeat', text: `Nothing was changed. Your ReefDose runs its own schedule. Set ${newDose} ${chosen.unit}${per} for this head in the ReefBeat app and NextUpReef picks it up on its next read.` }); return; }
    if (p.outlet_id) { setMsg({ tone: 'info', title: 'Change it in the app', text: `Nothing was changed. This pump's run time is stored on its smart plug, so the new amount (${newDose} ${chosen.unit}${per}) has to be written from the app on your home Wi-Fi. Open Dosing in the app and run the calculator there; it updates the plug and confirms it.` }); return; }
    if (!confirm(`${every === 1 ? 'Update daily dose?' : 'Update dose?'}\n${productName(p)}: ${p.daily_amount} → ${newDose} ${chosen.unit}${per}`)) return;
    setApplying(true);
    const { error } = await createClient().from('dosing_products').update({ daily_amount: newDose, dose_changed_at: new Date().toISOString() }).eq('id', p.id);
    setApplying(false);
    if (error) { setMsg({ tone: 'warn', title: "Couldn't save", text: error.message }); return; }
    const amt = `${newDose} ${chosen.unit}${per}`;
    const dpd = every === 1 ? Math.max(1, Number(p.doses_per_day) || 1) : 1;
    const split = dpd > 1 ? ` (${fmtDose(newDose / dpd)} ${chosen.unit} per dose, ${dpd} times a day)` : '';
    const how = String(p.delivery ?? p.method ?? 'manual').toLowerCase();
    const todo = how === 'doser'
      ? `Now set your dosing pump to ${amt}${split}. NextUpReef is not connected to this pump, so it keeps running the old amount until you change it there.`
      : how === 'manual' ? `From your next dose, add ${amt}${split}.`
      : `Now adjust your ${how === 'ato' ? 'top-off' : how === 'reactor' ? 'reactor' : how === 'drip' ? 'drip' : 'equipment'} to deliver ${amt}. NextUpReef cannot change it for you.`;
    setMsg({ tone: 'good', title: 'Saved', text: `${todo} Retest in 3 days.` });
    router.refresh();
  }

  if (!mounted) return <div style={{ color: 'var(--mid)' }}>Loading…</div>;
  const u = PARAM_UNIT[param];
  const dec = param === 'alk' ? 2 : 0;
  const strengthHint = chosen?.product && !isAppAutomated(chosen.product) ? ' Add it to the product in the app (Dosing, edit the product, Strength).' : '';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', gap: 4, background: 'var(--panel-2)', border: '1px solid var(--hair)', borderRadius: 11, padding: 3 }}>
        {([['dial', 'Dial in daily dose'], ['fix', 'Fix a low reading']] as const).map(([k, l]) => <button key={k} type='button' style={seg(mode === k)} onClick={() => { setMode(k); setProductKey(null); setMsg(null); }}>{l}</button>)}
      </div>
      <div style={{ display: 'flex', gap: 4, background: 'var(--panel-2)', border: '1px solid var(--hair)', borderRadius: 11, padding: 3 }}>
        {(['alk', 'ca', 'mg'] as TestParam[]).map((k) => <button key={k} type='button' style={seg(param === k)} onClick={() => { setParam(k); setProductKey(null); setCurrent(''); setTarget(''); setMsg(null); }}>{PARAM_LABEL[k]}</button>)}
      </div>

      <div style={card}>
        <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--hi)' }}>Product</div>
        {choices.length ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {choices.map((c) => {
              const on = chosen?.key === c.key;
              return <button key={c.key} type='button' onClick={() => { setProductKey(c.key); setMsg(null); }} style={{ padding: '7px 12px', borderRadius: 999, border: '2px solid ' + (on ? '#0EA5E9' : 'var(--hair-2)'), background: on ? 'rgba(14,165,233,.12)' : 'transparent', color: on ? '#7DD3FC' : 'var(--hi)', font: 'inherit', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>{c.label}{c.strength ? null : <span style={{ color: 'var(--dim)' }}> · no strength</span>}</button>;
            })}
          </div>
        ) : <div style={{ fontSize: 13, color: 'var(--mid)', lineHeight: 1.55 }}>{mode === 'dial' ? (alsoText ? `No product is dialled in by ${PARAM_LABEL[param].toLowerCase()} on its own. ${alsoText}` : `None of your products dose ${PARAM_LABEL[param].toLowerCase()} on a daily amount yet. Add one in the app under Dosing.`) : 'No products found.'}</div>}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 13, color: 'var(--mid)', fontWeight: 600, width: 110 }}>Water volume</span>
          <input style={input} inputMode='decimal' value={gallons} onChange={(e) => setGallons(e.target.value)} placeholder='gal' aria-label='Water volume in gallons' />
          <span style={{ fontSize: 13, color: 'var(--mid)', fontWeight: 700 }}>gal</span>
        </div>
        <div style={{ fontSize: 11.5, color: tankL > 0 ? 'var(--dim)' : 'var(--amber)' }}>{tankL > 0 ? 'Display + sump. Lower it a bit if rock and sand take up a lot of space.' : 'Enter your water volume to get exact amounts.'}</div>
        {chosen && isKalk(chosen) ? (
          <div style={banner('warn')}>
            <b style={{ display: 'block', marginBottom: 2 }}>Kalkwasser moves more than alkalinity</b>
            It adds calcium along with alkalinity, and it raises pH. Lowering it lowers calcium and pH a little too; raising it raises both. After a change, retest alkalinity, calcium and pH.
          </div>
        ) : null}
      </div>

      {mode === 'dial' ? (
        <>
          <div style={card}>
            <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--hi)' }}>Your {PARAM_LABEL[param].toLowerCase()} trend</div>
            {trend ? (
              <div style={{ fontSize: 14, color: 'var(--hi)', lineHeight: 1.55 }}>
                {fmt(trend.first.v, dec)} → {fmt(trend.last.v, dec)} {u} over {Math.round(trend.spanDays)} days ({trend.n} tests):{' '}
                <b style={{ color: dial?.status === 'stable' && steady ? 'var(--good)' : 'var(--amber)' }}>
                  {dial?.status === 'stable' ? (steady ? 'steady' : 'no clear trend') : (trend.slope < 0 ? 'dropping ' : 'rising ') + fmt(Math.abs(trend.slope), param === 'alk' ? 2 : 1) + ' ' + u + '/day'}
                </b>
              </div>
            ) : (
              <>
                <div style={{ fontSize: 13, color: 'var(--mid)', lineHeight: 1.55 }}>
                  {!choices.length ? (alsoText ? `Not enough ${PARAM_LABEL[param].toLowerCase()} tests in the last 3 weeks to show a trend. Log it 3 times over 4+ days.` : `No ${PARAM_LABEL[param].toLowerCase()} product yet. Add one under Dosing in the app and it can be dialled in here.`)
                    : recent.length >= 3 && recentSpanDays < 4 ? `You have ${recent.length} ${PARAM_LABEL[param].toLowerCase()} tests, but they are inside ${Math.max(1, Math.round(recentSpanDays))} day${Math.round(recentSpanDays) === 1 ? '' : 's'}. Spread them over 4+ days and the trend becomes readable.`
                    : recent.length === 0 ? (windowReason
                      ? `No ${PARAM_LABEL[param].toLowerCase()} tests ${windowReason}. Tests from before that change cannot show what the new dosing does. Log ${PARAM_LABEL[param].toLowerCase()} 3 times over 4+ days, at the same time of day, and your dose can be worked out.`
                      : `Log ${PARAM_LABEL[param].toLowerCase()} 3 times over 4+ days, at the same time of day, and your dose can be worked out.`)
                    : `${recent.length} of 3 tests so far${windowReason ? ' ' + windowReason : ''}. ${3 - recent.length === 1 ? 'One more' : `${3 - recent.length} more`}, spread over 4+ days at the same time of day, and your trend can be read.`}
                </div>
                {choices.length ? <div style={{ display: 'flex', gap: 6 }}>{[0, 1, 2].map((i) => <span key={i} style={{ flex: 1, height: 6, borderRadius: 3, background: i < recent.length ? 'var(--good)' : 'var(--raised)' }} />)}</div> : null}
              </>
            )}
            {trend && windowReason ? <div style={{ fontSize: 12.5, color: 'var(--mid)', lineHeight: 1.55 }}>Only tests {windowReason} are counted. Tests from before a dosing change cannot show what the new dosing does.</div> : null}
            {sameParam.length > 1 ? (
              <div style={banner('info')}>
                <b style={{ display: 'block', marginBottom: 2 }}>{sameParam.length} products add {PARAM_LABEL[param].toLowerCase()}: {sameParam.map(productName).join(' and ')}</b>
                The trend is the result of all of them together, so the calculator cannot tell which one caused it, and each product will show its own suggestion. Change only one, then retest over 4+ days before changing another. Changing both at once corrects the same drift twice.
              </div>
            ) : null}
          </div>
          {dial && chosen?.product ? (
            <div style={{ ...card, borderColor: dial.status === 'stable' && steady ? 'rgba(54,216,155,.35)' : 'rgba(91,141,239,.35)' }}>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--mid)', letterSpacing: '.6px' }}>RECOMMENDATION</div>
              {dial.status === 'stable' || dial.newDose === Number(chosen.product.daily_amount) ? (
                <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--hi)', lineHeight: 1.4 }}>Keep {chosen.product.daily_amount} {chosen.unit}{per}. {dial.status === 'stable' && !steady ? 'Your tests are too scattered to read a trend. Retest in 3–4 days with the same kit at the same time of day.' : 'You’re holding steady.'}</div>
              ) : (
                <>
                  <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--hi)' }}>{chosen.product.daily_amount} → {dial.newDose} <span style={{ fontSize: 15 }}>{chosen.unit}{per}</span></div>
                  <div style={{ fontSize: 13, color: 'var(--mid)', fontWeight: 600 }}>{dial.changePct > 0 ? '+' : ''}{dial.changePct}% · {dial.method === 'exact' ? "calculated from your product's strength" : 'standard 10–15% step'}</div>
                </>
              )}
              {dial.consumptionPerDay != null ? <div style={{ fontSize: 13, color: 'var(--mid)' }}>Your tank uses about {fmt(dial.consumptionPerDay, param === 'alk' ? 2 : 1)} {u}/day.</div> : null}
              {dial.capped ? <div style={banner('warn')}>This is a big jump, so it is capped at 30%. Retest in 2–3 days and run the calculator again.</div> : null}
              {dial.method === 'percent' && strengthHint ? <div style={{ fontSize: 12.5, color: '#7DD3FC' }}>Add this product&apos;s strength from the label for an exact number.{strengthHint}</div> : null}
              {dial.status !== 'stable' && dial.newDose !== Number(chosen.product.daily_amount) ? (
                chosen.product.outlet_id || chosen.product.apex_did || chosen.product.redsea_integration_id ? (
                  <div style={banner('info')}>
                    <b style={{ display: 'block', marginBottom: 2 }}>How to apply this</b>
                    {chosen.product.redsea_integration_id
                      ? `This head runs on your Red Sea ReefDose. Set ${dial.newDose} ${chosen.unit}${per} for it in the ReefBeat app; NextUpReef reads the new amount from the doser. Nothing is changed from here.`
                      : chosen.product.apex_did
                      ? `This pump runs on your Apex, which only the app can reach on your home Wi-Fi. In the app, open this doser on the Apex screen and save ${dial.newDose} ${chosen.unit}${per}.`
                      : `This pump runs from a smart plug. The plug stores how many seconds it runs, and only the app on your home Wi-Fi can rewrite that. In the app, open Dosing, then Dose calculator, and press Update my daily dose: it changes the plug and confirms the new ${dial.newDose} ${chosen.unit}${per}. Nothing is changed from the web.`}
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ fontSize: 12.5, color: 'var(--mid)', lineHeight: 1.55 }}>
                      Saving changes the amount NextUpReef tracks for this product to {dial.newDose} {chosen.unit}{per}: your daily checklist, reminders and history use it from now on. It does not change any pump or equipment; {String(chosen.product.delivery ?? chosen.product.method ?? 'manual').toLowerCase() === 'manual' ? 'you dose the new amount by hand' : 'you set the new amount on your own doser'}.
                    </div>
                    <div><button type='button' onClick={apply} disabled={applying} style={{ background: 'linear-gradient(90deg,var(--cyan-dim),var(--cyan))', color: '#04201d', border: 0, borderRadius: 9, padding: '10px 16px', font: 'inherit', fontSize: 13.5, fontWeight: 800, cursor: 'pointer' }}>{applying ? 'Saving…' : 'Save new dose'}</button></div>
                  </div>
                )
              ) : null}
              {msg ? <div style={banner(msg.tone)}><b style={{ display: 'block', marginBottom: 2 }}>{msg.title}</b>{msg.text}</div> : null}
              <div style={{ fontSize: 11.5, color: 'var(--dim)' }}>This holds your current level. If you’re below target, use “Fix a low reading” first. Change one product at a time and retest over 4+ days.</div>
            </div>
          ) : null}
        </>
      ) : (
        <>
          <div style={card}>
            {([['Current', current, setCurrent, lastReading ? fmt(lastReading.v, dec) : '–'], ['Target', target, setTarget, String(targets[param])]] as const).map(([label, val, set, ph]) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 13, color: 'var(--mid)', fontWeight: 600, width: 110 }}>{label}</span>
                <input style={input} inputMode='decimal' value={val} onChange={(e) => set(e.target.value)} placeholder={ph} aria-label={label} />
                <span style={{ fontSize: 13, color: 'var(--mid)', fontWeight: 700, width: 34 }}>{u}</span>
              </div>
            ))}
            {lastReading ? <div style={{ fontSize: 11.5, color: 'var(--dim)' }}>Current defaults to your last test ({fmt(lastReading.v, dec)} {u}). Target defaults to the middle of your target range.</div> : null}
          </div>
          {chosen && !chosen.strength ? <div style={banner('info')}><b style={{ display: 'block', marginBottom: 2 }}>Strength needed</b>To calculate an exact amount this product&apos;s strength from its label is needed (for example “5 mL raises 100 L by 0.3 dKH”), or pick a plain chemical like baking soda above.{strengthHint}</div> : null}
          {tgt > 0 && !targetOk ? <div style={banner('warn')}><b style={{ display: 'block', marginBottom: 2 }}>Check the target</b>{fmt(tgt, dec)} {u} is outside what a reef runs at ({SANE[param][0]} to {SANE[param][1]} {u}), so no amount is shown. Check for a slipped decimal.</div> : null}
          {fix ? (
            <div style={{ ...card, borderColor: 'rgba(91,141,239,.35)' }}>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--mid)', letterSpacing: '.6px' }}>TO GO FROM {fmt(cur, dec)} TO {fmt(tgt, dec)} {u.toUpperCase()}</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--hi)' }}>{fix.totalAmount} <span style={{ fontSize: 15 }}>{chosen!.unit} total</span></div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--hi)' }}>{fix.days > 1 ? `Split it: ${fix.perDay} ${chosen!.unit}/day for ${fix.days} days` : 'Safe to add today, spread over a few hours.'}</div>
              <div style={{ fontSize: 12.5, color: 'var(--mid)', lineHeight: 1.55 }}>Keeps the rise under {DAILY_MAX_RISE[param]} {u}/day. This is on top of your normal daily dose.{/baking soda/i.test(chosen!.label) ? ` About ${roundDose(fix.perDay / 5.5, 'tsp')} level tsp per day (a kitchen scale is more accurate).` : ''}</div>
              {param === 'alk' ? <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--amber)' }}>Dissolve in RO/DI water and add to a high-flow area. Never mix with calcium products.</div> : null}
            </div>
          ) : chosen?.strength && !(tgt > cur) && cur > 0 ? <div style={banner('good')}>You’re already at or above the target, so there’s nothing to add.</div> : null}
        </>
      )}
      <div style={{ fontSize: 11.5, color: 'var(--dim)' }}>{tankName}</div>
    </div>
  );
}
