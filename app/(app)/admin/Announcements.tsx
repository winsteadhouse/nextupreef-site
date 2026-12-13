'use client';
/* ───────────── Announcement ─────────────
   The banner pinned to the top of the app's Home screen. It is one row in
   public.announcements, read by every app build since 74, so it reaches people on old
   versions with no release.

   How the app picks what to show: the newest row (by updated_at) that is switched on and
   that the read policy lets this user see — inside its start/end dates, right audience, or
   preview_for = them. A row in preview is seen ONLY by the preview account.
   A banner that is not sticky goes away after 3 app opens or when closed; that is counted
   per row, so a new message needs a new row (Duplicate), not an edit of an old one.
   Builds 104 and older draw every row as the plain banner from message / button text. */
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

const ADMIN_ID = '311089a8-5d8f-4e8d-a3d6-97d35bd89e60';

type Promo = { eyebrow?: string; headline?: string; subtext?: string; badge_top?: string; badge_bottom?: string; cta?: string };
type Row = {
  id?: string; message: string; cta_label: string | null; cta_action: string | null; audience: string;
  active: boolean; starts_at: string | null; ends_at: string | null; preview_for: string | null;
  sticky: boolean; style: string; promo: Promo | null; updated_at?: string; seen?: number; closed?: number;
};
type Status = 'off' | 'preview' | 'live';

const ACTIONS: [string, string][] = [
  ['', 'No button'],
  ['/(tabs)/settings?scrollTo=pro', 'Go Pro (Settings)'],
  ['/(tabs)/log', 'Log a test'],
  ['/(tabs)/tank', 'My Reef'],
  ['/customize-home', 'Customize Home'],
  ['toggle_dark', 'Turn on dark mode'],
  ['custom', 'Web link or other screen…'],
];
const AUDIENCES: [string, string][] = [['all', 'Everyone'], ['free', 'Free and trial users only'], ['light', 'Light mode users only']];

const blank = (): Row => ({ message: '', cta_label: '', cta_action: '', audience: 'all', active: false, starts_at: null, ends_at: null, preview_for: null, sticky: false, style: 'default', promo: null });
const statusOf = (r: Row): Status => (!r.active ? 'off' : r.preview_for ? 'preview' : 'live');
const toLocal = (iso: string | null) => { if (!iso) return ''; const d = new Date(iso); const p = (n: number) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; };
const fromLocal = (v: string) => (v ? new Date(v).toISOString() : null);
const when = (iso: string | null) => (iso ? new Date(iso).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '');
function inWindow(r: Row, n: number) { return (!r.starts_at || n >= +new Date(r.starts_at)) && (!r.ends_at || n < +new Date(r.ends_at)); }
function stateLabel(r: Row, now: number): [string, string] {
  if (!r.active) return ['Off', 'var(--dim)'];
  if (r.preview_for) return ['Preview · only you', 'var(--amber)'];
  if (r.ends_at && now >= +new Date(r.ends_at)) return ['Ended', 'var(--dim)'];
  if (r.starts_at && now < +new Date(r.starts_at)) return ['Scheduled · ' + when(r.starts_at), 'var(--cyan)'];
  return ['Live', '#34D399'];
}

