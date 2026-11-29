/* eslint-disable @typescript-eslint/no-explicit-any -- PostgREST rows are untyped in the portal */
import { loadContext, loadControllers, loadHub } from '@/lib/devices-server';
import { DEG, DetailHeader, Diagnosis, InfoRow, SectionTitle, pan } from '../ui';
import { REDSEA_KIND_LABEL, ago, hubState, minsSince, type Tone } from '@/lib/devices';
import { ControlNotice, HubButtons, RemoveButton, type HubLite } from '../actions';

export const dynamic = 'force-dynamic';

const fmt = (v: any, unit = '') => (v == null || v === '' ? '—' : typeof v === 'boolean' ? (v ? 'yes' : 'no') : typeof v === 'number' ? (Number.isInteger(v) ? v : v.toFixed(1)) + unit : String(v) + unit);
const FACTS: Record<string, [string, string, string?][]> = {
  led: [['Mode', 'mode'], ['Intensity', 'intensity', '%'], ['Colour', 'kelvin', 'K'], ['Program', 'program'], ['Fixture temperature', 'fixtureTempC', DEG + 'C']],
  ato: [['Mode', 'mode'], ['Water level', 'waterLevel'], ['Reservoir left', 'volumeLeftMl', ' mL'], ['Days until empty', 'daysTillEmpty'], ['Topped up today', 'todayMl', ' mL'], ['Leak', 'leak']],
  mat: [['Mode', 'mode'], ['Roll left', 'remainingM', ' m'], ['Days left', 'daysLeft'], ['Used today', 'todayCm', ' cm'], ['Sensor dirty', 'sensorDirty']],
  wave: [['Mode', 'mode'], ['Wave', 'waveName'], ['Direction', 'direction'], ['Forward', 'forwardPct', '%'], ['Reverse', 'reversePct', '%']],
};

