/* eslint-disable @typescript-eslint/no-explicit-any -- PostgREST rows are untyped in the portal */
import Link from 'next/link';
import { loadContext, loadEverything, sourceLabel } from '@/lib/devices-server';
import { ago, hubState, minsSince, outletSeen, syncOk, type Tone } from '@/lib/devices';
import { DEG, pan, ProbeTile, SectionTitle, StatusDot, toneColor } from './ui';

export const dynamic = 'force-dynamic';

type Card = { key: string; name: string; href: string; tone: Tone; status: string; lines: string[]; error?: string | null };

const NOTIF_META: Record<string, { label: string; color: string; badge: string }> = {
  maintenance_reminder: { label: 'Maintenance reminder', color: '#2EE6CF', badge: 'M' }, water_change_due: { label: 'Water change due', color: '#5B8DEF', badge: 'W' },
  water_change_upcoming: { label: 'Water change upcoming', color: '#8FA1B6', badge: 'W' }, ph_low: { label: 'pH low', color: '#FF5D5D', badge: 'pH' }, ph_high: { label: 'pH high', color: '#FF5D5D', badge: 'pH' },
  temp_low: { label: 'Temperature low', color: '#60A5FA', badge: 'T' }, temp_high: { label: 'Temperature high', color: '#FF5D5D', badge: 'T' },
};
const notifMeta = (t: string) => NOTIF_META[t] || { label: String(t).split('_').join(' '), color: '#8FA1B6', badge: 'N' };

/** A controller that syncs through the app or hub on the home network. */
function lanCard(c: any, key: string, name: string, lines: string[]): Card {
  const age = minsSince(c.lastSync);
  const failed = c.status && !syncOk(c.status);
  const tone: Tone = failed ? 'bad' : age != null && age <= 180 ? 'good' : 'amber';
  return { key, name, href: '/control/' + key, tone, status: failed ? 'Last sync failed' : age == null ? 'Never synced' : age <= 180 ? 'Synced ' + ago(c.lastSync) : 'Last synced ' + ago(c.lastSync), lines, error: failed ? c.error : null };
}

