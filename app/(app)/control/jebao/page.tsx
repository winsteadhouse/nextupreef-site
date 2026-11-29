/* eslint-disable @typescript-eslint/no-explicit-any -- PostgREST rows are untyped in the portal */
import { loadContext } from '@/lib/devices-server';
import { JEBAO_FAULTS, ago, jebaoMode, minsSince, type Tone } from '@/lib/devices';
import { DetailHeader, Diagnosis, InfoRow, Pill, pan } from '../ui';
import { RemoveButton } from '../actions';

export const dynamic = 'force-dynamic';

export default async function JebaoPage() {
  const { supabase, user, tank, canControl } = await loadContext();
  if (!tank || !user) return <div><h1>Jebao pumps</h1></div>;
  const pumps = ((await supabase.from('jebao_pumps').select('id, label, location, state, state_at, faults, last_error, cloud_online').eq('tank_id', tank.id).eq('is_active', true).order('created_at')).data ?? []) as any[];

  const faulty = pumps.filter((p) => Array.isArray(p.faults) && p.faults.length);
  const offline = pumps.filter((p) => p.cloud_online === false);
  const newest = pumps.map((p) => p.state_at).filter(Boolean).sort().pop() ?? null;
  const tone: Tone = !pumps.length ? 'dim' : faulty.length ? 'bad' : offline.length ? 'amber' : (minsSince(newest) ?? Infinity) <= 180 ? 'good' : 'amber';

  const diag: { tone: Tone; text: React.ReactNode }[] = [];
  for (const p of faulty) diag.push({ tone: 'bad', text: <><b>{p.label || 'Pump'}</b> reports: {(p.faults as string[]).map((f) => JEBAO_FAULTS[f] ?? f).join(', ')}. Unplug it, clear the impeller and check it is fully under water.</> });
  for (const p of offline) diag.push({ tone: 'amber', text: <><b>{p.label || 'Pump'}</b> is offline in the Jebao cloud. Check its controller has power and Wi-Fi; the Jebao app will show the same.</> });
  for (const p of pumps) if (p.last_error && !faulty.includes(p)) diag.push({ tone: 'amber', text: <><b>{p.label || 'Pump'}</b>: {String(p.last_error).slice(0, 160)}</> });
  if (pumps.length && (minsSince(newest) ?? Infinity) > 180) diag.push({ tone: 'amber', text: <>Pump states were last read {ago(newest)}. They refresh when the Jebao screen is opened in the app.</> });
  if (pumps.length && !diag.length) diag.push({ tone: 'good', text: 'All pumps online with no faults.' });

  return (
    <div>
      <DetailHeader title='Jebao pumps' sub={tank.name} tone={tone} status={!pumps.length ? 'None added' : faulty.length ? 'Fault reported' : offline.length ? offline.length + ' offline' : 'Updated ' + ago(newest)} />
      <Diagnosis items={diag} />
      {pumps.length ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 14, marginTop: 16 }}>
          {pumps.map((p) => {
            const s = (p.state ?? {}) as Record<string, any>;
            const running = !!s.SwitchON;
            return (
              <div key={p.id} style={pan}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <div>
                    <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--hi)' }}>{p.label || 'Jebao pump'}</div>
                    {p.location ? <div style={{ fontSize: 11.5, color: 'var(--dim)' }}>{p.location}</div> : null}
                  </div>
                  <Pill text={p.cloud_online === false ? 'offline' : running ? 'running' : 'stopped'} tone={p.cloud_online === false ? 'amber' : running ? 'good' : 'dim'} />
                </div>
                <InfoRow k='Mode' v={running ? jebaoMode(s.Mode) : 'Stopped'} />
                <InfoRow k='Flow' v={s.Flow != null ? s.Flow + '%' : '—'} />
                <InfoRow k='Wave frequency' v={s.Frequency != null ? String(s.Frequency) : '—'} />
                <InfoRow k='Feed pause' v={s.FeedTime != null ? s.FeedTime + ' min' : '—'} />
                <InfoRow k='Faults' v={Array.isArray(p.faults) && p.faults.length ? p.faults.map((f: string) => JEBAO_FAULTS[f] ?? f).join(', ') : 'none'} color={Array.isArray(p.faults) && p.faults.length ? 'var(--bad)' : undefined} />
                <InfoRow k='Read' v={ago(p.state_at)} last />
                <div style={{ marginTop: 12 }}>
                  <RemoveButton canControl={canControl} label='Disconnect pump' question={`Disconnect ${p.label || 'this pump'}? NextUpReef stops reading it. It keeps running on its own schedule and nothing changes in the Jebao app.`}
                    action={{ kind: 'delete', table: 'jebao_pumps', id: p.id }} />
                </div>
              </div>
            );
          })}
        </div>
      ) : <div style={{ ...pan, marginTop: 16, fontSize: 13, color: 'var(--mid)' }}>No Jebao pumps on this tank. Sign in to your Jebao account in the app to add them.</div>}
      <div style={{ ...pan, marginTop: 16, fontSize: 12.5, color: 'var(--mid)', lineHeight: 1.6 }}>Change a pump&apos;s mode, flow or feed pause in the app.</div>
    </div>
  );
}
