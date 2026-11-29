'use client';
// PAR map: the user's own PAR-meter readings on a FRONT view of the tank (x is left to
// right, y is the top of the tank down to the sand), each tagged front, middle or back.
// Same data and maths as the app (lib/par.ts). Readings are measured; the colour between
// them is an estimate and is labelled as one. PAR is never worked out from a fixture.
import { useEffect, useMemo, useRef, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { type ParPoint, type ParDepth, PAR_DEPTHS, PAR_ZONES, MIN_POINTS_FOR_MAP, depthOf, depthAverages, parColor, parGrid, parStats, estimateAt, coralFit, fitText, cleanPar } from '@/lib/par';

export type LightSnap = { name: string; quantity: number; distance_inches: number | null; channels: { label: string; color: string; peak_pct: number }[] };
export type ParMapRow = { id: string; measured_on: string; points: ParPoint[]; lights: LightSnap[] };
export type Coral = { id: string; name: string; low: number; high: number };
type Layer = 'all' | ParDepth;
type TankInfo = { id: string; name: string; lengthIn: number | null; heightIn: number | null };

/** The app scores coral fit on a 36-column grid; the portal uses the same so the numbers match. */
const COLS = 36;
/** The shading is drawn finer than it is scored, so it stays smooth on a large screen. */
const FINE_COLS = 288;
const TANK_BG: [number, number, number] = [6, 17, 31];
const SCALE_STOPS = [0, 75, 150, 250, 350, 500];

const rgbOf = (s: string) => s.slice(4, -1).split(',').map(Number) as [number, number, number];
const dateLabel = (d: string) => {
  const [y, m, day] = d.slice(0, 10).split('-').map(Number);
  return new Date(y, m - 1, day).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};
const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

export default function ParMapClient({ userId, tank, maps: initialMaps, currentLights, corals, photo }: {
  userId: string; tank: TankInfo; maps: ParMapRow[]; currentLights: LightSnap[]; corals: Coral[]; photo: { url: string; ratio: number | null } | null;
}) {
  const [maps, setMaps] = useState<ParMapRow[]>(initialMaps);
  const [mapId, setMapId] = useState<string | null>(initialMaps[0]?.id ?? null); // null = a new, unsaved map
  const [points, setPoints] = useState<ParPoint[]>(initialMaps[0]?.points ?? []);
  const [newLights, setNewLights] = useState<LightSnap[]>(currentLights);
  const [layer, setLayer] = useState<Layer>('all');
  const [sel, setSel] = useState<number | null>(null);                       // index into points
  const [draft, setDraft] = useState<{ x: number; y: number } | null>(null);  // clicked, not yet given a value
  const [value, setValue] = useState('');
  const [depth, setDepth] = useState<ParDepth>('front');
  const [coralId, setCoralId] = useState<string | null>(null);
  const [showPhoto, setShowPhoto] = useState(true);
  const [photoOk, setPhotoOk] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [pending, setPending] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Saves run one after another. `target` is the map being edited; switching maps swaps the
  // object, so a save still in flight keeps writing to the map it was made for.
  const queue = useRef<Promise<void>>(Promise.resolve());
  const target = useRef<{ id: string | null }>({ id: initialMaps[0]?.id ?? null });

  const active = maps.find((m) => m.id === mapId) ?? null;
  const shownLights = active ? active.lights : newLights;

  const L = tank.lengthIn ?? 48;
  const H = tank.heightIn ?? 20;
  const usePhoto = !!photo && photoOk && showPhoto;
  // Over a photo the box takes the photo's shape, so the picture is not cropped or stretched;
  // otherwise it is the tank's own front face. Limits keep odd shapes usable.
  const ratio = Math.min(3.2, Math.max(1.1, usePhoto && photo?.ratio ? photo.ratio : L / H));
  const rows = Math.max(6, Math.round(COLS / ratio));
  const fineRows = Math.max(24, Math.round(FINE_COLS / ratio));

  const visible = useMemo(() => points.map((p, i) => ({ p, i })).filter(({ p }) => layer === 'all' || depthOf(p) === layer), [points, layer]);
  const visiblePoints = useMemo(() => visible.map((v) => v.p), [visible]);
  const grid = useMemo(() => parGrid(visiblePoints, COLS, rows, L, H), [visiblePoints, rows, L, H]);
  const stats = parStats(visiblePoints);
  const byDepth = depthAverages(points);
  const coral = corals.find((c) => c.id === coralId) ?? null;
  const shaded = visiblePoints.length >= MIN_POINTS_FOR_MAP;
  const coralLow = coral?.low ?? null, coralHigh = coral?.high ?? null;

  useEffect(() => {
    const cv = canvasRef.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx || !shaded) return;
    const img = ctx.createImageData(FINE_COLS, fineRows);
    for (let r = 0; r < fineRows; r++) {
      for (let c = 0; c < FINE_COLS; c++) {
        const v = estimateAt(visiblePoints, (c + 0.5) / FINE_COLS, (r + 0.5) / fineRows, L, H) as number;
        let [red, green, blue] = rgbOf(parColor(v));
        // Outside the selected coral's range: the same colour, mostly faded into the tank.
        if (coralLow != null && coralHigh != null && (v < coralLow || v > coralHigh)) {
          red = Math.round(TANK_BG[0] + (red - TANK_BG[0]) * 0.14);
          green = Math.round(TANK_BG[1] + (green - TANK_BG[1]) * 0.14);
          blue = Math.round(TANK_BG[2] + (blue - TANK_BG[2]) * 0.14);
        }
        const k = (r * FINE_COLS + c) * 4;
        img.data[k] = red; img.data[k + 1] = green; img.data[k + 2] = blue; img.data[k + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [visiblePoints, fineRows, L, H, shaded, coralLow, coralHigh]);

  const closeEditor = () => { setDraft(null); setSel(null); setValue(''); };
  const openMap = (m: ParMapRow | null) => {
    target.current = { id: m?.id ?? null };
    setMapId(m?.id ?? null); setPoints(m?.points ?? []); closeEditor(); setCoralId(null); setLayer('all'); setErr(null);
  };

  /** Every change is saved straight away, in order, so a half-entered map is never lost. */
  const persist = (next: ParPoint[]) => {
    setPoints(next);
    const tgt = target.current;
    setPending((n) => n + 1);
    queue.current = queue.current.then(async () => {
      const supabase = createClient();
      try {
        if (tgt.id) {
          const id = tgt.id;
          const { error } = await supabase.from('par_maps').update({ points: next, updated_at: new Date().toISOString() }).eq('id', id);
          if (error) throw error;
          setMaps((ms) => ms.map((m) => (m.id === id ? { ...m, points: next } : m)));
        } else if (next.length) {
          const { data, error } = await supabase.from('par_maps')
            .insert({ tank_id: tank.id, user_id: userId, measured_on: todayStr(), points: next, lights: newLights })
            .select('id, measured_on').single();
          if (error) throw error;
          const row: ParMapRow = { id: String(data.id), measured_on: String(data.measured_on), points: next, lights: newLights };
          tgt.id = row.id;
          setMaps((ms) => [row, ...ms]);
          if (target.current === tgt) setMapId(row.id);
        }
        setErr(null);
      } catch (e) {
        setErr('Could not save: ' + ((e as { message?: string })?.message ?? 'check your connection and try again.'));
      } finally {
        setPending((n) => n - 1);
      }
    });
  };

  const onTank = (e: React.MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const x = Math.min(0.97, Math.max(0.03, (e.clientX - box.left) / box.width));
    const y = Math.min(0.95, Math.max(0.05, (e.clientY - box.top) / box.height));
    setSel(null); setDraft({ x, y }); setValue('');
    if (layer !== 'all') setDepth(layer);
  };
  const pick = (i: number) => { setDraft(null); setSel(i); setValue(String(points[i].par)); setDepth(depthOf(points[i])); };
  const commit = () => {
    const par = cleanPar(value);
    if (par == null) { setErr('Type the number your PAR meter shows at this spot (0 to 2500).'); return; }
    if (draft) persist([...points, { x: draft.x, y: draft.y, par, depth }]);
    else if (sel != null) persist(points.map((p, i) => (i === sel ? { ...p, par, depth } : p)));
    closeEditor();
  };
  const removeSel = () => { if (sel != null) persist(points.filter((_, i) => i !== sel)); closeEditor(); };

  const dropLight = async (i: number) => {
    const next = shownLights.filter((_, k) => k !== i);
    if (!active) { setNewLights(next); return; }
    const before = active.lights;
    setMaps((ms) => ms.map((m) => (m.id === active.id ? { ...m, lights: next } : m)));
    const { error } = await createClient().from('par_maps').update({ lights: next }).eq('id', active.id);
    if (error) { setErr('Could not save: ' + error.message); setMaps((ms) => ms.map((m) => (m.id === active.id ? { ...m, lights: before } : m))); }
  };
  const deleteMap = async () => {
    if (!mapId) { openMap(maps[0] ?? null); return; }
    if (!confirm('Delete this PAR map? Its readings will be removed. This cannot be undone.')) return;
    const { error } = await createClient().from('par_maps').delete().eq('id', mapId);
    if (error) { setErr('Could not delete: ' + error.message); return; }
    const rest = maps.filter((m) => m.id !== mapId);
    setMaps(rest); openMap(rest[0] ?? null);
  };

  const editing = draft != null || sel != null;
  const need = MIN_POINTS_FOR_MAP - visible.length;
  const layerName = layer === 'all' ? '' : PAR_DEPTHS.find((d) => d.id === layer)!.label.toLowerCase() + ' ';
  const scaleCss = 'linear-gradient(90deg,' + SCALE_STOPS.map((v) => `${parColor(v)} ${(v / 500) * 100}%`).join(',') + ')';

  return (
    <>
      <div className='parmap-head'>
        <div>
          <h1>PAR map</h1>
          <div className='parmap-sub'>{tank.name} · seen from the front{pending > 0 ? ' · saving…' : ''}</div>
        </div>
        <div className='parmap-actions'>
          {photo && photoOk ? <button className='ghost-btn' onClick={() => setShowPhoto((v) => !v)} aria-pressed={showPhoto}>{showPhoto ? 'Photo on' : 'Photo off'}</button> : null}
          {mapId ? <button className='ghost-btn danger' onClick={deleteMap}>Delete this map</button> : null}
        </div>
      </div>

      {err ? <div className='parmap-err' role='alert'>{err}</div> : null}

      <div className='parmap-chips'>
        {maps.map((m) => (
          <button key={m.id} className={'pm-chip' + (m.id === mapId ? ' on' : '')} onClick={() => openMap(m)}>{dateLabel(m.measured_on)}</button>
        ))}
        <button className={'pm-chip dashed' + (mapId ? '' : ' on')} onClick={() => openMap(null)}>+ New map</button>
      </div>

      <div className='parmap-grid'>
        <div className='parmap-main'>
          <div>
            <div className='pm-label'>How far back</div>
            <div className='pm-layers'>
              {([['all', 'All'], ...PAR_DEPTHS.map((d) => [d.id, d.label])] as [Layer, string][]).map(([id, name]) => {
                const avg = id === 'all' ? null : byDepth[id];
                return (
                  <button key={id} className={'pm-chip layer' + (layer === id ? ' on' : '')} onClick={() => { setLayer(id); closeEditor(); }} aria-label={`Show ${name} readings`}>
                    <b>{name}</b>
                    <span style={avg != null ? { color: parColor(avg) } : undefined}>
                      {id === 'all' ? `${points.length} reading${points.length === 1 ? '' : 's'}` : avg != null ? `avg ${avg}` : 'none yet'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className='pm-label'>Top of the tank</div>
            <div className='pm-tank' style={{ aspectRatio: String(ratio) }} onClick={onTank} role='img' aria-label='Tank seen from the front. Click a spot to add a PAR reading.'>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {photo && photoOk ? <img src={photo.url} alt='' className='pm-photo' style={{ display: usePhoto ? 'block' : 'none' }} onError={() => setPhotoOk(false)} /> : null}
              {shaded ? <canvas ref={canvasRef} width={FINE_COLS} height={fineRows} className='pm-shade' style={{ opacity: usePhoto ? 0.6 : 1 }} /> : null}
              {!shaded && !usePhoto && !points.length ? (
                <div className='pm-hint'>Click where you held the PAR meter, then type the reading</div>
              ) : null}
              {visible.map(({ p, i }) => (
                <button key={i} className={'pm-pin' + (sel === i ? ' sel' : '')} onClick={(e) => { e.stopPropagation(); pick(i); }}
                  style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%`, borderColor: sel === i ? '#fff' : parColor(p.par) }}
                  aria-label={`Reading ${p.par}, ${depthOf(p)}. Edit`}>
                  {p.par}{layer === 'all' ? <i>{depthOf(p)[0].toUpperCase()}</i> : null}
                </button>
              ))}
              {draft ? <span className='pm-draft' style={{ left: `${draft.x * 100}%`, top: `${draft.y * 100}%` }} /> : null}
            </div>
            <div className='pm-label center'>Sand</div>
            {visible.length > 0 && need > 0 ? (
              <div className='pm-note center'>{`Add ${need} more ${layerName}reading${need === 1 ? '' : 's'} to shade the map`}</div>
            ) : !points.length && usePhoto ? (
              <div className='pm-note center'>Click where you held the PAR meter, then type the reading</div>
            ) : null}
          </div>

          {editing ? (
            <div className='pm-editor'>
              <b>{draft ? 'PAR reading at this spot' : 'Change this reading'}</b>
              <div className='pm-editor-row'>
                <input key={draft ? `d${draft.x}-${draft.y}` : `s${sel}`} autoFocus inputMode='numeric' maxLength={4} placeholder='150' aria-label='PAR reading'
                  value={value} onChange={(e) => setValue(e.target.value.replace(/[^0-9]/g, ''))}
                  onKeyDown={(e) => { if (e.key === 'Enter') commit(); if (e.key === 'Escape') closeEditor(); }} />
                <button className='pm-save' onClick={commit}>Save</button>
                <button className='ghost-btn' onClick={closeEditor}>Cancel</button>
              </div>
              <div className='pm-note'>How far back was the meter?</div>
              <div className='pm-layers'>
                {PAR_DEPTHS.map((d) => (
                  <button key={d.id} className={'pm-chip layer' + (depth === d.id ? ' on' : '')} onClick={() => setDepth(d.id)}><b>{d.label}</b></button>
                ))}
              </div>
              {sel != null ? <button className='ghost-btn danger' style={{ alignSelf: 'flex-start' }} onClick={removeSel}>Remove this reading</button> : null}
            </div>
          ) : null}

          <div>
            <div className='pm-scale' style={{ background: scaleCss }} />
            <div className='pm-scale-ticks'>{['0', '125', '250', '375', '500+'].map((t) => <span key={t}>{t}</span>)}</div>
          </div>

          <p className='pm-note'>
            The numbers are your own meter readings. The colour between them is an estimate from the nearest readings, so add more spots where it matters. Pick Front, Middle or Back to see one depth on its own.
          </p>
        </div>

        <div className='parmap-side'>
          {stats ? (
            <div className='pm-stats'>
              {([['Lowest', stats.min], ['Average', stats.avg], ['Highest', stats.max]] as [string, number][]).map(([name, v]) => (
                <div key={name}><b style={{ color: parColor(v) }}>{v}</b><span>{name}</span></div>
              ))}
            </div>
          ) : null}

          {corals.length ? (
            <div>
              <div className='pm-label'>Where your corals fit</div>
              <div className='pm-card list'>
                {corals.map((c) => {
                  const f = coralFit(grid, c.low, c.high);
                  const on = c.id === coralId;
                  const tone = f.why === 'no_map' ? 'var(--dim)' : f.verdict === 'good' ? 'var(--good)' : f.verdict === 'some' ? 'var(--amber)' : 'var(--bad)';
                  return (
                    <button key={c.id} className={'pm-coral' + (on ? ' on' : '')} onClick={() => setCoralId(on ? null : c.id)} aria-pressed={on}
                      aria-label={`${c.name}. ${fitText(f)}. ${on ? 'Showing on map' : 'Show on map'}`}>
                      <span className='pm-eye' />
                      <span className='pm-coral-text'><b>{c.name}</b><span style={{ color: tone }}>{fitText(f)}</span></span>
                      <span className='pm-range'>{c.low}–{c.high}</span>
                    </button>
                  );
                })}
              </div>
              <div className='pm-note'>Click a coral to light up the parts of the tank in its PAR range.</div>
            </div>
          ) : null}

          {shownLights.length ? (
            <div>
              <div className='pm-label'>{active ? 'Light settings when measured' : 'Your light settings now'}</div>
              <div className='pm-card list'>
                {shownLights.map((l, i) => (
                  <div key={i} className='pm-light'>
                    <div className='pm-light-body'>
                      <b>{l.quantity > 1 ? `${l.quantity}× ` : ''}{l.name}</b>
                      <div className='pm-spectrum'>
                        {(l.channels.length ? l.channels : [{ label: '', color: '#38BDF8', peak_pct: 60 }]).map((c, k) => (
                          <i key={k} style={{ flex: Math.max(1, c.peak_pct), background: c.color, opacity: 0.4 + 0.6 * Math.min(1, c.peak_pct / 100) }} />
                        ))}
                      </div>
                      <span>
                        {[l.channels.length ? l.channels.map((c) => `${c.label} ${c.peak_pct}%`).join(' · ') : null, l.distance_inches != null ? `${Number(l.distance_inches)} in above the water` : null].filter(Boolean).join(' · ') || 'No settings saved for this light'}
                      </span>
                    </div>
                    <button className='pm-x' onClick={() => dropLight(i)} aria-label={`Remove ${l.name} from this map`} title='Remove from this map'>×</button>
                  </div>
                ))}
              </div>
              <div className='pm-note'>Saved with the map, so you know what the lights were set to. Remove any that weren&apos;t lighting the display.</div>
            </div>
          ) : null}

          <div className='pm-card zones'>
            {PAR_ZONES.map((z) => (
              <div key={z.id}>
                <i style={{ background: parColor(z.id === 'very_high' ? 400 : (z.min + z.max) / 2) }} />
                <b>{z.label} · {z.max === Infinity ? `${z.min}+` : `${z.min}–${z.max}`}</b>
                <span>{z.who}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
