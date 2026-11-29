'use client';
// Everything on the Control & Integrations pages that changes something. Each control:
//   - is Pro only (canControl), like the app
//   - asks before it acts, and says plainly what happened
//   - goes the only way the web can reach home: the tablet hub (hub_commands) or a HYDROS edge function
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { ago, type HubState } from '@/lib/devices';

export type HubLite = { id: string; tankId: string; name: string; state: HubState; lastSeen: string | null } | null;

const btn = (tone: 'on' | 'off' | 'auto' | 'plain' | 'danger', active = false): CSSProperties => {
  const c = tone === 'on' ? ['var(--good)', 'rgba(54,216,155,.14)', 'rgba(54,216,155,.4)']
    : tone === 'off' ? ['var(--hi)', 'rgba(125,165,210,.10)', 'var(--hair-2)']
    : tone === 'auto' ? ['var(--royal)', 'rgba(91,141,239,.14)', 'rgba(91,141,239,.4)']
    : tone === 'danger' ? ['#FF8E8E', 'transparent', 'rgba(255,93,93,.35)']
    : ['var(--mid)', 'transparent', 'var(--hair-2)'];
  return {
    font: 'inherit', fontSize: 12.5, fontWeight: 700, padding: '7px 13px', borderRadius: 8, cursor: 'pointer',
    color: c[0], background: active ? c[1] : 'transparent', border: '1px solid ' + (active ? c[2] : 'var(--hair-2)'),
  };
};
const note = (tone: 'good' | 'bad' | 'dim'): CSSProperties => ({ fontSize: 12, marginTop: 8, lineHeight: 1.45, color: tone === 'good' ? 'var(--good)' : tone === 'bad' ? '#FF8E8E' : 'var(--mid)' });

/** Why a hub command cannot be sent right now, or null when it can. */
export function hubBlocker(hub: HubLite, canControl: boolean): string | null {
  if (!canControl) return 'Controlling devices from the web is part of Pro.';
  if (!hub) return 'The web can only reach your home through a tablet hub. Set one up in the app (Devices, Tank Hub) to control this from anywhere.';
  if (hub.state !== 'online') return `${hub.name} was last seen ${ago(hub.lastSeen)}, so commands cannot reach your home right now. Open the hub screen on that tablet.`;
  return null;
}

const COMMAND_TTL_MS = 120_000;

/** Queue a command for the tablet hub and wait for it to finish (same contract as the app). */
export async function sendHubCommand(hub: NonNullable<HubLite>, type: string, payload: Record<string, unknown>, outletId?: string | null): Promise<{ ok: true } | { ok: false; error: string }> {
  const supabase = createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth?.user) return { ok: false, error: 'Please sign in again.' };
  const { data, error } = await supabase.from('hub_commands').insert({
    hub_id: hub.id, tank_id: hub.tankId, user_id: auth.user.id, outlet_id: outletId ?? null,
    type, payload, status: 'pending', expires_at: new Date(Date.now() + COMMAND_TTL_MS).toISOString(),
  }).select('id').single();
  if (error || !data) return { ok: false, error: error?.message || 'Could not queue the command.' };
  const id = (data as { id: string }).id;
  const started = Date.now();
  while (Date.now() - started < COMMAND_TTL_MS + 15_000) {
    await new Promise((r) => setTimeout(r, 1500));
    const { data: row } = await supabase.from('hub_commands').select('status, error').eq('id', id).maybeSingle();
    const st = (row as { status?: string; error?: string | null } | null)?.status;
    if (st === 'done') return { ok: true };
    if (st === 'failed' || st === 'expired') return { ok: false, error: (row as { error?: string | null }).error || (st === 'expired' ? 'Your tablet did not pick it up in time.' : 'Your tablet could not do it.') };
  }
  return { ok: false, error: 'No answer from your tablet.' };
}

type HubButton = { label: string; tone: 'on' | 'off' | 'auto' | 'plain'; active?: boolean; type: string; payload: Record<string, unknown>; outletId?: string | null; confirm: string; done: string };

