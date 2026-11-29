// Ported from the app (mobile/src/par/parMap.ts). Keep the two in step: the portal must
// colour and score a map exactly as the app does.
// PAR map maths. A map is a set of readings the user took with a PAR meter, each placed
// on a front view of the tank, tagged front, middle or back. Everything drawn between readings is an estimate
// from the nearest ones, and the screen says so. Nothing here ever invents a reading
// from a light fixture: wrong PAR numbers cost corals.

/**
 * One reading on the FRONT view of the tank: x runs left to right, y runs from the top of
 * the tank (0) down to the sand (1). `depth` says how far back the meter was, because the
 * same spot on the front view reads differently at the front glass and at the back wall.
 */
export type ParDepth = 'front' | 'mid' | 'back';
export type ParPoint = { x: number; y: number; par: number; depth?: ParDepth };

export const PAR_DEPTHS: { id: ParDepth; label: string }[] = [
  { id: 'front', label: 'Front' },
  { id: 'mid', label: 'Middle' },
  { id: 'back', label: 'Back' },
];
/** Readings saved before depth existed count as the middle of the tank. */
export const depthOf = (p: ParPoint): ParDepth => p.depth ?? 'mid';

/** Average reading at each depth, so 'the back gets less light' shows as a number. */
export function depthAverages(points: ParPoint[]): Record<ParDepth, number | null> {
  const out = { front: null, mid: null, back: null } as Record<ParDepth, number | null>;
  for (const d of PAR_DEPTHS) {
    const v = points.filter((p) => depthOf(p) === d.id).map((p) => p.par);
    out[d.id] = v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null;
  }
  return out;
}

/** Colour stops, low to high. Blue is dim, green is the mixed-reef middle, red is intense. */
const STOPS: [number, [number, number, number]][] = [
  [0, [30, 58, 138]],
  [75, [14, 165, 233]],
  [150, [16, 185, 129]],
  [250, [250, 204, 21]],
  [350, [249, 115, 22]],
  [500, [239, 68, 68]],
];

export function parColor(par: number): string {
  const p = Math.max(0, Math.min(STOPS[STOPS.length - 1][0], par));
  for (let i = 1; i < STOPS.length; i++) {
    const [hi, c1] = STOPS[i];
    const [lo, c0] = STOPS[i - 1];
    if (p <= hi) {
      const t = (p - lo) / (hi - lo);
      const ch = (k: number) => Math.round(c0[k] + (c1[k] - c0[k]) * t);
      return `rgb(${ch(0)},${ch(1)},${ch(2)})`;
    }
  }
  return 'rgb(239,68,68)';
}

export const PAR_ZONES: { id: string; label: string; min: number; max: number; who: string }[] = [
  { id: 'low', label: 'Low', min: 0, max: 75, who: 'Mushrooms, most soft corals' },
  { id: 'medium', label: 'Medium', min: 75, max: 150, who: 'Most LPS, zoanthids' },
  { id: 'high', label: 'High', min: 150, max: 300, who: 'Light-loving LPS, easier SPS' },
  { id: 'very_high', label: 'Very high', min: 300, max: Infinity, who: 'Acropora and other demanding SPS' },
];

export const zoneOf = (par: number) => PAR_ZONES.find((z) => par >= z.min && par < z.max) ?? PAR_ZONES[PAR_ZONES.length - 1];

/**
 * Estimated PAR at a spot, from the measured points around it (inverse-distance weighting).
 * `lengthIn` and `widthIn` (the tank's length and its height on the front view) put the two
 * axes on the same real scale, so 6 inches sideways counts the same as 6 inches up.
 */
export function estimateAt(points: ParPoint[], x: number, y: number, lengthIn = 48, widthIn = 18): number | null {
  if (!points.length) return null;
  let num = 0, den = 0;
  for (const p of points) {
    const dx = (p.x - x) * lengthIn, dy = (p.y - y) * widthIn;
    const d2 = dx * dx + dy * dy;
    if (d2 < 0.01) return p.par;
    const w = 1 / d2;
    num += w * p.par; den += w;
  }
  return num / den;
}

/** rows x cols of estimated PAR, each cell sampled at its centre. Empty with under 3 readings. */
export function parGrid(points: ParPoint[], cols: number, rows: number, lengthIn = 48, widthIn = 18): number[][] {
  if (points.length < MIN_POINTS_FOR_MAP) return [];
  const out: number[][] = [];
  for (let r = 0; r < rows; r++) {
    const row: number[] = [];
    for (let c = 0; c < cols; c++) row.push(estimateAt(points, (c + 0.5) / cols, (r + 0.5) / rows, lengthIn, widthIn) as number);
    out.push(row);
  }
  return out;
}

/** Fewer readings than this and shading between them would be a guess presented as a map. */
export const MIN_POINTS_FOR_MAP = 3;

export function parStats(points: ParPoint[]): { min: number; max: number; avg: number } | null {
  if (!points.length) return null;
  const v = points.map((p) => p.par);
  return { min: Math.min(...v), max: Math.max(...v), avg: Math.round(v.reduce((a, b) => a + b, 0) / v.length) };
}

export type CoralFit = { share: number; verdict: 'good' | 'some' | 'none'; why: 'fits' | 'too_dim' | 'too_bright' | 'no_map' };

/**
 * How much of the mapped tank suits a coral that wants low..high PAR. `share` is the
 * fraction of the map inside its range. When none of it fits, `why` says which way.
 */
export function coralFit(grid: number[][], low: number, high: number): CoralFit {
  const cells = grid.flat();
  if (!cells.length) return { share: 0, verdict: 'none', why: 'no_map' };
  const inRange = cells.filter((v) => v >= low && v <= high).length;
  const share = inRange / cells.length;
  if (share >= 0.15) return { share, verdict: 'good', why: 'fits' };
  if (share > 0) return { share, verdict: 'some', why: 'fits' };
  const brightest = Math.max(...cells);
  return { share: 0, verdict: 'none', why: brightest < low ? 'too_dim' : 'too_bright' };
}

export function fitText(f: CoralFit): string {
  if (f.why === 'no_map') return 'Add 3 readings to see where it fits';
  if (f.verdict === 'none') return f.why === 'too_dim' ? 'Nowhere bright enough on this map' : 'Nowhere dim enough on this map';
  const pct = Math.max(1, Math.round(f.share * 100));
  return f.verdict === 'good' ? `Fits about ${pct}% of the tank` : `Only a small area fits (about ${pct}%)`;
}

export const cleanPar = (text: string): number | null => {
  const n = Math.round(Number(text));
  return text.trim() !== '' && Number.isFinite(n) && n >= 0 && n <= 2500 ? n : null;
};