export default async function ControlPage() {
  const { supabase, user, tank } = await loadContext();
  if (!tank || !user) return (<div><h1>Control &amp; Integrations</h1><p style={{ color: 'var(--mid)', marginTop: 8 }}>No tanks yet.</p></div>);
  const d = await loadEverything(supabase, tank.id);

  const [notifRes, alertRes] = await Promise.all([
    supabase.from('notification_log').select('notification_type, sent_at, title, body').eq('user_id', user.id).order('sent_at', { ascending: false }).limit(12),
    supabase.from('alert_events').select('metric, kind, threshold, detail, created_at').eq('tank_id', tank.id).order('created_at', { ascending: false }).limit(12),
  ]);

  const byType = (t: string) => d.ctrls.find((c) => c.type === t) ?? null;
  const apex = byType('apex'), hydros = byType('hydros'), ghl = byType('ghl'), reefdose = byType('redsea'), jebaoCtrl = byType('jebao');
  const hub = d.hub; const hs = hubState(hub);
  const cards: Card[] = [];

  if (apex) {
    const probes = apex.probesSeen.filter((p) => p.t).length;
    cards.push(lanCard(apex, 'apex', 'Neptune Apex', [probes ? probes + ' probe' + (probes === 1 ? '' : 's') + ' read' : 'No probes read yet', 'Syncs when the app or tablet hub is on your home Wi-Fi']));
  }
  if (hydros) {
    const age = minsSince(hydros.lastSync); const failed = hydros.status && !syncOk(hydros.status);
    const mode = hydros.probeMap?.hydros_state?.mode;
    cards.push({ key: 'hydros', name: 'CoralVue HYDROS', href: '/control/hydros', tone: failed ? 'bad' : hydros.status === 'paused' ? 'amber' : age != null && age <= 60 ? 'good' : 'amber',
      status: failed ? 'Sync failed' : age == null ? 'Waiting for first sync' : 'Synced ' + ago(hydros.lastSync), lines: [mode ? 'Mode: ' + mode : 'Cloud controller', 'Works from anywhere'], error: failed ? hydros.error : null });
  }
  if (ghl) cards.push(lanCard(ghl, 'ghl', 'GHL ProfiLux', ['Syncs when the app or tablet hub is on your home Wi-Fi']));
  if (reefdose || d.redseaDevices.length || d.redseaPumps.length) {
    const times = [reefdose?.probeMap?.redsea_heads_at, ...d.redseaDevices.map((x) => x.state_at), ...d.redseaPumps.map((x) => x.last_read_at)].filter(Boolean) as string[];
    const newest = times.sort().pop() ?? null;
    const errs = [...d.redseaDevices, ...d.redseaPumps].filter((x) => x.last_error).length;
    const n = d.redseaDevices.length + d.redseaPumps.length + (reefdose ? 1 : 0);
    const age = minsSince(newest);
    cards.push({ key: 'redsea', name: 'Red Sea ReefBeat', href: '/control/redsea', tone: errs ? 'amber' : age != null && age <= 180 ? 'good' : 'amber',
      status: newest ? 'Last read ' + ago(newest) : 'Not read yet', lines: [n + ' device' + (n === 1 ? '' : 's'), errs ? errs + ' could not be reached last time' : 'Reads on your home Wi-Fi'] });
  }
  if (d.jebao.length || jebaoCtrl) {
    const faults = d.jebao.reduce((s, p) => s + (Array.isArray(p.faults) ? p.faults.length : 0), 0);
    const offline = d.jebao.filter((p) => p.cloud_online === false).length;
    const newest = d.jebao.map((p) => p.state_at).filter(Boolean).sort().pop() ?? null;
    cards.push({ key: 'jebao', name: 'Jebao pumps', href: '/control/jebao', tone: faults ? 'bad' : offline ? 'amber' : (minsSince(newest) ?? Infinity) <= 180 ? 'good' : 'amber',
      status: faults ? faults + ' fault' + (faults === 1 ? '' : 's') : offline ? offline + ' offline' : newest ? 'Updated ' + ago(newest) : 'Not read yet', lines: [d.jebao.length + ' pump' + (d.jebao.length === 1 ? '' : 's'), 'Jebao cloud'] });
  }
  if (d.outlets.length) {
    const online = d.outlets.filter((o) => (minsSince(outletSeen(o)) ?? Infinity) <= 30).length;
    cards.push({ key: 'outlets', name: 'Smart outlets', href: '/control/outlets', tone: online === d.outlets.length ? 'good' : online ? 'amber' : 'dim',
      status: online + ' of ' + d.outlets.length + ' online', lines: [d.outlets.map((o) => o.display_name).slice(0, 3).join(', ') + (d.outlets.length > 3 ? '…' : '')] });
  }
  if (d.sensors.length) {
    const newest = d.sensors.map((s) => [s.last_read_at, s.last_push_at].filter(Boolean).sort().pop()).filter(Boolean).sort().pop() ?? null;
    const alerting = d.sensors.filter((s) => s.alert_active).length;
    const primary = d.sensors.find((s) => s.role === 'primary') ?? d.sensors[0];
    cards.push({ key: 'sensors', name: 'Temperature sensors', href: '/control/sensors', tone: alerting ? 'bad' : (minsSince(newest) ?? Infinity) <= 30 ? 'good' : 'amber',
      status: alerting ? 'Alert active' : 'Read ' + ago(newest), lines: [primary?.last_temp_f != null ? primary.name + ': ' + Number(primary.last_temp_f).toFixed(1) + DEG + 'F' : d.sensors.length + ' sensor' + (d.sensors.length === 1 ? '' : 's')] });
  }
  if (hub) {
    cards.push({ key: 'hub', name: 'Tablet hub', href: '/control/hub', tone: hs === 'online' ? 'good' : hs === 'unreachable' ? 'amber' : 'bad',
      status: hs === 'online' ? 'Online' : 'Last seen ' + ago(hub.lastSeen), lines: [hub.name, hs === 'online' ? 'Web controls can reach your home' : 'Web controls cannot reach your home until it is back'] });
  }

  const available = [
    !apex && { name: 'Neptune Apex', how: 'Connect it in the app while you are on your home Wi-Fi.' },
    !hydros && { name: 'CoralVue HYDROS', how: 'Connect it right here with a device key.', href: '/control/hydros' },
    !ghl && { name: 'GHL ProfiLux', how: 'Connect it in the app while you are on your home Wi-Fi.' },
    !d.jebao.length && { name: 'Jebao pumps', how: 'Sign in to your Jebao account in the app.' },
    !d.outlets.length && { name: 'Shelly smart outlets', how: 'Add them in the app while you are on your home Wi-Fi.' },
    !d.sensors.length && { name: 'Temperature sensor', how: 'Add a Shelly temperature sensor in the app.' },
    !hub && { name: 'Tablet hub', how: 'Turn a spare tablet into a Tank Hub in the app. It lets the web control your gear from anywhere.' },
  ].filter(Boolean) as { name: string; how: string; href?: string }[];

  const phLast = d.ph[0] ?? null, tempLast = d.temp[0] ?? null;
  const issues: { tone: Tone; text: string }[] = [];
  for (const c of cards) if (c.tone === 'bad') issues.push({ tone: 'bad', text: c.name + ': ' + c.status.toLowerCase() + (c.error ? ' (' + c.error + ')' : '') });
  if (phLast && (phLast.v < d.targets.ph.lo || phLast.v > d.targets.ph.hi)) issues.push({ tone: 'bad', text: 'pH ' + phLast.v.toFixed(2) + ' is outside your target of ' + d.targets.ph.lo + ' to ' + d.targets.ph.hi });
  if (tempLast && (tempLast.v < d.targets.temp.lo || tempLast.v > d.targets.temp.hi)) issues.push({ tone: 'bad', text: 'Temperature ' + tempLast.v.toFixed(1) + DEG + 'F is outside your target of ' + d.targets.temp.lo + ' to ' + d.targets.temp.hi });
  for (const c of cards) if (c.tone === 'amber') issues.push({ tone: 'amber', text: c.name + ': ' + c.status.toLowerCase() });
  const worst: Tone = issues.some((i) => i.tone === 'bad') ? 'bad' : issues.length ? 'amber' : 'good';

  const alertFeed = ((alertRes.data ?? []) as any[]).map((a) => {
    const range = a.kind === 'low' || a.kind === 'high';
    return { key: range ? a.metric + '_' + a.kind : String(a.kind), at: String(a.created_at), title: '', detail: range ? (a.kind === 'low' ? 'below ' : 'above ') + (a.threshold ?? '') + (a.metric === 'temp' ? DEG + 'F' : '') : String(a.detail ?? '') };
  });
  const pushFeed = ((notifRes.data ?? []) as any[]).map((n) => ({ key: String(n.notification_type), at: String(n.sent_at), title: n.title ? String(n.title) : '', detail: n.body ? String(n.body) : '' }));
  const feed = alertFeed.concat(pushFeed).sort((a, b) => b.at.localeCompare(a.at)).slice(0, 12);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <h1>Control &amp; Integrations</h1>
        <span style={{ fontSize: 13, color: 'var(--dim)' }}>{tank.name}</span>
      </div>

      <div style={{ ...pan, marginTop: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <StatusDot tone={worst} size={11} />
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--hi)' }}>{worst === 'good' ? 'Everything is reporting in' : worst === 'bad' ? 'Needs attention' : 'Mostly fine, a few things to check'}</div>
        </div>
        {issues.length ? (
          <div style={{ marginTop: 10 }}>
            {issues.slice(0, 6).map((it, i) => (
              <div key={i} style={{ display: 'flex', gap: 9, alignItems: 'flex-start', padding: '4px 0', fontSize: 12.5, color: 'var(--hi)' }}>
                <span style={{ marginTop: 5 }}><StatusDot tone={it.tone} size={7} /></span><span>{it.text}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <SectionTitle>Live readings</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
        <ProbeTile label='pH' value={phLast?.v ?? null} unit='' dec={2} lo={d.targets.ph.lo} hi={d.targets.ph.hi} series={d.ph.map((r) => r.v).reverse()} color='#E879F9' updated={phLast?.at ?? null} source={phLast ? sourceLabel(phLast.source) : null} emptyText='No pH readings yet.' />
        <ProbeTile label='Temperature' value={tempLast?.v ?? null} unit={DEG + 'F'} dec={1} lo={d.targets.temp.lo} hi={d.targets.temp.hi} series={d.temp.map((r) => r.v).reverse()} color='#60A5FA' updated={tempLast?.at ?? null} source={tempLast ? sourceLabel(tempLast.source) : null} emptyText='No temperature readings yet.' />
      </div>

      <SectionTitle right={cards.length ? cards.length + ' connected' : undefined}>Your integrations</SectionTitle>
      {cards.length ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
          {cards.map((c) => (
            <Link key={c.key} href={c.href} className='reefcard' style={{ ...pan, textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--hi)' }}>{c.name}</span>
                <span style={{ color: 'var(--dim)' }} aria-hidden>›</span>
              </div>
              <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, fontWeight: 600, color: toneColor(c.tone) }}><StatusDot tone={c.tone} size={7} />{c.status}</span>
              {c.lines.map((l, i) => <span key={i} style={{ fontSize: 12, color: 'var(--mid)' }}>{l}</span>)}
              {c.error ? <span style={{ fontSize: 11.5, color: '#FF8E8E' }}>{c.error.slice(0, 120)}</span> : null}
            </Link>
          ))}
        </div>
      ) : <div style={{ ...pan, color: 'var(--mid)', fontSize: 13 }}>Nothing connected to this tank yet.</div>}

      {available.length ? (
        <>
          <SectionTitle>Add an integration</SectionTitle>
          <div style={{ ...pan, padding: '4px 17px' }}>
            {available.map((a, i) => (
              <div key={a.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '10px 0', borderTop: i ? '1px solid var(--hair)' : 'none', fontSize: 13 }}>
                <span style={{ fontWeight: 600, color: 'var(--hi)' }}>{a.name}</span>
                {a.href ? <Link href={a.href} style={{ color: 'var(--cyan)', textDecoration: 'none', fontWeight: 600, textAlign: 'right' }}>{a.how} ›</Link> : <span style={{ color: 'var(--mid)', textAlign: 'right' }}>{a.how}</span>}
              </div>
            ))}
          </div>
        </>
      ) : null}

      <SectionTitle right='last 12'>Alerts and notifications</SectionTitle>
      <div style={{ ...pan }}>
        {feed.length ? feed.map((f, i) => { const m = notifMeta(f.key); return (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '7px 0', borderTop: i ? '1px solid var(--hair)' : 'none', fontSize: 12.5 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 9, color: 'var(--hi)', minWidth: 0 }}>
              <span style={{ minWidth: 22, height: 20, borderRadius: 6, flex: 'none', display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 800, color: m.color, background: 'rgba(125,165,210,.10)', border: '1px solid var(--hair)', padding: '0 3px' }}>{m.badge}</span>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{(f.title || m.label) + (f.detail ? ' · ' + f.detail : '')}</span>
            </span>
            <span style={{ color: 'var(--dim)', flex: 'none' }}>{ago(f.at)}</span>
          </div>
        ); }) : <div style={{ fontSize: 12.5, color: 'var(--dim)' }}>No alerts or notifications yet.</div>}
      </div>

      <div style={{ ...pan, marginTop: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--hi)' }}>Dosing</div>
          <div style={{ fontSize: 12.5, color: 'var(--mid)', marginTop: 3 }}>Products, today&apos;s doses, history and the dose calculator now have their own page.</div>
        </div>
        <Link href='/dosing' style={{ color: 'var(--cyan)', textDecoration: 'none', fontWeight: 700, fontSize: 13 }}>Open Dosing ›</Link>
      </div>
    </div>
  );
}