/** A row of buttons that each send one hub command. */
export function HubButtons({ hub, canControl, buttons, blockedNote }: { hub: HubLite; canControl: boolean; buttons: HubButton[]; blockedNote?: string | null }) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ tone: 'good' | 'bad' | 'dim'; text: string } | null>(null);
  const blocker = blockedNote ?? hubBlocker(hub, canControl);
  const run = async (b: HubButton) => {
    if (blocker || !hub || busy) return;
    if (!confirm(b.confirm)) return;
    setBusy(b.label); setMsg({ tone: 'dim', text: `Sent to ${hub.name}. Waiting for it to confirm…` });
    const r = await sendHubCommand(hub, b.type, b.payload, b.outletId);
    setBusy(null);
    setMsg(r.ok ? { tone: 'good', text: b.done } : { tone: 'bad', text: r.error });
    if (r.ok) router.refresh();
  };
  return (
    <div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {buttons.map((b) => (
          <button key={b.label} type='button' style={{ ...btn(b.tone, b.active), opacity: blocker ? 0.45 : 1, cursor: blocker ? 'not-allowed' : 'pointer' }}
            disabled={!!blocker || !!busy} onClick={() => run(b)} title={blocker ?? undefined} aria-pressed={b.active}>
            {busy === b.label ? '…' : b.label}
          </button>
        ))}
      </div>
      {msg ? <div style={note(msg.tone)} role='status'>{msg.text}</div> : null}
    </div>
  );
}

/** One plain notice that explains why the controls on a page are greyed out. */
export function ControlNotice({ hub, canControl }: { hub: HubLite; canControl: boolean }) {
  const b = hubBlocker(hub, canControl);
  if (!b) return null;
  return <div style={{ fontSize: 12.5, color: 'var(--amber)', background: 'rgba(246,166,35,.07)', border: '1px solid rgba(246,166,35,.22)', borderRadius: 10, padding: '10px 12px', marginTop: 14, lineHeight: 1.5 }}>{b}</div>;
}

/** Ask the tablet to answer. Harmless: it only acknowledges. Proves the web-to-home path works end to end. */
export function HubPing({ hub, canControl }: { hub: HubLite; canControl: boolean }) {
  return (
    <HubButtons hub={hub} canControl={canControl} buttons={[{
      label: 'Test the connection', tone: 'plain', type: 'sync.now', payload: {},
      confirm: `Send a test message to ${hub?.name ?? 'your tablet'}? It changes nothing on your tank.`,
      done: `${hub?.name ?? 'Your tablet'} answered. Commands from the web are reaching your home.`,
    }]} />
  );
}

type RemoveAction = { kind: 'hydros'; tankId: string } | { kind: 'deactivate'; table: 'controller_integrations' | 'smart_outlets'; id: string } | { kind: 'delete'; table: 'jebao_pumps' | 'redsea_devices' | 'redsea_pumps'; id: string };

