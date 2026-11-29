/* eslint-disable @typescript-eslint/no-explicit-any -- PostgREST rows are untyped in the portal */
// Server-side loader for the Control & Integrations pages. Selects named columns only:
// several of these tables hold device passwords and API keys (apex_password,
// jebao_password, hydros_device_key, http_password) and none of that may reach a page.
import type { SupabaseClient } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/server';
import { getActiveTank } from '@/lib/active-tank';
import { evaluateWebAccess } from '@/lib/access';
import { resolveTargets } from '@/lib/reef';
import type { HubInfo } from '@/lib/devices';

export type Ctrl = {
  id: string; type: string; hostname: string | null; lastSync: string | null; status: string | null; error: string | null;
  probeMap: Record<string, any>; probesSeen: { n: string; t: string | null }[]; feedMode: boolean; permission: string | null;
};

export async function loadContext() {
  const supabase = await createClient();
  const { user, tanks, activeTankId } = await getActiveTank();
  const tank = tanks.find((t) => t.id === activeTankId) ?? null;
  let canControl = false;
  if (user) {
    const { data: profile } = await supabase.from('profiles').select('subscription_tier, trial_ends_at, web_access_grant, web_access_until').eq('id', user.id).maybeSingle();
    const a = evaluateWebAccess(profile);
    // Device control and integrations are Pro, same as the app. A portal-only trial can look, not touch.
    canControl = a.reason === 'pro' || a.reason === 'trial';
  }
  return { supabase, user, tank, canControl };
}

export async function loadHub(supabase: SupabaseClient, tankId: string): Promise<HubInfo | null> {
  const { data } = await supabase.from('hub_devices')
    .select('id, tank_id, name, kind, platform, app_version, last_seen_at, last_reading_at, last_error, polls_apex')
    .eq('tank_id', tankId).eq('is_active', true).order('last_seen_at', { ascending: false, nullsFirst: false }).limit(1);
  const h = (data ?? [])[0] as any;
  if (!h) return null;
  return {
    id: String(h.id), tankId: String(h.tank_id), name: String(h.name || 'Tablet hub'), kind: h.kind ?? null, platform: h.platform ?? null,
    appVersion: h.app_version ?? null, lastSeen: h.last_seen_at ?? null, lastReading: h.last_reading_at ?? null, lastError: h.last_error ?? null, pollsApex: !!h.polls_apex,
  };
}

export async function loadControllers(supabase: SupabaseClient, tankId: string): Promise<Ctrl[]> {
  const { data } = await supabase.from('controller_integrations')
    .select('id, controller_type, hostname, last_sync_at, last_sync_status, last_error, probe_map, probes_seen, feed_mode_enabled, hydros_permission')
    .eq('tank_id', tankId).eq('is_active', true);
  return ((data ?? []) as any[]).map((c) => ({
    id: String(c.id), type: String(c.controller_type), hostname: c.hostname ?? null, lastSync: c.last_sync_at ?? null,
    status: c.last_sync_status ?? null, error: c.last_error ?? null,
    probeMap: c.probe_map && typeof c.probe_map === 'object' ? c.probe_map : {},
    probesSeen: Array.isArray(c.probes_seen) ? c.probes_seen.filter((p: any) => p && p.n).map((p: any) => ({ n: String(p.n), t: p.t ? String(p.t) : null })) : [],
    feedMode: !!c.feed_mode_enabled, permission: c.hydros_permission ?? null,
  }));
}

export const OUTLET_COLS = 'id, display_name, brand, equipment_kind, model, local_ip, channel_index, last_output_on, last_watts, last_voltage, last_current, last_temperature_c, last_state_at, last_seen_on_network, last_seen_at, last_error, flow_rate_ml_per_sec, feed_paused_until';

export async function loadEverything(supabase: SupabaseClient, tankId: string) {
  const [ctrls, hub, outRes, jbRes, rsdRes, rspRes, senRes, phRes, tempRes, tankRes] = await Promise.all([
    loadControllers(supabase, tankId),
    loadHub(supabase, tankId),
    supabase.from('smart_outlets').select(OUTLET_COLS).eq('tank_id', tankId).eq('is_active', true).order('display_name'),
    supabase.from('jebao_pumps').select('id, label, location, state, state_at, faults, last_error, cloud_online').eq('tank_id', tankId).eq('is_active', true).order('created_at'),
    supabase.from('redsea_devices').select('id, kind, hw_model, device_name, label, location, local_ip, state, state_at, last_error').eq('tank_id', tankId).eq('is_active', true).order('created_at'),
    supabase.from('redsea_pumps').select('id, label, location, device_name, pump_model, intensity, state, temperature_c, missing_pump, missing_sensor, last_read_at, last_error').eq('tank_id', tankId).eq('is_active', true).order('created_at'),
    supabase.from('tank_sensors').select('id, kind, name, location, role, last_temp_f, last_read_at, last_error, alert_low_f, alert_high_f, alert_active, push_enabled, last_push_at').eq('tank_id', tankId).eq('is_active', true).order('created_at'),
    supabase.from('parameter_logs').select('ph, logged_at, source').eq('tank_id', tankId).not('ph', 'is', null).order('logged_at', { ascending: false }).limit(60),
    supabase.from('parameter_logs').select('temp, logged_at, source').eq('tank_id', tankId).not('temp', 'is', null).order('logged_at', { ascending: false }).limit(60),
    supabase.from('tanks').select('tank_type, default_params').eq('id', tankId).maybeSingle(),
  ]);
  const t = tankRes.data as any;
  return {
    ctrls, hub,
    outlets: (outRes.data ?? []) as any[],
    jebao: (jbRes.data ?? []) as any[],
    redseaDevices: (rsdRes.data ?? []) as any[],
    redseaPumps: (rspRes.data ?? []) as any[],
    sensors: (senRes.data ?? []) as any[],
    ph: ((phRes.data ?? []) as any[]).map((r) => ({ v: Number(r.ph), at: String(r.logged_at), source: r.source ?? null })),
    temp: ((tempRes.data ?? []) as any[]).map((r) => ({ v: Number(r.temp), at: String(r.logged_at), source: r.source ?? null })),
    targets: resolveTargets(t?.tank_type, t?.default_params),
  };
}

/** Plain-language name for where a reading came from (parameter_logs.source). */
export function sourceLabel(s: string | null | undefined): string {
  const v = String(s ?? '').toLowerCase();
  if (v.startsWith('apex')) return 'Apex';
  if (v.startsWith('hydros')) return 'HYDROS';
  if (v.startsWith('ghl')) return 'ProfiLux';
  if (v.includes('sensor') || v.includes('probe') || v.includes('shelly')) return 'temperature sensor';
  if (v.includes('hub')) return 'tablet hub';
  if (v === 'manual' || v === '' || v === 'app') return 'manual entry';
  if (v === 'web') return 'the web portal';
  if (v === 'chat' || v === 'voice') return 'Goby';
  return v.replace(/_/g, ' ');
}
