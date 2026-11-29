/* eslint-disable @typescript-eslint/no-explicit-any -- PostgREST rows are untyped in the portal */
import Link from 'next/link';
import { loadContext, loadControllers, loadHub, sourceLabel } from '@/lib/devices-server';
import { APEX_ROLE_LABEL, CRITICAL_ROLE, ago, hubState, minsSince, syncOk, type Tone, daysAgoIso } from '@/lib/devices';
import { resolveTargets } from '@/lib/reef';
import { DEG, DetailHeader, Diagnosis, InfoRow, Pill, SectionTitle, pan } from '../ui';
import { ControlNotice, HubButtons, type HubLite } from '../actions';

export const dynamic = 'force-dynamic';

/** Apex probe names map to our parameter columns through probe_map (set in the app). */
const PARAM_LABEL: Record<string, string> = { ph: 'pH', temp: 'Temperature', salinity: 'Salinity', alk: 'Alkalinity', ca: 'Calcium', mg: 'Magnesium', no3: 'Nitrate', po4: 'Phosphate', orp: 'ORP' };
const PARAM_UNIT: Record<string, string> = { temp: DEG + 'F', alk: 'dKH', ca: 'ppm', mg: 'ppm', no3: 'ppm', po4: 'ppm', salinity: '' };

export default async function ApexPage() {
  const { supabase, user, tank, canControl } = await loadContext();
  if (!tank || !user) return <div><h1>Neptune Apex</h1><p style={{ color: 'var(--mid)', marginTop: 8 }}>No tank selected.</p></div>;
  const [ctrls, hub] = await Promise.all([loadControllers(supabase, tank.id), loadHub(supabase, tank.id)]);
  const apex = ctrls.find((c) => c.type === 'apex');
  if (!apex) {
    return (
      <div>
        <DetailHeader title='Neptune Apex' sub={tank.name} tone='dim' status='Not connected' />
        <div style={{ ...pan, marginTop: 16, fontSize: 13, color: 'var(--mid)', lineHeight: 1.6 }}>
          No Apex is connected to this tank. The Apex only answers on your home network, so it is connected from the app: Devices, Neptune Apex, while your phone is on your home Wi-Fi.
        </div>
      </div>
    );
  }

  const mappedCols = Array.from(new Set(Object.values(apex.probeMap).filter((v) => typeof v === 'string'))) as string[];
  const [cfgRes, hrRes, logRes, syncRes, tankRes] = await Promise.all([
    supabase.from('apex_outlet_config').select('did, role, nickname').eq('integration_id', apex.id).eq('is_active', true),
    supabase.from('hub_readings').select('metric, value, recorded_at').eq('tank_id', tank.id).like('metric', 'apex%').gte('recorded_at', daysAgoIso(30)).order('recorded_at', { ascending: false }).limit(1500),
    mappedCols.length ? supabase.from('parameter_logs').select(['logged_at', 'source', ...mappedCols].join(', ')).eq('tank_id', tank.id).like('source', 'apex%').order('logged_at', { ascending: false }).limit(40) : Promise.resolve({ data: [] as any[] }),
    supabase.from('controller_sync_log').select('synced_at, status, params_logged, error_message, source').eq('integration_id', apex.id).order('synced_at', { ascending: false }).limit(8),
    supabase.from('tanks').select('tank_type, default_params').eq('id', tank.id).maybeSingle(),
  ]);
  const targets = resolveTargets((tankRes.data as any)?.tank_type, (tankRes.data as any)?.default_params) as Record<string, { lo: number; hi: number }>;

  // Latest hub reading per metric: apex.<did> = on/off, apexmode.<did> = manual override.
  const latest: Record<string, { v: number; at: string }> = {};
  for (const r of (hrRes.data ?? []) as any[]) if (!latest[r.metric]) latest[r.metric] = { v: Number(r.value), at: String(r.recorded_at) };
  const cfg: Record<string, { role: string | null; nickname: string | null }> = {};
  for (const c of (cfgRes.data ?? []) as any[]) cfg[String(c.did)] = { role: c.role ?? null, nickname: c.nickname ?? null };
  const dids = Array.from(new Set([...Object.keys(cfg), ...Object.keys(latest).filter((m) => /^apex\.\d/.test(m)).map((m) => m.slice(5))])).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const outlets = dids.map((did) => {
    const st = latest['apex.' + did]; const md = latest['apexmode.' + did]; const c = cfg[did];
    const name = c?.nickname || (c?.role ? APEX_ROLE_LABEL[c.role] ?? c.role : null) || 'Outlet ' + did;
    return { did, name, role: c?.role ?? null, on: st ? st.v === 1 : null, manual: md ? md.v === 1 : null, at: st?.at ?? null };
  });
  const alarm = latest['apex.alarm'];

  // Latest value per mapped parameter from Apex syncs.
  const reads: { col: string; probe: string; v: number; at: string }[] = [];
  for (const [probe, col] of Object.entries(apex.probeMap)) {
    if (typeof col !== 'string') continue;
    const row = ((logRes.data ?? []) as any[]).find((r) => r[col] != null);
    if (row) reads.push({ col, probe, v: Number(row[col]), at: String(row.logged_at) });
  }

  const hs = hubState(hub);
  const hubLite: HubLite = hub ? { id: hub.id, tankId: hub.tankId, name: hub.name, state: hs, lastSeen: hub.lastSeen } : null;
  const age = minsSince(apex.lastSync);
  const failed = !!apex.status && !syncOk(apex.status);
  const tone: Tone = failed ? 'bad' : age != null && age <= 180 ? 'good' : 'amber';
  const newestOutlet = outlets.map((o) => o.at).filter(Boolean).sort().pop() ?? null;

  const diag: { tone: Tone; text: React.ReactNode }[] = [];
  if (failed) diag.push({ tone: 'bad', text: <>The last sync failed{apex.error ? <>: <b>{apex.error}</b></> : null}. Open the app on your home Wi-Fi and pull from the Apex; if it still fails, check the Apex&apos;s IP address ({apex.hostname || 'not saved'}) has not changed.</> });
  else if (age == null || age > 180) diag.push({ tone: 'amber', text: <>No Apex sync for {ago(apex.lastSync)}. The Apex only talks to devices on your home network, so readings arrive when the app is opened at home{hub ? ' or while your tablet hub is running' : ''}.</> });
  else diag.push({ tone: 'good', text: <>Readings are coming in. Last sync {ago(apex.lastSync)}.</> });
  if (!hub) diag.push({ tone: 'dim', text: <>Without a tablet hub, outlet states below are not tracked and outlets cannot be switched from the web. <Link href='/control/hub' style={{ color: 'var(--cyan)' }}>About the tablet hub</Link>.</> });
  else if (hs !== 'online') diag.push({ tone: 'amber', text: <>{hub.name} was last seen {ago(hub.lastSeen)}. Outlet states below are from then, and outlet controls are paused until it is back. <Link href='/control/hub' style={{ color: 'var(--cyan)' }}>Check the hub</Link>.</> });
  if (alarm && alarm.v === 1) diag.push({ tone: 'bad', text: <>The Apex reported an alarm {ago(alarm.at)}.</> });

  return (
    <div>
      <DetailHeader title='Neptune Apex' sub={tank.name + (apex.hostname ? ' · ' + apex.hostname : '')} tone={tone} status={failed ? 'Last sync failed' : 'Synced ' + ago(apex.lastSync)} />
      <Diagnosis items={diag} />

      <SectionTitle right={reads.length ? 'from Apex syncs' : undefined}>Probe readings</SectionTitle>
      {reads.length ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 12 }}>
          {reads.map((r) => {
            const t = targets[r.col]; const out = t ? r.v < t.lo || r.v > t.hi : false;
            return (
              <div key={r.probe} style={{ ...pan, border: '1px solid ' + (out ? 'rgba(255,93,93,.34)' : 'var(--hair)') }}>
                <div style={{ fontSize: 12, color: 'var(--mid)' }}>{PARAM_LABEL[r.col] ?? r.col}<span style={{ color: 'var(--dim)' }}> · probe {r.probe}</span></div>
                <div style={{ fontSize: 26, fontWeight: 700, color: out ? 'var(--bad)' : 'var(--hi)', marginTop: 6 }}>{r.v.toFixed(r.col === 'ph' || r.col === 'alk' ? 2 : r.col === 'temp' ? 1 : 0)} <span style={{ fontSize: 12, color: 'var(--dim)', fontWeight: 500 }}>{PARAM_UNIT[r.col] ?? ''}</span></div>
                <div style={{ fontSize: 11, color: 'var(--dim)', marginTop: 4 }}>{ago(r.at)}{t ? ' · target ' + t.lo + '–' + t.hi : ''}</div>
              </div>
            );
          })}
        </div>
      ) : <div style={{ ...pan, fontSize: 13, color: 'var(--mid)' }}>No Apex readings saved yet. Map the Apex probes to parameters in the app (Apex, Settings).</div>}

      <SectionTitle right={newestOutlet ? 'states as of ' + ago(newestOutlet) : undefined}>Outlets</SectionTitle>
      <ControlNotice hub={hubLite} canControl={canControl} />
      {outlets.length ? (
        <div style={{ ...pan, padding: '4px 17px', marginTop: 10 }}>
          {outlets.map((o, i) => {
            const heater = (o.role ?? '').toLowerCase() === 'heater';
            const critical = CRITICAL_ROLE.test(o.role ?? '') || CRITICAL_ROLE.test(o.name);
            const warn = critical ? `\n\n${o.name} looks like something your tank depends on.` : '';
            const mode = o.manual == null ? null : o.manual ? 'manual' : 'auto';
            return (
              <div key={o.did} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '11px 0', borderTop: i ? '1px solid var(--hair)' : 'none', flexWrap: 'wrap' }}>
                <div style={{ minWidth: 180 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--hi)' }}>{o.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--dim)', marginTop: 2, display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span>{o.did}</span>
                    {o.on != null ? <Pill text={o.on ? 'on' : 'off'} tone={o.on ? 'good' : 'dim'} /> : <span>state not tracked</span>}
                    {mode ? <Pill text={mode} tone={mode === 'manual' ? 'amber' : 'dim'} /> : null}
                  </div>
                </div>
                {heater ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 11.5, color: 'var(--dim)', maxWidth: 260 }}>Heaters are left to the Apex. You can only hand it back to its program.</span>
                    <HubButtons hub={hubLite} canControl={canControl} buttons={[{ label: 'Auto', tone: 'auto', active: mode === 'auto', type: 'apex.outlet', payload: { did: o.did, state: 'AUTO' }, confirm: `Hand ${o.name} back to its Apex program (Auto)?`, done: `${o.name} is back on Auto.` }]} />
                  </div>
                ) : (
                  <HubButtons hub={hubLite} canControl={canControl} buttons={[
                    { label: 'On', tone: 'on', active: mode === 'manual' && o.on === true, type: 'apex.outlet', payload: { did: o.did, state: 'ON' }, confirm: `Turn ${o.name} ON? It stays on until you set it back to Auto.${warn}`, done: `${o.name} is on.` },
                    { label: 'Off', tone: 'off', active: mode === 'manual' && o.on === false, type: 'apex.outlet', payload: { did: o.did, state: 'OFF' }, confirm: `Turn ${o.name} OFF? It stays off until you set it back to Auto.${warn}`, done: `${o.name} is off.` },
                    { label: 'Auto', tone: 'auto', active: mode === 'auto', type: 'apex.outlet', payload: { did: o.did, state: 'AUTO' }, confirm: `Hand ${o.name} back to its Apex program (Auto)?`, done: `${o.name} is back on Auto.` },
                  ]} />
                )}
              </div>
            );
          })}
        </div>
      ) : <div style={{ ...pan, fontSize: 13, color: 'var(--mid)', marginTop: 10 }}>No outlets known yet. Tag your Apex outlets in the app, or run a tablet hub so their states are tracked.</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 14, marginTop: 24, alignItems: 'start' }}>
        <div style={pan}>
          <div style={{ fontSize: 12.5, color: 'var(--mid)', fontWeight: 600, marginBottom: 6 }}>Connection</div>
          <InfoRow k='Address' v={apex.hostname || 'not saved'} />
          <InfoRow k='Last sync' v={ago(apex.lastSync)} />
          <InfoRow k='Sync status' v={apex.status || '—'} color={failed ? 'var(--bad)' : undefined} />
          <InfoRow k='Feed mode' v={apex.feedMode ? 'included' : 'not included'} />
          <InfoRow k='Probe mapping' v={Object.entries(apex.probeMap).filter(([, v]) => typeof v === 'string').map(([k, v]) => k + ' → ' + (PARAM_LABEL[String(v)] ?? v)).join(', ') || 'none'} last />
          <div style={{ fontSize: 11.5, color: 'var(--dim)', marginTop: 10, lineHeight: 1.5 }}>To change the address, probe mapping or outlet roles, or to disconnect, use the app on your home Wi-Fi: disconnecting also stops any Apex dosing programs, which only the app can reach.</div>
        </div>
        <div style={pan}>
          <div style={{ fontSize: 12.5, color: 'var(--mid)', fontWeight: 600, marginBottom: 6 }}>Sync history</div>
          {((syncRes.data ?? []) as any[]).length ? ((syncRes.data ?? []) as any[]).map((r, i, arr) => {
            const ok = syncOk(r.status);
            const n = Array.isArray(r.params_logged) ? r.params_logged.length : r.params_logged && typeof r.params_logged === 'object' ? Object.keys(r.params_logged).length : null;
            return <InfoRow key={i} last={i === arr.length - 1} k={ago(r.synced_at) + (r.source ? ' · ' + sourceLabel(r.source) : '')} v={ok ? (n != null ? n + ' readings saved' : 'ok') : (r.error_message ? String(r.error_message).slice(0, 80) : 'failed')} color={ok ? undefined : 'var(--bad)'} />;
          }) : <div style={{ fontSize: 12.5, color: 'var(--dim)' }}>No sync history recorded for this Apex.</div>}
        </div>
      </div>
    </div>
  );
}