/** Disconnect / remove, done exactly the way the app does it for that device. */
export function RemoveButton({ label, question, action, after, canControl }: { label: string; question: string; action: RemoveAction; after?: string; canControl: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  if (!canControl) return null;
  const go = async () => {
    if (!confirm(question)) return;
    setBusy(true); setErr(null);
    const supabase = createClient();
    let error: { message: string } | null = null;
    if (action.kind === 'hydros') {
      ({ error } = await supabase.from('controller_integrations').update({
        is_active: false, hydros_device_key: null, hydros_poll_url: null, hydros_poll_token: null, hydros_session_expires_at: null, last_sync_status: null, last_error: null,
      }).eq('tank_id', action.tankId).eq('controller_type', 'hydros'));
    } else if (action.kind === 'deactivate') {
      ({ error } = await supabase.from(action.table).update({ is_active: false }).eq('id', action.id));
    } else {
      ({ error } = await supabase.from(action.table).delete().eq('id', action.id));
    }
    setBusy(false);
    if (error) { setErr(error.message); return; }
    if (after) router.push(after);
    router.refresh();
  };
  return (
    <span>
      <button type='button' style={btn('danger', true)} onClick={go} disabled={busy}>{busy ? 'Working…' : label}</button>
      {err ? <span style={{ ...note('bad'), marginLeft: 10 }}>{err}</span> : null}
    </span>
  );
}

/* ───────────────────────────── HYDROS ───────────────────────────── */

type MetaEntry = { key: string; name: string; type: string; min?: number; max?: number; label?: string; commands?: Record<string, { label?: string }> };
const CRITICAL = /return|\bret\b|heat|skim|circ|main pump|chiller/i;

async function hydrosCall(action: string, integrationId: string, extra: Record<string, unknown> = {}): Promise<{ ok: true; [k: string]: unknown } | { ok: false; error: string; code?: string }> {
  try {
    const { data, error } = await createClient().functions.invoke('hydros-control', { body: { integration_id: integrationId, action, ...extra } });
    if (error) return { ok: false, error: error.message };
    if (!data || data.ok !== true) return { ok: false, error: data?.error || 'Something went wrong.', code: data?.code };
    return data;
  } catch (e) {
    return { ok: false, error: (e as Error)?.message || 'Something went wrong.' };
  }
}
function receiptText(r: { receipt?: { applied?: boolean | null; deviceConnected?: boolean | null } }, what: string) {
  if (r.receipt?.applied === true) return what + ' — confirmed by your HYDROS.';
  if (r.receipt?.deviceConnected === false) return what + ' — your HYDROS looks offline. It will apply this when it reconnects.';
  return what + ' — sent. Your HYDROS has not confirmed yet; check again in a moment.';
}

/** Live HYDROS controls: refresh, operating mode, output overrides. All through edge functions, so it works from anywhere. */
export function HydrosControls({ integrationId, canControl, readOnlyKey }: { integrationId: string; canControl: boolean; readOnlyKey: boolean }) {
  const router = useRouter();
  const [meta, setMeta] = useState<MetaEntry[] | null>(null);
  const [canWrite, setCanWrite] = useState(!readOnlyKey);
  const [loadErr, setLoadErr] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ tone: 'good' | 'bad' | 'dim'; text: string } | null>(null);
  const started = useRef(false);

  const refresh = async (force = false) => {
    setBusy('refresh');
    const [, m] = await Promise.all([
      createClient().functions.invoke('sync-hydros', { body: { integration_id: integrationId } }).catch(() => null),
      hydrosCall('metadata', integrationId, { force }),
    ]);
    if (m.ok) { setMeta((m.entries as MetaEntry[]) ?? []); setCanWrite(m.canWrite !== false); setLoadErr(null); }
    else { setLoadErr(m.error); if (m.code === 'read_only') setCanWrite(false); }
    setBusy(null);
    router.refresh();
  };
  useEffect(() => {
    if (!canControl || started.current) return;
    started.current = true;
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canControl]);

  if (!canControl) return null;
  const act = async (id: string, question: string, call: () => ReturnType<typeof hydrosCall>, what: string) => {
    if (busy || !confirm(question)) return;
    setBusy(id); setMsg({ tone: 'dim', text: 'Sending to HYDROS…' });
    const r = await call();
    setBusy(null);
    setMsg(r.ok ? { tone: r.receipt && (r.receipt as { applied?: boolean }).applied === false ? 'bad' : 'good', text: receiptText(r as never, what) } : { tone: 'bad', text: r.error });
    if (r.ok) router.refresh();
  };

  const modeEntry = meta?.find((e) => e.type === 'mode');
  const modes = modeEntry?.commands ? Object.keys(modeEntry.commands) : [];
  const outputs = (meta ?? []).filter((e) => e.type === 'bool' || e.type === 'level');
  const locked = !canWrite;

  return (
    <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <button type='button' style={btn('plain')} onClick={() => refresh(true)} disabled={!!busy}>{busy === 'refresh' ? 'Refreshing…' : 'Refresh from HYDROS'}</button>
        {locked ? <span style={{ fontSize: 12, color: 'var(--amber)' }}>This key is read-only. Create a Read &amp; write key in the HYDROS app to change modes and outputs.</span> : null}
      </div>
      {loadErr ? <div style={note('bad')}>{loadErr}</div> : null}
      {msg ? <div style={note(msg.tone)} role='status'>{msg.text}</div> : null}
      {modes.length ? (
        <div>
          <div style={{ fontSize: 12, color: 'var(--mid)', marginBottom: 7 }}>Operating mode</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {modes.map((m) => (
              <button key={m} type='button' style={{ ...btn('auto'), opacity: locked ? 0.45 : 1 }} disabled={locked || !!busy}
                onClick={() => act('mode:' + m, `Switch your HYDROS to ${m} mode?`, () => hydrosCall('mode', integrationId, { mode: m }), `Mode set to ${m}`)}>
                {busy === 'mode:' + m ? '…' : m}
              </button>
            ))}
          </div>
        </div>
      ) : null}
      {outputs.length ? (
        <div style={{ background: 'var(--panel)', border: '1px solid var(--hair)', borderRadius: 'var(--r)', padding: '4px 15px' }}>
          {outputs.map((o, i) => {
            const name = o.label || o.name || o.key;
            const warn = CRITICAL.test(name) ? `\n\n${name} looks like something your tank depends on. Only override it if you mean to.` : '';
            const levels = o.type === 'level' ? [o.min ?? 0, Math.round(((o.min ?? 0) + (o.max ?? 100)) / 2), o.max ?? 100] : [];
            return (
              <div key={o.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '10px 0', borderTop: i ? '1px solid var(--hair)' : 'none', flexWrap: 'wrap' }}>
                <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--hi)' }}>{name}<span style={{ fontSize: 11.5, color: 'var(--dim)', fontWeight: 500, marginLeft: 8 }}>{o.type === 'level' ? `level ${o.min ?? 0}–${o.max ?? 100}` : 'on / off'}</span></span>
                <span style={{ display: 'flex', gap: 6, flexWrap: 'wrap', opacity: locked ? 0.45 : 1 }}>
                  {o.type === 'bool' ? (
                    <>
                      <button type='button' style={btn('on')} disabled={locked || !!busy} onClick={() => act(o.key + ':on', `Turn ${name} ON and hold it there until you set it back to Auto?${warn}`, () => hydrosCall('set', integrationId, { key: o.key, value: true }), `${name} on`)}>On</button>
                      <button type='button' style={btn('off')} disabled={locked || !!busy} onClick={() => act(o.key + ':off', `Turn ${name} OFF and hold it there until you set it back to Auto?${warn}`, () => hydrosCall('set', integrationId, { key: o.key, value: false }), `${name} off`)}>Off</button>
                    </>
                  ) : levels.map((lv) => (
                    <button key={lv} type='button' style={btn('off')} disabled={locked || !!busy} onClick={() => act(o.key + ':' + lv, `Hold ${name} at ${lv} until you set it back to Auto?${warn}`, () => hydrosCall('set', integrationId, { key: o.key, value: lv }), `${name} at ${lv}`)}>{lv}</button>
                  ))}
                  <button type='button' style={btn('auto')} disabled={locked || !!busy} onClick={() => act(o.key + ':auto', `Hand ${name} back to its HYDROS program (Auto)?`, () => hydrosCall('clear', integrationId, { key: o.key }), `${name} back on Auto`)}>Auto</button>
                </span>
              </div>
            );
          })}
        </div>
      ) : meta && !loadErr ? <div style={note('dim')}>Your HYDROS did not report any outputs that can be overridden.</div> : null}
    </div>
  );
}

