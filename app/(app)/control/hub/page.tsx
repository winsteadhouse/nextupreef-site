/* eslint-disable @typescript-eslint/no-explicit-any -- PostgREST rows are untyped in the portal */
import { loadContext, loadHub } from '@/lib/devices-server';
import { ago, hubState, type Tone } from '@/lib/devices';
import { DetailHeader, Diagnosis, InfoRow, Pill, SectionTitle, pan } from '../ui';
import { HubPing, type HubLite } from '../actions';

export const dynamic = 'force-dynamic';

const CMD_LABEL: Record<string, string> = { 'outlet.set': 'Switch outlet', 'apex.outlet': 'Apex outlet', 'apex.feed': 'Apex feed', 'redsea.intensity': 'ReefRun speed', 'ghl.feedpause': 'ProfiLux feed pause', 'sync.now': 'Connection test', reboot_outlet: 'Restart outlet' };

function describe(c: any): string {
  const p = c.payload ?? {};
  if (c.type === 'apex.outlet') return (p.did ?? '') + ' → ' + (p.state ?? '');
  if (c.type === 'outlet.set') return p.on ? 'on' : 'off';
  if (c.type === 'redsea.intensity') return (p.value ?? '') + '%';
  return '';
}

export default async function HubPage() {
  const { supabase, user, tank, canControl } = await loadContext();
  if (!tank || !user) return <div><h1>Tablet hub</h1></div>;
  const hub = await loadHub(supabase, tank.id);
  const hs = hubState(hub);
  const cmds = hub ? (((await supabase.from('hub_commands').select('type, payload, status, error, created_at, executed_at').eq('hub_id', hub.id).order('created_at', { ascending: false }).limit(15)).data ?? []) as any[]) : [];
  const hubLite: HubLite = hub ? { id: hub.id, tankId: hub.tankId, name: hub.name, state: hs, lastSeen: hub.lastSeen } : null;
  const tone: Tone = !hub ? 'dim' : hs === 'online' ? 'good' : hs === 'unreachable' ? 'amber' : 'bad';

  const diag: { tone: Tone; text: React.ReactNode }[] = [];
  if (!hub) diag.push({ tone: 'dim', text: 'No tablet hub on this tank. A hub is a tablet left at home with the NextUpReef app open on its Tank Hub screen. It reads your local devices for the web and carries out commands you send from here.' });
  else if (hs === 'online') diag.push({ tone: 'good', text: <>{hub.name} is online. Use the test below to prove a command makes the round trip.</> });
  else diag.push({ tone: hs === 'unreachable' ? 'amber' : 'bad', text: <>{hub.name} last checked in {ago(hub.lastSeen)}. Check the tablet is powered, on your home Wi-Fi, and showing the Tank Hub screen in the app. Android battery saving can also stop it: set NextUpReef to &quot;Unrestricted&quot; battery use on that tablet.</> });
  const failedCmds = cmds.filter((c) => c.status === 'failed');
  if (failedCmds.some((c) => /does not know how/i.test(String(c.error)))) diag.push({ tone: 'amber', text: 'A recent command failed because the tablet is running an older version of the app. Update NextUpReef on the tablet.' });
  if (hub?.lastError) diag.push({ tone: 'bad', text: <>Last error reported by the tablet: {hub.lastError}</> });

  return (
    <div>
      <DetailHeader title='Tablet hub' sub={tank.name} tone={tone} status={!hub ? 'Not set up' : hs === 'online' ? 'Online' : 'Last seen ' + ago(hub.lastSeen)} />
      <Diagnosis items={diag} />
      {hub ? (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 14, marginTop: 16, alignItems: 'start' }}>
            <div style={pan}>
              <InfoRow k='Device' v={hub.name} />
              <InfoRow k='Platform' v={[hub.platform, hub.appVersion ? 'app ' + hub.appVersion : null].filter(Boolean).join(' · ') || '—'} />
              <InfoRow k='Last check-in' v={ago(hub.lastSeen)} />
              <InfoRow k='Last device reading' v={ago(hub.lastReading)} />
              <InfoRow k='Polls the Apex' v={hub.pollsApex ? 'yes' : 'no'} last />
            </div>
            <div style={pan}>
              <div style={{ fontSize: 12.5, color: 'var(--mid)', fontWeight: 600, marginBottom: 8 }}>Connection test</div>
              <div style={{ fontSize: 12.5, color: 'var(--mid)', marginBottom: 10, lineHeight: 1.5 }}>Sends a message the tablet only acknowledges. Nothing on your tank changes.</div>
              <HubPing hub={hubLite} canControl={canControl} />
            </div>
          </div>
          <SectionTitle right='last 15'>Recent commands</SectionTitle>
          <div style={{ ...pan, padding: '4px 17px' }}>
            {cmds.length ? cmds.map((c, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '9px 0', borderTop: i ? '1px solid var(--hair)' : 'none', fontSize: 12.5, flexWrap: 'wrap' }}>
                <span style={{ color: 'var(--hi)' }}>{CMD_LABEL[c.type] ?? c.type}<span style={{ color: 'var(--dim)' }}>{describe(c) ? ' · ' + describe(c) : ''}</span></span>
                <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  {c.error ? <span style={{ color: '#FF8E8E', fontSize: 11.5, maxWidth: 360 }}>{String(c.error).slice(0, 120)}</span> : null}
                  <Pill text={c.status} tone={c.status === 'done' ? 'good' : c.status === 'failed' ? 'bad' : c.status === 'expired' ? 'amber' : 'dim'} />
                  <span style={{ color: 'var(--dim)', minWidth: 56, textAlign: 'right' }}>{ago(c.created_at)}</span>
                </span>
              </div>
            )) : <div style={{ fontSize: 12.5, color: 'var(--dim)', padding: '8px 0' }}>No commands sent yet.</div>}
          </div>
        </>
      ) : null}
    </div>
  );
}
