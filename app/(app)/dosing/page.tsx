/* eslint-disable @typescript-eslint/no-explicit-any -- PostgREST rows are untyped in the portal */
import { daysAgoIso } from '@/lib/devices';
import { loadContext } from '@/lib/devices-server';
import type { DosingProduct } from '@/lib/dosing-constants';
import type { Pt, TestParam } from '@/lib/dosing-math';
import DosingClient, { type DoseEvent, type DoserLink } from './DosingClient';

export const dynamic = 'force-dynamic';

export default async function DosingPage() {
  const { supabase, user, tank, canControl } = await loadContext();
  if (!tank || !user) return <div><h1>Dosing</h1><p style={{ color: 'var(--mid)', marginTop: 8 }}>No tank selected yet.</p></div>;

  const [prodRes, evRes, handRes, logRes, outRes, ctrlRes, jbRes, alkEverRes] = await Promise.all([
    supabase.from('dosing_products').select('*').eq('tank_id', tank.id).eq('is_active', true).order('created_at', { ascending: true }),
    supabase.from('dose_events').select('id, product_id, outlet_id, amount_ml, dosed_at, source, note').eq('tank_id', tank.id).gte('dosed_at', daysAgoIso(30)).order('dosed_at', { ascending: false }).limit(2000),
    // Hand-logged doses on their own, as the app does: pump-confirmed doses can push them out of the list above.
    supabase.from('dose_events').select('id, product_id, outlet_id, amount_ml, dosed_at, source, note').eq('tank_id', tank.id).in('source', ['user_log', 'manual']).gte('dosed_at', daysAgoIso(60)).order('dosed_at', { ascending: false }).limit(500),
    supabase.from('parameter_logs').select('logged_at, alk, ca, mg').eq('tank_id', tank.id).gte('logged_at', daysAgoIso(45)).or('alk.not.is.null,ca.not.is.null,mg.not.is.null').order('logged_at', { ascending: false }).limit(1000),
    supabase.from('smart_outlets').select('id, display_name, equipment_kind, last_seen_on_network, last_seen_at').eq('tank_id', tank.id).eq('is_active', true),
    supabase.from('controller_integrations').select('id, controller_type').eq('tank_id', tank.id).eq('is_active', true),
    supabase.from('jebao_pumps').select('id').eq('tank_id', tank.id).eq('is_active', true).limit(1),
    supabase.from('parameter_logs').select('id', { count: 'exact', head: true }).eq('tank_id', tank.id).not('alk', 'is', null),
  ]);

  const seen = new Set<string>();
  const events = ([...(evRes.data ?? []), ...(handRes.data ?? [])] as any[])
    .filter((e) => (seen.has(e.id) ? false : (seen.add(e.id), true)))
    .map((e) => ({ id: String(e.id), product_id: e.product_id ?? null, outlet_id: e.outlet_id ?? null, amount_ml: Number(e.amount_ml) || 0, dosed_at: String(e.dosed_at), source: String(e.source ?? ''), note: e.note ?? null })) as DoseEvent[];
  events.sort((a, b) => b.dosed_at.localeCompare(a.dosed_at));

  const series: Record<TestParam, Pt[]> = { alk: [], ca: [], mg: [] };
  for (const l of (logRes.data ?? []) as any[]) {
    const t = new Date(l.logged_at).getTime();
    (['alk', 'ca', 'mg'] as TestParam[]).forEach((k) => { if (l[k] != null && Number.isFinite(Number(l[k]))) series[k].push({ t, v: Number(l[k]) }); });
  }
  (['alk', 'ca', 'mg'] as TestParam[]).forEach((k) => series[k].sort((a, b) => a.t - b.t));

  const ctrlTypes = new Set(((ctrlRes.data ?? []) as any[]).map((c) => String(c.controller_type)));
  const links: DoserLink = {
    hasApex: ctrlTypes.has('apex'), hasHydros: ctrlTypes.has('hydros'), hasReefDose: ctrlTypes.has('redsea'), hasJebao: ((jbRes.data ?? []) as any[]).length > 0,
    outlets: ((outRes.data ?? []) as any[]).map((o) => ({ id: String(o.id), name: String(o.display_name), kind: o.equipment_kind ?? null, seen: [o.last_seen_on_network, o.last_seen_at].filter(Boolean).sort().pop() ?? null })),
  };

  return (
    <DosingClient
      userId={user.id}
      tank={{ id: tank.id, name: tank.name }}
      products={(prodRes.data ?? []) as DosingProduct[]}
      events={events}
      series={series}
      alkEver={alkEverRes.count ?? 0}
      links={links}
      canCalc={canControl}
    />
  );
}
