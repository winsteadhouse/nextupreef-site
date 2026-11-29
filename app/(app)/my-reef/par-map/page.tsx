/* eslint-disable @typescript-eslint/no-explicit-any -- PostgREST rows are untyped in the portal */
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { getActiveTank } from '@/lib/active-tank';
import type { ParPoint } from '@/lib/par';
import ParMapClient, { type Coral, type LightSnap, type ParMapRow } from './ParMapClient';

export const dynamic = 'force-dynamic';

/** A sump or refugium light does not light the display, so it is left off a new map. */
const lightsTheDisplay = (name: string) => !/sump|refugium|fuge/i.test(name);

function cleanPoints(raw: unknown): ParPoint[] {
  if (!Array.isArray(raw)) return [];
  const out: ParPoint[] = [];
  for (const p of raw as Record<string, unknown>[]) {
    const x = Number(p?.x), y = Number(p?.y), par = Number(p?.par);
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(par)) continue;
    const d = p.depth === 'front' || p.depth === 'mid' || p.depth === 'back' ? p.depth : undefined;
    out.push(d ? { x, y, par, depth: d } : { x, y, par });
  }
  return out;
}
function cleanLights(raw: unknown): LightSnap[] {
  if (!Array.isArray(raw)) return [];
  return (raw as Record<string, any>[]).map((l) => ({
    name: String(l?.name ?? 'Light'),
    quantity: Number(l?.quantity) > 0 ? Number(l.quantity) : 1,
    distance_inches: l?.distance_inches != null && Number.isFinite(Number(l.distance_inches)) ? Number(l.distance_inches) : null,
    channels: Array.isArray(l?.channels)
      ? l.channels.map((c: any) => ({ label: String(c?.label ?? c?.key ?? ''), color: String(c?.color ?? '#38BDF8'), peak_pct: Number(c?.peak_pct ?? 0) }))
      : [],
  }));
}

export default async function ParMapPage() {
  const supabase = await createClient();
  const { user, tanks, activeTankId } = await getActiveTank();
  const lite = tanks.find((t) => t.id === activeTankId) ?? null;
  if (!lite || !user) {
    return (
      <div>
        <h1>PAR map</h1>
        <p style={{ color: 'var(--mid)', marginTop: 8 }}>No tank selected yet.</p>
      </div>
    );
  }

  const [tankRes, mapRes, eqRes, schedRes, liveRes, photoRes] = await Promise.all([
    supabase.from('tanks').select('id, name, length_in, height_in').eq('id', lite.id).maybeSingle(),
    supabase.from('par_maps').select('id, measured_on, points, lights').eq('tank_id', lite.id).order('measured_on', { ascending: false }).order('created_at', { ascending: false }),
    supabase.from('user_equipment').select('id, nickname, custom_type, custom_name, status, is_active, equipment_catalog(type, brand, model, common_name)').eq('tank_id', lite.id),
    supabase.from('light_schedules').select('equipment_id, quantity, distance_inches, channels').eq('tank_id', lite.id),
    supabase.from('user_livestock').select('id, nickname, custom_name, health_status, par_low_override, par_high_override, livestock_catalog(common_name, par_low, par_high)').eq('tank_id', lite.id).neq('health_status', 'deceased'),
    supabase.from('tank_photos').select('photo_url, width, height, month').eq('tank_id', lite.id).order('month', { ascending: false }).limit(1),
  ]);

  const tank = (tankRes.data ?? { id: lite.id, name: lite.name, length_in: null, height_in: null }) as { id: string; name: string; length_in: number | null; height_in: number | null };

  const maps: ParMapRow[] = ((mapRes.data ?? []) as Record<string, any>[]).map((m) => ({
    id: String(m.id), measured_on: String(m.measured_on), points: cleanPoints(m.points), lights: cleanLights(m.lights),
  }));

  const scheds = (schedRes.data ?? []) as Record<string, any>[];
  const currentLights: LightSnap[] = cleanLights(
    ((eqRes.data ?? []) as Record<string, any>[])
      .filter((e) => (e.equipment_catalog?.type === 'light' || e.custom_type === 'light') && e.status !== 'considering' && e.is_active !== false)
      .map((e) => {
        const sc = scheds.find((x) => x.equipment_id === e.id);
        const cat = e.equipment_catalog;
        return {
          name: e.nickname || e.custom_name || cat?.common_name || [cat?.brand, cat?.model].filter(Boolean).join(' ') || 'Light',
          quantity: sc?.quantity ?? 1,
          distance_inches: sc?.distance_inches ?? null,
          channels: sc?.channels,
        };
      }),
  ).filter((l) => lightsTheDisplay(l.name));

  const corals: Coral[] = [];
  for (const l of (liveRes.data ?? []) as Record<string, any>[]) {
    const low = l.par_low_override ?? l.livestock_catalog?.par_low;
    const high = l.par_high_override ?? l.livestock_catalog?.par_high;
    if (low == null || high == null) continue;
    corals.push({ id: String(l.id), name: String(l.nickname || l.custom_name || l.livestock_catalog?.common_name || 'Coral'), low: Number(low), high: Number(high) });
  }

  const ph = ((photoRes.data ?? []) as Record<string, any>[])[0];
  const photo = ph?.photo_url ? { url: String(ph.photo_url), ratio: ph.width && ph.height ? Number(ph.width) / Number(ph.height) : null } : null;

  return (
    <div className='parmap'>
      <div className='parmap-crumb'><Link href='/my-reef'>My Reef</Link><span>/</span>PAR map</div>
      <ParMapClient
        key={tank.id}
        userId={user.id}
        tank={{ id: tank.id, name: tank.name, lengthIn: tank.length_in != null && Number(tank.length_in) > 0 ? Number(tank.length_in) : null, heightIn: tank.height_in != null && Number(tank.height_in) > 0 ? Number(tank.height_in) : null }}
        maps={maps}
        currentLights={currentLights}
        corals={corals}
        photo={photo}
      />
    </div>
  );
}