export default function Announcements() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [edit, setEdit] = useState<Row | null>(null);
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [now, setNow] = useState(0);

  async function load() {
    setNow(Date.now());
    const { data, error } = await createClient().rpc('admin_announcements');
    if (error) setErr(error.message); else setRows((data ?? []) as Row[]);
  }
  useEffect(() => {
    let live = true;
    createClient().rpc('admin_announcements').then(({ data, error }) => {
      if (!live) return;
      setNow(Date.now());
      if (error) setErr(error.message); else setRows((data ?? []) as Row[]);
    });
    return () => { live = false; };
  }, []);

  async function save(r: Row, status: Status) {
    if (!r.message.trim()) { setNote('Write the message first. Older app versions show only this line.'); return; }
    setSaving(true); setNote(null);
    const payload = { ...r, active: status !== 'off', preview_for: status === 'preview' ? ADMIN_ID : null, promo: r.style === 'promo' ? r.promo ?? {} : null };
    delete (payload as Partial<Row>).seen; delete (payload as Partial<Row>).closed; delete (payload as Partial<Row>).updated_at;
    const { error } = await createClient().rpc('admin_save_announcement', { p: payload });
    setSaving(false);
    if (error) { setNote('Not saved: ' + error.message); return; }
    setNote(status === 'live' ? 'Saved. It is on Home for everyone it targets.' : status === 'preview' ? 'Saved. Only your account sees it. Reopen the app to check it.' : 'Saved and switched off.');
    setEdit(null); load();
  }

  const showing = (rows ?? []).find((r) => r.active && !r.preview_for && inWindow(r, now));
  const later = (rows ?? []).filter((r) => r.active && r !== showing && !(r.ends_at && now >= +new Date(r.ends_at)));

  return (
    <div className='ann'>
      <style>{CSS}</style>
      <section className='dpanel'>
        <div className='dpanel-head'><h3>On Home right now<small>The newest live announcement wins. Free/light-mode targeting still applies.</small></h3>
          <button className='ghost-btn' onClick={() => { setEdit(blank()); setNote(null); }}>+ New announcement</button></div>
        {err ? <p className='mid small'>Couldn&apos;t load: {err}</p> : !rows ? <p className='mid small'>Loading…</p> : showing ? (
          <div className='ann-now'><BannerPreview r={showing} /><div className='mid small'>{AUDIENCES.find((a) => a[0] === showing.audience)?.[1]} · seen by {showing.seen ?? 0}, closed by {showing.closed ?? 0}{showing.ends_at ? ' · ends ' + when(showing.ends_at) : ''}</div></div>
        ) : <p className='mid small'>Nothing. Home shows no banner.</p>}
        {later.length ? <p className='mid small' style={{ marginTop: 8 }}>Also switched on: {later.map((r) => `"${r.message.slice(0, 40)}" (${stateLabel(r, now)[0]})`).join(', ')}</p> : null}
        {note && !edit ? <p className='ann-note'>{note}</p> : null}
      </section>

      {edit ? <Editor key={edit.id ?? 'new'} row={edit} saving={saving} note={note} onCancel={() => { setEdit(null); setNote(null); }} onSave={save} /> : null}

      <section className='dpanel'>
        <div className='dpanel-head'><h3>All announcements<small>Seen = people the app showed it to</small></h3></div>
        <div className='ann-list'>
          {(rows ?? []).map((r) => { const [s, c] = stateLabel(r, now); return (
            <div key={r.id} className='ann-row'>
              <div className='ann-row-main'>
                <b>{r.style === 'promo' && r.promo?.headline ? r.promo.headline : r.message}</b>
                <span className='mid small'>{r.style === 'promo' ? 'Sale style · ' : ''}{AUDIENCES.find((a) => a[0] === r.audience)?.[1] ?? r.audience}{r.sticky ? ' · can’t be closed' : ''}{r.starts_at || r.ends_at ? ` · ${when(r.starts_at) || 'now'} → ${when(r.ends_at) || 'no end'}` : ''}</span>
              </div>
              <span className='ann-state' style={{ color: c }}>{s}</span>
              <span className='mid small ann-num'>{r.seen ?? 0} seen · {r.closed ?? 0} closed</span>
              <div className='ann-actions'>
                <button className='ghost-btn' onClick={() => { setEdit({ ...r }); setNote(null); }}>Edit</button>
                <button className='ghost-btn' onClick={() => { setEdit({ ...r, id: undefined, active: false, preview_for: null, starts_at: null, ends_at: null, seen: 0, closed: 0 }); setNote(null); }}>Duplicate</button>
                {r.active ? <button className='ghost-btn' onClick={() => save(r, 'off')}>Turn off</button> : null}
              </div>
            </div>); })}
          {rows && !rows.length ? <p className='mid small'>None yet.</p> : null}
        </div>
      </section>
    </div>
  );
}