export default async function RedSeaPage() {
  const { supabase, user, tank, canControl } = await loadContext();
  if (!tank || !user) return <div><h1>Red Sea ReefBeat</h1></div>;
  const [ctrls, hub, devRes, pumpRes] = await Promise.all([
    loadControllers(supabase, tank.id), loadHub(supabase, tank.id),
    supabase.from('redsea_devices').select('id, kind, hw_model, device_name, label, location, local_ip, state, state_at, last_error').eq('tank_id', tank.id).eq('is_active', true).order('created_at'),
    supabase.from('redsea_pumps').select('id, label, location, device_name, pump_model, intensity, state, temperature_c, missing_pump, missing_sensor, last_read_at, last_error').eq('tank_id', tank.id).eq('is_active', true).order('created_at'),
  ]);
  const dose = ctrls.find((c) => c.type === 'redsea') ?? null;
  const devices = (devRes.data ?? []) as any[];
  const pumps = (pumpRes.data ?? []) as any[];
  const heads = dose?.probeMap?.redsea_heads;
  const headList: any[] = Array.isArray(heads) ? heads : heads && typeof heads === 'object' ? Object.entries(heads).map(([k, v]) => ({ head: k, ...(v as object) })) : [];
  const hs = hubState(hub);
  const hubLite: HubLite = hub ? { id: hub.id, tankId: hub.tankId, name: hub.name, state: hs, lastSeen: hub.lastSeen } : null;

  const all = [...devices.map((x) => ({ name: x.label || x.device_name || REDSEA_KIND_LABEL[x.kind] || 'Device', at: x.state_at, err: x.last_error })), ...pumps.map((x) => ({ name: x.label || x.device_name || 'ReefRun pump', at: x.last_read_at, err: x.last_error }))];
  const newest = [...all.map((x) => x.at), dose?.probeMap?.redsea_heads_at].filter(Boolean).sort().pop() ?? null;
  const errs = all.filter((x) => x.err);
  const tone: Tone = !all.length && !dose ? 'dim' : errs.length ? 'amber' : (minsSince(newest) ?? Infinity) <= 180 ? 'good' : 'amber';

  const diag: { tone: Tone; text: React.ReactNode }[] = [];
  for (const e of errs) diag.push({ tone: 'amber', text: <><b>{e.name}</b>: {String(e.err).slice(0, 160)} Red Sea devices answer only on your home network, so this usually means the app was opened away from home, or the device&apos;s IP address changed. Open the app at home to read it again.</> });
  if (!errs.length && (minsSince(newest) ?? Infinity) > 180) diag.push({ tone: 'amber', text: <>Last read {ago(newest)}. Red Sea devices are read when the app is open on your home Wi-Fi{hub ? ' or the tablet hub is running' : ''}.</> });
  if (!diag.length && (all.length || dose)) diag.push({ tone: 'good', text: 'Every device answered at the last read.' });

  return (
    <div>
      <DetailHeader title='Red Sea ReefBeat' sub={tank.name} tone={tone} status={newest ? 'Last read ' + ago(newest) : 'Not read yet'} />
      <Diagnosis items={diag} />

      {devices.length ? (
        <>
          <SectionTitle>Devices</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 14 }}>
            {devices.map((x) => {
              const s = (x.state ?? {}) as Record<string, any>;
              const facts = FACTS[x.kind] ?? Object.keys(s).filter((k) => k !== 'kind' && ['string', 'number', 'boolean'].includes(typeof s[k])).slice(0, 6).map((k) => [k, k] as [string, string]);
              return (
                <div key={x.id} style={pan}>
                  <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--hi)' }}>{x.label || REDSEA_KIND_LABEL[x.kind] || x.hw_model || 'Red Sea device'}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--dim)', marginBottom: 8 }}>{[x.hw_model, x.local_ip].filter(Boolean).join(' · ')}</div>
                  {facts.map(([label, key, unit]) => <InfoRow key={key} k={label} v={fmt(s[key], unit)} />)}
                  <InfoRow k='Read' v={ago(x.state_at)} last />
                  {x.last_error ? <div style={{ fontSize: 11.5, color: '#FF8E8E', marginTop: 8 }}>{String(x.last_error).slice(0, 140)}</div> : null}
                  <div style={{ marginTop: 12 }}>
                    <RemoveButton canControl={canControl} label='Disconnect' question={`Disconnect ${x.label || REDSEA_KIND_LABEL[x.kind] || 'this device'}? NextUpReef stops reading it. The device keeps running as it is.`} action={{ kind: 'delete', table: 'redsea_devices', id: x.id }} />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : null}

      {pumps.length ? (
        <>
          <SectionTitle>ReefRun pumps</SectionTitle>
          <ControlNotice hub={hubLite} canControl={canControl} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 14, marginTop: 10 }}>
            {pumps.map((p) => (
              <div key={p.id} style={pan}>
                <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--hi)' }}>{p.label || p.device_name || 'ReefRun pump'}</div>
                <div style={{ fontSize: 11.5, color: 'var(--dim)', marginBottom: 8 }}>{p.pump_model || ''}</div>
                <InfoRow k='Speed' v={p.intensity != null ? p.intensity + '%' : '—'} />
                <InfoRow k='State' v={fmt(p.state)} />
                <InfoRow k='Temperature' v={p.temperature_c != null ? Number(p.temperature_c).toFixed(1) + DEG + 'C' : '—'} />
                <InfoRow k='Read' v={ago(p.last_read_at)} last />
                {p.missing_pump || p.missing_sensor ? <div style={{ fontSize: 11.5, color: 'var(--amber)', marginTop: 8 }}>{p.missing_pump ? 'Controller reports no pump attached. ' : ''}{p.missing_sensor ? 'Controller reports a missing sensor.' : ''}</div> : null}
                <div style={{ marginTop: 12 }}>
                  <HubButtons hub={hubLite} canControl={canControl} buttons={[40, 60, 80, 100].map((v) => ({
                    label: v + '%', tone: 'plain' as const, active: p.intensity === v, type: 'redsea.intensity', payload: { pumpId: p.id, value: v },
                    confirm: `Set ${p.label || 'this pump'} to ${v}%?${/return/i.test(p.label || '') ? '\n\nThis looks like your return pump.' : ''}`, done: `${p.label || 'Pump'} set to ${v}%. (The controller will not run below 40%.)`,
                  }))} />
                </div>
                <div style={{ marginTop: 10 }}>
                  <RemoveButton canControl={canControl} label='Disconnect' question={`Disconnect ${p.label || 'this pump'}? NextUpReef stops reading it. The pump keeps running.`} action={{ kind: 'delete', table: 'redsea_pumps', id: p.id }} />
                </div>
              </div>
            ))}
          </div>
        </>
      ) : null}

      {dose ? (
        <>
          <SectionTitle right={dose.probeMap?.redsea_heads_at ? 'as of ' + ago(dose.probeMap.redsea_heads_at) : undefined}>ReefDose</SectionTitle>
          <div style={pan}>
            {headList.length ? headList.map((h, i) => (
              <InfoRow key={i} last={i === headList.length - 1} k={'Head ' + (h.head ?? h.index ?? i + 1) + (h.name ? ' · ' + h.name : '')}
                v={Object.entries(h).filter(([k, v]) => !['head', 'index', 'name'].includes(k) && ['string', 'number'].includes(typeof v)).slice(0, 4).map(([k, v]) => k.replace(/_/g, ' ') + ' ' + fmt(v)).join(' · ') || '—'} />
            )) : <div style={{ fontSize: 12.5, color: 'var(--dim)' }}>No head data saved yet. Open ReefDose in the app at home to read it.</div>}
            <div style={{ fontSize: 12, color: 'var(--mid)', marginTop: 10 }}>Doses, schedules and disconnecting ReefDose are done in the app on your home Wi-Fi. What it doses shows on the Dosing page.</div>
          </div>
        </>
      ) : null}

      {!devices.length && !pumps.length && !dose ? <div style={{ ...pan, marginTop: 16, fontSize: 13, color: 'var(--mid)' }}>No Red Sea devices on this tank.</div> : null}
    </div>
  );
}
