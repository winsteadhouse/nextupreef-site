/* eslint-disable @typescript-eslint/no-explicit-any -- PostgREST rows are untyped in the portal */
import { loadContext } from '@/lib/devices-server';
import { ago, minsSince, type Tone } from '@/lib/devices';
import { DEG, DetailHeader, Diagnosis, InfoRow, Pill, pan } from '../ui';

export const dynamic = 'force-dynamic';

export default async function SensorsPage() {
  const { supabase, user, tank } = await loadContext();
  if (!tank || !user) return <div><h1>Temperature sensors</h1></div>;
  const sensors = ((await supabase.from('tank_sensors').select('id, kind, name, location, role, last_temp_f, last_read_at, last_error, log_to_params, log_interval_min, alert_low_f, alert_high_f, alert_active, push_enabled, last_push_at').eq('tank_id', tank.id).eq('is_active', true).order('created_at')).data ?? []) as any[];
  const lastOf = (s: any) => [s.last_read_at, s.last_push_at].filter(Boolean).sort().pop() ?? null;
  const newest = sensors.map(lastOf).filter(Boolean).sort().pop() ?? null;
  const tone: Tone = !sensors.length ? 'dim' : sensors.some((s) => s.alert_active) ? 'bad' : (minsSince(newest) ?? Infinity) <= 30 ? 'good' : 'amber';

  const diag: { tone: Tone; text: React.ReactNode }[] = [];
  for (const s of sensors) {
    const age = minsSince(lastOf(s));
    if (s.alert_active) diag.push({ tone: 'bad', text: <><b>{s.name}</b> is outside its alert range ({s.alert_low_f}–{s.alert_high_f}{DEG}F).</> });
    if (s.last_error) diag.push({ tone: 'amber', text: <><b>{s.name}</b>: {String(s.last_error).slice(0, 160)}</> });
    if (age == null || age > 30) diag.push({ tone: 'amber', text: s.push_enabled
      ? <><b>{s.name}</b> has not sent a reading for {ago(lastOf(s))}. It pushes on its own, so check it has power and Wi-Fi.</>
      : <><b>{s.name}</b> was last read {ago(lastOf(s))}. Without self-push it is only read when the app is open at home. Turn on self-push in the app so it reports around the clock.</> });
  }
  if (sensors.length && !diag.length) diag.push({ tone: 'good', text: 'All sensors are reporting.' });

  return (
    <div>
      <DetailHeader title='Temperature sensors' sub={tank.name} tone={tone} status={sensors.length ? 'Read ' + ago(newest) : 'None added'} />
      <Diagnosis items={diag} />
      {sensors.length ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14, marginTop: 16 }}>
          {sensors.map((s) => (
            <div key={s.id} style={pan}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--hi)' }}>{s.name}</div>
                {s.role === 'primary' ? <Pill text='main' tone='dim' /> : null}
              </div>
              <div style={{ fontSize: 30, fontWeight: 700, color: s.alert_active ? 'var(--bad)' : 'var(--hi)', margin: '8px 0' }}>{s.last_temp_f != null ? Number(s.last_temp_f).toFixed(1) + DEG + 'F' : '—'}</div>
              <InfoRow k='Last reading' v={ago(lastOf(s))} />
              <InfoRow k='Reporting' v={s.push_enabled ? 'self-push, every few minutes' : 'when the app is open at home'} />
              <InfoRow k='Alerts' v={s.alert_low_f != null && s.alert_high_f != null ? s.alert_low_f + '–' + s.alert_high_f + DEG + 'F' : 'off'} />
              <InfoRow k='Saves to your log' v={s.log_to_params ? 'yes' + (s.log_interval_min ? ', every ' + s.log_interval_min + ' min' : '') : 'no'} last />
            </div>
          ))}
        </div>
      ) : <div style={{ ...pan, marginTop: 16, fontSize: 13, color: 'var(--mid)' }}>No sensors on this tank. Add a Shelly temperature sensor in the app.</div>}
      <div style={{ ...pan, marginTop: 16, fontSize: 12.5, color: 'var(--mid)' }}>Change alert limits and self-push in the app; those settings are written to the sensor on your home Wi-Fi.</div>
    </div>
  );
}
