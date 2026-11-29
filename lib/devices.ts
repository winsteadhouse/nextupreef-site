// Shared device/integration helpers for the portal's Control & Integrations pages.
// Pure functions only (no Supabase), so both server pages and client controls can use them.
//
// The portal is never on the user's home network. It can only:
//   - read what the app, the tablet hub or our edge functions last wrote to the database
//   - reach HYDROS through its edge functions (cloud)
//   - relay a command through the user's tablet hub (hub_commands), while the hub is online
// Everything here is written around that.

export const HUB_ONLINE_MS = 90_000;     // same as the app (src/hub/hubService.ts)
export const HUB_STALE_MS = 10 * 60_000;

export type Tone = 'good' | 'amber' | 'bad' | 'dim';
export type HubState = 'online' | 'unreachable' | 'offline' | 'none';

export type HubInfo = {
  id: string; tankId: string; name: string; kind: string | null; platform: string | null; appVersion: string | null;
  lastSeen: string | null; lastReading: string | null; lastError: string | null; pollsApex: boolean;
};

export function hubState(hub: HubInfo | null, now = Date.now()): HubState {
  if (!hub) return 'none';
  if (!hub.lastSeen) return 'offline';
  const age = now - new Date(hub.lastSeen).getTime();
  if (age < HUB_ONLINE_MS) return 'online';
  if (age < HUB_STALE_MS) return 'unreachable';
  return 'offline';
}

export function minsSince(iso: string | null | undefined, now = Date.now()): number | null {
  if (!iso) return null;
  const t = new Date(iso).getTime();
  return Number.isFinite(t) ? Math.max(0, (now - t) / 60000) : null;
}

export function ago(iso: string | null | undefined, now = Date.now()): string {
  const m = minsSince(iso, now);
  if (m == null) return 'never';
  if (m < 1) return 'just now';
  if (m < 60) return Math.floor(m) + 'm ago';
  const h = Math.floor(m / 60);
  if (h < 24) return h + 'h ago';
  const d = Math.floor(h / 24);
  return d + 'd ago';
}

export const syncOk = (s: string | null | undefined) => s === 'ok' || s === 'success';

/** Apex outlet roles as the app tags them (apex_outlet_config.role). */
export const APEX_ROLE_LABEL: Record<string, string> = {
  heater: 'Heater', return_pump: 'Return pump', powerhead: 'Powerhead', light: 'Light', ato: 'ATO', doser: 'Doser',
  skimmer: 'Skimmer', chiller: 'Chiller', reactor: 'Reactor', fan: 'Fan', uv: 'UV', other: 'Outlet',
};
/** Outlets that keep the tank alive. Switching one gets an extra warning. */
export const CRITICAL_ROLE = /heater|return|skimmer|chiller|circ|main pump/i;

export const JEBAO_MODES = ['Pulse', 'Sine', 'Constant', 'Random', 'Tide', 'Nutrient Delivery', 'Circulation', 'Feed', 'Custom'];
export const JEBAO_FAULTS: Record<string, string> = {
  Fault_Lockedrotor: 'Impeller jammed', Fault_no_liveload: 'Running dry', Fault_OverTemp: 'Overheating',
  Fault_Overcurrent: 'Motor overcurrent', Fault_Overvoltage: 'Motor overvoltage', Fault_Undervoltage: 'Motor undervoltage',
  Fault_UART: 'Lost link to motor board',
};
export const jebaoMode = (m: unknown) => (m == null ? '—' : JEBAO_MODES[Number(m)] ?? 'Mode ' + String(m));

export const REDSEA_KIND_LABEL: Record<string, string> = { led: 'ReefLED', ato: 'ReefATO+', mat: 'ReefMat', wave: 'ReefWave', dose: 'ReefDose', run: 'ReefRun' };

/** "When was this outlet last actually reached": by the app on the LAN, or by the plug calling our webhook. */
export function outletSeen(o: { last_seen_on_network?: string | null; last_seen_at?: string | null }): string | null {
  const a = o.last_seen_on_network ? new Date(o.last_seen_on_network).getTime() : 0;
  const b = o.last_seen_at ? new Date(o.last_seen_at).getTime() : 0;
  const t = Math.max(a, b);
  return t ? new Date(t).toISOString() : null;
}

/** A switch the web must never flip. Matches the app: heaters are left to the controller. */
export const isHeaterKind = (k: string | null | undefined) => String(k ?? '').toLowerCase() === 'heater';

/** ISO timestamp `days` ago. For server-side query windows. */
export const daysAgoIso = (days: number) => new Date(Date.now() - days * 86400000).toISOString();

/** Current time. A named helper so client components read the clock in one obvious place. */
export const nowMs = () => Date.now();
