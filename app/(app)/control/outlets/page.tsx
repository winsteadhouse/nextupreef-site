/* eslint-disable @typescript-eslint/no-explicit-any -- PostgREST rows are untyped in the portal */
import Link from 'next/link';
import { loadContext, loadHub, OUTLET_COLS } from '@/lib/devices-server';
import { ago, hubState, isHeaterKind, minsSince, outletSeen, type Tone } from '@/lib/devices';
import { DetailHeader, Diagnosis, OutletCard, SectionTitle, pan } from '../ui';
import { ControlNotice, HubButtons, RemoveButton, type HubLite } from '../actions';

export const dynamic = 'force-dynamic';

export default async function OutletsPage() {
  const { supabase, user, tank, canControl } = await loadContext();
  if (!tank || !user) return <div><h1>Smart outlets</h1><p style={{ color: 'var(--mid)', marginTop: 8 }}>No tank selected.</p></div>;
  const [outRes, hub, runtimeRes, doseRes] = await Promise.all([
    supabase.from('smart_outlets').select(OUTLET_COLS).eq('tank_id', tank.id).eq('is_active', true).order('display_name'),
    loadHub(supabase, tank.id),
    supabase.rpc('control_outlet_runtime', { p_tank: tank.id }),
    supabase.from('dose_events').select('amount_ml, dosed_at, outlet_id').eq('tank_id', tank.id).order('dosed_at', { ascending: false }).limit(40),
  ]);
  const outlets = (outRes.data ?? []) as any[];
  const ids = outlets.map((o) => o.id);
  const powerRows = ids.length ? (((await supabase.from('outlet_power_readings').select('outlet_id, watts, recorded_at').in('outlet_id', ids).order('recorded_at', { ascending: false }).limit(700)).data ?? []) as any[]) : [];
  const power: Record<string, number[]> = {};
  for (const r of powerRows) { (power[r.outlet_id] ||= []); if (power[r.outlet_id].length < 40) power[r.outlet_id].push(Number(r.watts) || 0); }
  for (const k of Object.keys(power)) power[k].reverse();
  const runtime: Record<string, number> = {};
  for (const r of (runtimeRes.data ?? []) as any[]) runtime[r.outlet_id] = Number(r.avg_on_hours);
  const doses = (doseRes.data ?? []) as any[];

  const hs = hubState(hub);
  const hubLite: HubLite = hub ? { id: hub.id, tankId: hub.tankId, name: hub.name, state: hs, lastSeen: hub.lastSeen } : null;
  const online = outlets.filter((o) => (minsSince(outletSeen(o)) ?? Infinity) <= 30).length;
  const tone: Tone = !outlets.length ? 'dim' : online === outlets.length ? 'good' : online ? 'amber' : 'bad';

  const diag: { tone: Tone; text: React.ReactNode }[] = [];
  if (outlets.length && online < outlets.length) diag.push({ tone: 'amber', text: <>{outlets.length - online} outlet{outlets.length - online === 1 ? ' has' : 's have'} not checked in for over 30 minutes. The web only learns about a plug when the app pings it on your home Wi-Fi, your tablet hub polls it, or the plug calls in after a dose. If the app at home cannot reach it either, power-cycle the plug and check it is still on your Wi-Fi.</> });
  for (const o of outlets) if (o.last_error) diag.push({ tone: 'bad', text: <><b>{o.display_name}</b>: {String(o.last_error).slice(0, 160)}</> });
  if (!diag.length && outlets.length) diag.push({ tone: 'good', text: 'Every outlet checked in within the last 30 minutes.' });

  return (
    <div>
      <DetailHeader title='Smart outlets' sub={tank.name} tone={tone} status={outlets.length ? online + ' of ' + outlets.length + ' online' : 'None added'} />
      <Diagnosis items={diag} />
      <ControlNotice hub={hubLite} canControl={canControl} />
      {outlets.length ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 14, marginTop: 16 }}>
          {outlets.map((o) => {
            const heater = isHeaterKind(o.equipment_kind);
            const doser = o.equipment_kind === 'doser';
            const ch = o.channel_index ?? 0;
            return (
              <OutletCard key={o.id} o={o} spark={power[o.id] || []} avgOn={runtime[o.id]} lastDose={doser ? doses.find((d) => d.outlet_id === o.id) : null}>
                {heater ? (
                  <div style={{ fontSize: 11.5, color: 'var(--dim)' }}>Heaters are never switched from NextUpReef. Your controller keeps that job.</div>
                ) : (
                  <HubButtons hub={hubLite} canControl={canControl} buttons={doser ? [
                    // A doser left ON pours its whole bottle in. The web only offers OFF, as an emergency stop.
                    { label: 'Stop (off)', tone: 'off', type: 'outlet.set', payload: { on: false, autoOffSec: null, channel: ch }, outletId: o.id, confirm: `Switch ${o.display_name} OFF now? Scheduled doses continue as normal afterwards.`, done: `${o.display_name} is off.` },
                  ] : [
                    { label: 'On', tone: 'on', active: !!o.last_output_on, type: 'outlet.set', payload: { on: true, autoOffSec: null, channel: ch }, outletId: o.id, confirm: `Turn ${o.display_name} ON?`, done: `${o.display_name} is on.` },
                    { label: 'Off', tone: 'off', active: !o.last_output_on, type: 'outlet.set', payload: { on: false, autoOffSec: null, channel: ch }, outletId: o.id, confirm: `Turn ${o.display_name} OFF?`, done: `${o.display_name} is off.` },
                  ]} />
                )}
                <div style={{ marginTop: 10 }}>
                  <RemoveButton canControl={canControl} label='Hide from NextUpReef' question={`Hide ${o.display_name}? Its history, schedules and setup are kept, and adding it again in the app brings it back. The plug itself keeps running.`}
                    action={{ kind: 'deactivate', table: 'smart_outlets', id: o.id }} />
                </div>
              </OutletCard>
            );
          })}
        </div>
      ) : <div style={{ ...pan, marginTop: 16, fontSize: 13, color: 'var(--mid)' }}>No smart outlets on this tank. Add Shelly plugs in the app while you are on your home Wi-Fi.</div>}

      <SectionTitle>Schedules and dosing</SectionTitle>
      <div style={{ ...pan, fontSize: 13, color: 'var(--mid)', lineHeight: 1.6 }}>
        On and off schedules are written to the plug itself, which needs your home Wi-Fi, so they are set in the app. Doser outlets, their doses today and their history are on the <Link href='/dosing' style={{ color: 'var(--cyan)' }}>Dosing page</Link>.
        {hub ? <> Commands from this page go through {hub.name} (last seen {ago(hub.lastSeen)}).</> : null}
      </div>
    </div>
  );
}