/** Connect (or replace the key of) a HYDROS, the same way the app does. Works from the web because HYDROS is cloud. */
export function HydrosConnect({ tankId, canControl, existing }: { tankId: string; canControl: boolean; existing: boolean }) {
  const router = useRouter();
  const [key, setKey] = useState('');
  const [perm, setPerm] = useState<'write' | 'read'>('write');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ tone: 'good' | 'bad' | 'dim'; text: string } | null>(null);
  if (!canControl) return <div style={note('dim')}>Connecting a controller is part of Pro.</div>;
  const save = async () => {
    const k = key.trim();
    if (k.length < 8) { setMsg({ tone: 'bad', text: 'Paste the device key you copied from the HYDROS app.' }); return; }
    setBusy(true); setMsg({ tone: 'dim', text: 'Saving and checking the key with HYDROS…' });
    const supabase = createClient();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth?.user) { setBusy(false); setMsg({ tone: 'bad', text: 'Please sign in again.' }); return; }
    const { data: row, error } = await supabase.from('controller_integrations').upsert({
      user_id: auth.user.id, tank_id: tankId, controller_type: 'hydros', hydros_device_key: k, hydros_permission: perm, is_active: true, sync_on_open: true,
      hydros_poll_url: null, hydros_poll_token: null, hydros_session_expires_at: null, last_sync_status: null, last_error: null,
    }, { onConflict: 'tank_id,controller_type' }).select('id').single();
    if (error || !row) { setBusy(false); setMsg({ tone: 'bad', text: error?.message || 'Could not save.' }); return; }
    const v = await hydrosCall('verify', (row as { id: string }).id);
    if (v.ok) {
      await createClient().functions.invoke('sync-hydros', { body: { integration_id: (row as { id: string }).id } }).catch(() => null);
      const d = v.device as { name?: string; type?: string } | undefined;
      setMsg({ tone: 'good', text: [d?.name, d?.type].filter(Boolean).join(' · ') + (d?.name || d?.type ? '. ' : '') + 'Connected. Readings start showing within a few minutes.' });
      setKey('');
      router.refresh();
    } else if (v.code === 'auth') {
      setMsg({ tone: 'bad', text: v.error });
    } else {
      setMsg({ tone: 'dim', text: 'Key saved, but HYDROS could not be checked just now (' + v.error + '). NextUpReef keeps trying in the background.' });
      router.refresh();
    }
    setBusy(false);
  };
  const steps = ['Open the HYDROS app and go to your device Properties screen.', 'Tap Manage API Keys, then + to create a key.', 'In Provider ID enter nextupreef, add a label, and pick Read & write (or Read only for readings only).', 'Copy the key and paste it here.'];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 560 }}>
      <ol style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, color: 'var(--mid)', lineHeight: 1.7 }}>{steps.map((s) => <li key={s}>{s}</li>)}</ol>
      <input value={key} onChange={(e) => setKey(e.target.value)} placeholder='Device key' aria-label='HYDROS device key' autoComplete='off' spellCheck={false}
        style={{ background: 'var(--panel-2)', border: '1px solid var(--hair-2)', borderRadius: 9, padding: '10px 12px', color: 'var(--hi)', font: 'inherit', fontSize: 14 }} />
      <div style={{ display: 'flex', gap: 6 }}>
        {(['write', 'read'] as const).map((p) => <button key={p} type='button' style={btn('auto', perm === p)} onClick={() => setPerm(p)}>{p === 'write' ? 'Read & write' : 'Read only'}</button>)}
      </div>
      <div><button type='button' style={btn('on', true)} onClick={save} disabled={busy}>{busy ? 'Working…' : existing ? 'Replace key' : 'Connect HYDROS'}</button></div>
      {msg ? <div style={note(msg.tone)} role='status'>{msg.text}</div> : null}
    </div>
  );
}

export function Collapsible({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button type='button' style={btn('plain')} onClick={() => setOpen((v) => !v)} aria-expanded={open}>{open ? 'Hide ' : ''}{title}</button>
      {open ? <div style={{ marginTop: 10 }}>{children}</div> : null}
    </div>
  );
}