function Editor({ row, saving, note, onCancel, onSave }: { row: Row; saving: boolean; note: string | null; onCancel: () => void; onSave: (r: Row, s: Status) => void }) {
  const [r, setR] = useState<Row>(row);
  const known = ACTIONS.some((a) => a[0] === (r.cta_action ?? '') && a[0] !== 'custom');
  const [custom, setCustom] = useState(!known);
  const [status, setStatus] = useState<Status>(statusOf(row));
  const set = (p: Partial<Row>) => setR((x) => ({ ...x, ...p }));
  const setPromo = (p: Partial<Promo>) => setR((x) => ({ ...x, promo: { ...(x.promo ?? {}), ...p } }));
  const editingSeen = !!row.id && (row.seen ?? 0) > 0;

  return (
    <section className='dpanel'>
      <div className='dpanel-head'><h3>{row.id ? 'Edit announcement' : 'New announcement'}</h3><button className='ghost-btn' onClick={onCancel}>Cancel</button></div>
      <div className='ann-grid'>
        <div className='ann-form'>
          <label>Message<small>Every app version shows this line</small>
            <textarea rows={2} maxLength={160} value={r.message} onChange={(e) => set({ message: e.target.value })} placeholder='e.g. New: customize your Home screen' /></label>
          <div className='ann-two'>
            <label>Button text<small>Leave empty for no button</small>
              <input value={r.cta_label ?? ''} maxLength={24} onChange={(e) => set({ cta_label: e.target.value })} placeholder='e.g. Try it' /></label>
            <label>Button goes to
              <select value={custom ? 'custom' : r.cta_action ?? ''} onChange={(e) => { const v = e.target.value; if (v === 'custom') { setCustom(true); } else { setCustom(false); set({ cta_action: v }); } }}>
                {ACTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select></label>
          </div>
          {custom ? <label>Link or app screen<small>https://… opens the browser or a store; /(tabs)/… opens an app screen</small>
            <input value={r.cta_action ?? ''} onChange={(e) => set({ cta_action: e.target.value })} placeholder='https://nextupreef.com/…' /></label> : null}
          <div className='ann-two'>
            <label>Who sees it
              <select value={r.audience} onChange={(e) => set({ audience: e.target.value })}>{AUDIENCES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
              {r.audience === 'light' ? <small style={{ color: 'var(--amber)' }}>Hidden for anyone in dark mode, including you in preview if your app is dark.</small> : null}</label>
            <label>Look
              <select value={r.style} onChange={(e) => set({ style: e.target.value })}><option value='default'>Plain banner</option><option value='promo'>Sale (big card, build 105+)</option></select></label>
          </div>
          {r.style === 'promo' ? (
            <div className='ann-promo'>
              <div className='ann-two'>
                <label>Small top line<input value={r.promo?.eyebrow ?? ''} onChange={(e) => setPromo({ eyebrow: e.target.value })} placeholder='LIMITED TIME' /></label>
                <label>Button on the card<input value={r.promo?.cta ?? ''} onChange={(e) => setPromo({ cta: e.target.value })} placeholder='Get the deal' /></label>
              </div>
              <label>Headline<input value={r.promo?.headline ?? ''} onChange={(e) => setPromo({ headline: e.target.value })} placeholder='50% off your first year of Pro' /></label>
              <label>Sub text<input value={r.promo?.subtext ?? ''} onChange={(e) => setPromo({ subtext: e.target.value })} placeholder='Applied at checkout.' /></label>
              <div className='ann-two'>
                <label>Badge big<input value={r.promo?.badge_top ?? ''} onChange={(e) => setPromo({ badge_top: e.target.value })} placeholder='50%' /></label>
                <label>Badge small<input value={r.promo?.badge_bottom ?? ''} onChange={(e) => setPromo({ badge_bottom: e.target.value })} placeholder='OFF' /></label>
              </div>
            </div>
          ) : null}
          <div className='ann-two'>
            <label>Starts<small>Empty = as soon as it&apos;s live</small><input type='datetime-local' value={toLocal(r.starts_at)} onChange={(e) => set({ starts_at: fromLocal(e.target.value) })} /></label>
            <label>Ends<small>Empty = until you turn it off</small><input type='datetime-local' value={toLocal(r.ends_at)} onChange={(e) => set({ ends_at: fromLocal(e.target.value) })} /></label>
          </div>
          <label className='ann-check'><input type='checkbox' checked={r.sticky} onChange={(e) => set({ sticky: e.target.checked })} /> Can&apos;t be closed (stays until it ends or you turn it off)</label>
          <div className='ann-status'>
            <span className='mid small'>Status</span>
            <div className='seg'>
              {(['off', 'preview', 'live'] as const).map((s) => <button key={s} className={status === s ? 'on' : ''} onClick={() => setStatus(s)}>{s === 'off' ? 'Off' : s === 'preview' ? 'Preview (only me)' : 'Live'}</button>)}
            </div>
          </div>
          {editingSeen ? <p className='mid small'>{row.seen} people already saw this one; anyone who closed it or opened the app 3 times won&apos;t see it again. For a new message, use Duplicate instead.</p> : null}
          <div className='ann-save'>
            <button className='ann-primary' disabled={saving} onClick={() => onSave(r, status)}>{saving ? 'Saving…' : status === 'live' ? 'Save and go live' : status === 'preview' ? 'Save and preview on my account' : 'Save (off)'}</button>
            {note ? <span className='ann-note'>{note}</span> : null}
          </div>
        </div>
        <div className='ann-side'>
          <span className='mid small'>How it looks in the app</span>
          <div className='ann-phone'><BannerPreview r={r} /></div>
          {r.style === 'promo' ? <><span className='mid small'>App build 104 and older</span><div className='ann-phone'><BannerPreview r={{ ...r, style: 'default' }} /></div></> : null}
        </div>
      </div>
    </section>
  );
}

/* Drawn to match the app: plain = the soft-blue strip in index.tsx, promo = PromoBanner.tsx. */
function BannerPreview({ r }: { r: Row }) {
  if (r.style === 'promo') {
    const p = r.promo ?? {};
    return (
      <div className='bp-promo'>
        <div className='bp-promo-top'><span>{p.eyebrow || 'LIMITED TIME'}</span>{r.sticky ? null : <i>✕</i>}</div>
        <div className='bp-promo-body'>
          {p.badge_top ? <div className='bp-badge'><b>{p.badge_top}</b>{p.badge_bottom ? <small>{p.badge_bottom}</small> : null}</div> : null}
          <div><div className='bp-head'>{p.headline || r.message || 'Headline'}</div>{p.subtext ? <div className='bp-sub'>{p.subtext}</div> : null}</div>
        </div>
        <div className='bp-cta'>{p.cta || r.cta_label || 'Button'}</div>
      </div>
    );
  }
  return (
    <div className='bp-plain'>
      <span className='bp-spark'>✦</span>
      <span className='bp-msg'>{r.message || 'Your message'}</span>
      {r.cta_label ? <span className='bp-btn'>{r.cta_label}</span> : null}
      {r.sticky ? null : <span className='bp-x'>✕</span>}
    </div>
  );
}

const CSS = `
.ann{display:flex;flex-direction:column;gap:16px}
.ann-now{display:flex;flex-direction:column;gap:8px;max-width:420px}
.ann-note{font-size:12.5px;color:var(--cyan);margin-top:8px}
.ann-list{display:flex;flex-direction:column}
.ann-row{display:grid;grid-template-columns:minmax(0,1fr) 150px 130px auto;gap:12px;align-items:center;padding:11px 0;border-top:1px solid var(--hair)}
.ann-row:first-child{border-top:0}
.ann-row-main{display:flex;flex-direction:column;gap:3px;min-width:0}
.ann-row-main b{font-size:13.5px;font-weight:600;color:var(--hi);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ann-state{font-size:12.5px;font-weight:600}
.ann-num{font-variant-numeric:tabular-nums}
.ann-actions{display:flex;gap:6px}
.ann-grid{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:24px}
@media(max-width:1000px){.ann-grid{grid-template-columns:1fr}.ann-row{grid-template-columns:1fr;gap:6px}}
.ann-form{display:flex;flex-direction:column;gap:12px}
.ann-form label{display:flex;flex-direction:column;gap:5px;font-size:12.5px;font-weight:600;color:var(--mid)}
.ann-form label small{font-weight:500;color:var(--dim);font-size:11.5px}
.ann-form input:not([type=checkbox]),.ann-form select,.ann-form textarea{background:var(--panel-2);border:1px solid var(--hair);border-radius:9px;padding:9px 11px;color:var(--hi);font:inherit;font-size:13.5px;outline:none;resize:vertical;color-scheme:dark}
.ann-form input:focus,.ann-form select:focus,.ann-form textarea:focus{border-color:var(--cyan-dim)}
.ann-two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ann-promo{display:flex;flex-direction:column;gap:12px;padding:12px;border:1px dashed var(--hair-2);border-radius:10px}
.ann-form .ann-check{flex-direction:row;align-items:center;gap:8px;font-weight:500;color:var(--hi)}
.ann-status{display:flex;align-items:center;gap:12px}
.ann-save{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.ann-primary{background:var(--cyan);color:#04121A;border:0;border-radius:9px;padding:10px 16px;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer}
.ann-primary:disabled{opacity:.6;cursor:default}
.ann-side{display:flex;flex-direction:column;gap:8px}
.ann-phone{background:#0B1220;border:1px solid var(--hair);border-radius:16px;padding:14px}
.bp-plain{display:flex;align-items:center;gap:10px;background:#0E2338;border:1px solid rgba(14,165,233,.35);border-radius:14px;padding:11px 13px}
.bp-spark{color:#0EA5E9;font-size:15px}
.bp-msg{flex:1;font-size:13px;font-weight:600;color:#F1F5F9;line-height:18px}
.bp-btn{background:#0EA5E9;color:#fff;border-radius:10px;padding:7px 12px;font-size:12.5px;font-weight:700;white-space:nowrap}
.bp-x{color:#64748B;font-size:13px}
.bp-promo{background:linear-gradient(135deg,#0B1020,#1E1B4B 55%,#5B21B6);border:1px solid rgba(251,191,36,.45);border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:12px}
.bp-promo-top{display:flex;justify-content:space-between;font-size:11px;font-weight:900;letter-spacing:1.4px;color:#FBBF24}
.bp-promo-top i{font-style:normal;color:rgba(255,255,255,.6)}
.bp-promo-body{display:flex;gap:12px;align-items:center}
.bp-badge{width:68px;height:68px;flex:none;border-radius:16px;background:#FBBF24;color:#1F1300;display:flex;flex-direction:column;align-items:center;justify-content:center}
.bp-badge b{font-size:22px;font-weight:900;line-height:26px}
.bp-badge small{font-size:11px;font-weight:900;letter-spacing:1.2px}
.bp-head{font-size:18px;font-weight:900;color:#fff;line-height:23px}
.bp-sub{font-size:12.5px;font-weight:600;color:rgba(255,255,255,.8);line-height:17px;margin-top:3px}
.bp-cta{background:#FBBF24;color:#1F1300;border-radius:12px;padding:11px;text-align:center;font-size:15px;font-weight:900}
`;
