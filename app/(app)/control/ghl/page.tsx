/* eslint-disable @typescript-eslint/no-explicit-any -- PostgREST rows are untyped in the portal */
import { loadContext, loadControllers, sourceLabel } from '@/lib/devices-server';
import { ago, minsSince, syncOk, type Tone } from '@/lib/devices';
import { DetailHeader, Diagnosis, InfoRow, SectionTitle, pan } from '../ui';
import { RemoveButton } from '../actions';

export const dynamic = 'force-dynamic';

export default async function GhlPage() {
  const { supabase, user, tank, canControl } = await loadContext();
  if (!tank || !user) return <div><h1>GHL ProfiLux</h1></div>;
  const ghl = (await loadControllers(supabase, tank.id)).find((c) => c.type === 'ghl') ?? null;
  if (!ghl) {
    return (
      <div>
        <DetailHeader title='GHL ProfiLux' sub={tank.name} tone='dim' status='Not connected' />
        <div style={{ ...pan, marginTop: 16, fontSize: 13, color: 'var(--mid)' }}>No ProfiLux is connected. It only answers on your home network, so connect it in the app while you are on your home Wi-Fi.</div>
      </div>
    );
  }
  const syncs = ((await supabase.from('controller_sync_log').select('synced_at, status, params_logged, error_message, source').eq('integration_id', ghl.id).order('synced_at', { ascending: false }).limit(8)).data ?? []) as any[];
  const age = minsSince(ghl.lastSync);
  const failed = !!ghl.status && !syncOk(ghl.status);
  const tone: Tone = failed ? 'bad' : age != null && age <= 180 ? 'good' : 'amber';
  const diag: { tone: Tone; text: React.ReactNode }[] = [
    failed ? { tone: 'bad', text: <>The last sync failed{ghl.error ? ': ' + ghl.error : ''}. Check the ProfiLux address ({ghl.hostname || 'not saved'}) in the app on your home Wi-Fi.</> }
      : age == null || age > 180 ? { tone: 'amber', text: <>No sync for {ago(ghl.lastSync)}. The ProfiLux is read when the app is open at home or a tablet hub is running.</> }
      : { tone: 'good', text: <>Readings are coming in. Last sync {ago(ghl.lastSync)}.</> },
  ];
  return (
    <div>
      <DetailHeader title='GHL ProfiLux' sub={tank.name + (ghl.hostname ? ' · ' + ghl.hostname : '')} tone={tone} status={failed ? 'Last sync failed' : 'Synced ' + ago(ghl.lastSync)} />
      <Diagnosis items={diag} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 14, marginTop: 16, alignItems: 'start' }}>
        <div style={pan}>
          <InfoRow k='Address' v={ghl.hostname || 'not saved'} />
          <InfoRow k='Last sync' v={ago(ghl.lastSync)} />
          <InfoRow k='Probe mapping' v={Object.entries(ghl.probeMap).filter(([, v]) => typeof v === 'string').map(([k, v]) => k + ' → ' + v).join(', ') || 'none'} last />
          <div style={{ marginTop: 12 }}>
            <RemoveButton canControl={canControl} label='Disconnect ProfiLux' question='Disconnect this controller? NextUpReef stops reading it. The ProfiLux carries on running your tank exactly as before.' action={{ kind: 'deactivate', table: 'controller_integrations', id: ghl.id }} after='/control' />
          </div>
        </div>
        <div style={pan}>
          <div style={{ fontSize: 12.5, color: 'var(--mid)', fontWeight: 600, marginBottom: 6 }}>Sync history</div>
          {syncs.length ? syncs.map((r, i) => <InfoRow key={i} last={i === syncs.length - 1} k={ago(r.synced_at) + (r.source ? ' · ' + sourceLabel(r.source) : '')} v={syncOk(r.status) ? 'ok' : String(r.error_message || 'failed').slice(0, 80)} color={syncOk(r.status) ? undefined : 'var(--bad)'} />)
            : <div style={{ fontSize: 12.5, color: 'var(--dim)' }}>No sync history recorded.</div>}
        </div>
      </div>
      <SectionTitle>Control</SectionTitle>
      <div style={{ ...pan, fontSize: 12.5, color: 'var(--mid)' }}>Feed pause and other ProfiLux settings are changed in the app on your home Wi-Fi.</div>
    </div>
  );
}
