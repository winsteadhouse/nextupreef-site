/* eslint-disable @typescript-eslint/no-explicit-any -- PostgREST rows are untyped in the portal */
import { loadContext, loadControllers } from '@/lib/devices-server';
import { ago, minsSince, syncOk, type Tone } from '@/lib/devices';
import { DEG, DetailHeader, Diagnosis, InfoRow, Pill, SectionTitle, pan } from '../ui';
import { HydrosConnect, HydrosControls, RemoveButton, Collapsible } from '../actions';

export const dynamic = 'force-dynamic';

export default async function HydrosPage() {
  const { supabase, user, tank, canControl } = await loadContext();
  if (!tank || !user) return <div><h1>CoralVue HYDROS</h1></div>;
  const hydros = (await loadControllers(supabase, tank.id)).find((c) => c.type === 'hydros') ?? null;

  if (!hydros) {
    return (
      <div>
        <DetailHeader title='CoralVue HYDROS' sub={tank.name} tone='dim' status='Not connected' />
        <SectionTitle>Connect your HYDROS</SectionTitle>
        <div style={pan}><HydrosConnect tankId={tank.id} canControl={canControl} existing={false} /></div>
      </div>
    );
  }

  const snap = (hydros.probeMap?.hydros_state ?? null) as any;
  const vals = (hydros.probeMap?.hydros_vals ?? null) as any;
  const device = (hydros.probeMap?.hydros_device ?? null) as any;
  const snapAt = (hydros.probeMap?.hydros_state_at ?? hydros.lastSync) as string | null;
  const age = minsSince(hydros.lastSync);
  const failed = !!hydros.status && !syncOk(hydros.status) && hydros.status !== 'paused';
  const tone: Tone = failed ? 'bad' : hydros.status === 'paused' ? 'amber' : age != null && age <= 60 ? 'good' : 'amber';

  const diag: { tone: Tone; text: React.ReactNode }[] = [];
  if (hydros.status === 'auth_error') diag.push({ tone: 'bad', text: 'HYDROS did not accept the saved key. In the HYDROS app, create a new key with Provider ID nextupreef and replace it below.' });
  else if (failed) diag.push({ tone: 'bad', text: <>The last sync failed{hydros.error ? ': ' + hydros.error : ''}. Use Refresh from HYDROS below; if it keeps failing, check the controller is online in the HYDROS app.</> });
  else if (hydros.status === 'paused') diag.push({ tone: 'amber', text: 'Background syncing is paused because this account is not on Pro.' });
  else if (age == null || age > 60) diag.push({ tone: 'amber', text: <>No HYDROS sync for {ago(hydros.lastSync)}. HYDROS syncs in the background from the cloud, so this usually means the controller itself is offline. Check it in the HYDROS app.</> });
  else diag.push({ tone: 'good', text: <>Syncing from the HYDROS cloud. Last sync {ago(hydros.lastSync)}. This works from anywhere, no home Wi-Fi needed.</> });
  const alerts = [...(snap?.sensors ?? []), ...(snap?.outputs ?? [])].filter((x: any) => x?.alert);
  for (const a of alerts) diag.push({ tone: 'bad', text: <><b>{a.name}</b>: {a.alert}</> });

  const readings: [string, number | null, string, number][] = vals ? [['Temperature', vals.temp, DEG + 'F', 1], ['pH', vals.ph, '', 2], ['Salinity', vals.salinity, '', 3], ['ORP', vals.orp, 'mV', 0], ['Alkalinity', vals.alk ?? null, 'dKH', 2]] : [];

  return (
    <div>
      <DetailHeader title='CoralVue HYDROS' sub={tank.name + (device?.name ? ' · ' + device.name : '') + (device?.type ? ' · ' + device.type : '')} tone={tone} status={failed ? 'Sync failed' : 'Synced ' + ago(hydros.lastSync)} />
      <Diagnosis items={diag} />

      <SectionTitle right={snapAt ? 'as of ' + ago(snapAt) : undefined}>Readings</SectionTitle>
      {readings.some((r) => r[1] != null) ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 12 }}>
          {readings.filter((r) => r[1] != null).map(([k, v, unit, dec]) => (
            <div key={k} style={pan}><div style={{ fontSize: 12, color: 'var(--mid)' }}>{k}</div><div style={{ fontSize: 26, fontWeight: 700, color: 'var(--hi)', marginTop: 6 }}>{Number(v).toFixed(dec)} <span style={{ fontSize: 12, color: 'var(--dim)', fontWeight: 500 }}>{unit}</span></div></div>
          ))}
        </div>
      ) : <div style={{ ...pan, fontSize: 13, color: 'var(--mid)' }}>No readings yet. They appear a few minutes after the first sync.</div>}

      {snap?.outputs?.length ? (
        <>
          <SectionTitle right={snap.mode ? 'mode: ' + snap.mode : undefined}>Outputs</SectionTitle>
          <div style={{ ...pan, padding: '4px 17px' }}>
            {(snap.outputs as any[]).map((o, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '9px 0', borderTop: i ? '1px solid var(--hair)' : 'none', fontSize: 13, flexWrap: 'wrap' }}>
                <span style={{ color: 'var(--hi)', fontWeight: 600 }}>{o.name}</span>
                <span style={{ display: 'flex', gap: 8, alignItems: 'center', color: 'var(--mid)', fontSize: 12 }}>
                  {o.watts != null ? <span>{Number(o.watts).toFixed(0)} W</span> : null}
                  {o.level != null ? <span>level {o.level}</span> : null}
                  {o.override ? <Pill text='override' tone='amber' /> : <Pill text='auto' tone='dim' />}
                  {o.alert ? <Pill text='alert' tone='bad' /> : null}
                </span>
              </div>
            ))}
          </div>
        </>
      ) : null}

      <SectionTitle>Control</SectionTitle>
      {canControl
        ? <HydrosControls integrationId={hydros.id} canControl={canControl} readOnlyKey={hydros.permission === 'read'} />
        : <div style={{ ...pan, fontSize: 13, color: 'var(--mid)' }}>Controlling your HYDROS from the web is part of Pro.</div>}

      {snap?.health?.length ? (
        <>
          <SectionTitle>Controller health</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
            {(snap.health as any[]).map((h, i) => (
              <div key={i} style={pan}>
                <InfoRow k='Module' v={h.id} />
                <InfoRow k='Wi-Fi' v={h.wifi_state ?? '—'} />
                <InfoRow k='Bus power' v={h.bus_power != null ? String(h.bus_power) : '—'} />
                <InfoRow k='Temperature' v={h.temp_c != null ? Number(h.temp_c).toFixed(0) + DEG + 'C' : '—'} />
                <InfoRow k='SD card' v={h.sd_card ?? '—'} last />
              </div>
            ))}
          </div>
        </>
      ) : null}

      <SectionTitle>Manage</SectionTitle>
      <div style={{ ...pan, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <InfoRow k='Key permission' v={hydros.permission === 'read' ? 'Read only' : 'Read & write'} />
        <InfoRow k='Firmware' v={snap?.version ?? '—'} last />
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          {canControl ? <Collapsible title='Replace device key'><HydrosConnect tankId={tank.id} canControl={canControl} existing /></Collapsible> : null}
          <RemoveButton canControl={canControl} label='Disconnect HYDROS' question='Disconnect HYDROS? NextUpReef stops syncing it. Your past readings stay. To fully revoke access, also delete the key in the HYDROS app.' action={{ kind: 'hydros', tankId: tank.id }} />
        </div>
      </div>
    </div>
  );
}
