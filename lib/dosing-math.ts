// Ported verbatim from the app (mobile/src/dosing/math.ts). Do not edit here alone:
// the app, the AI (reef-chat doseFacts.ts) and the portal must give the same numbers.
// src/dosing/math.ts
// Dosing arithmetic shared by the Dosing hub, calculator and AI context.
// Strength = '`amount` `unit` of product raises `volume_l` liters by `rise`'
// (rise in dKH for alkalinity, ppm for calcium/magnesium).

export type TestParam = 'alk' | 'ca' | 'mg';
export type Strength = { param: TestParam; rise: number; amount: number; unit: string; volume_l: number; source?: 'label' | 'chemistry' };

export const GAL_TO_L = 3.78541;
export const PARAM_UNIT: Record<TestParam, string> = { alk: 'dKH', ca: 'ppm', mg: 'ppm' };
export const PARAM_LABEL: Record<TestParam, string> = { alk: 'Alkalinity', ca: 'Calcium', mg: 'Magnesium' };
/** Safe maximum change per day when correcting a low reading. */
// The cautious end of what the makers publish (checked 2026-11-16):
//   alk  1 dKH    Red Sea and BRS allow 1.4; Fritz and Brightwell labels work out to ~1.1.
//   ca   20 ppm   Red Sea's figure. BRS allows 50. The old 25 had no source behind it.
//   mg   50 ppm   Holmes-Farley and BRS allow 100, Red Sea says 10, bottle labels 13-15.
// Keep equal to DAILY_MAX_RISE in supabase/functions/reef-chat/doseFacts.ts (a test checks).
export const DAILY_MAX_RISE: Record<TestParam, number> = { alk: 1, ca: 20, mg: 50 };
/** Drift per day we treat as 'stable' (test noise). */
export const STABLE_SLOPE: Record<TestParam, number> = { alk: 0.03, ca: 1.5, mg: 4 };

export const isValidStrength = (s: Strength | null | undefined): s is Strength =>
  !!s && s.rise > 0 && s.amount > 0 && s.volume_l > 0 && (s.param === 'alk' || s.param === 'ca' || s.param === 'mg');

/** Parameter change per unit of product per liter of water. */
export const effectPerUnitLiter = (s: Strength) => (s.rise * s.volume_l) / s.amount;
/** How much `dose` raises a tank of `tankL` liters. */
export const riseFor = (s: Strength, dose: number, tankL: number) => (effectPerUnitLiter(s) * dose) / tankL;
/** How much product raises a tank of `tankL` liters by `rise`. */
export const doseFor = (s: Strength, rise: number, tankL: number) => (rise * tankL) / effectPerUnitLiter(s);

export function roundDose(v: number, unit: string): number {
  if (!Number.isFinite(v)) return 0;
  const u = unit.toLowerCase();
  if (u === 'g') return v < 10 ? Math.round(v * 10) / 10 : Math.round(v);
  if (u === 'drops') return Math.max(1, Math.round(v));
  if (u === 'tsp' || u === 'tbsp' || u === 'scoops') return Math.round(v * 4) / 4;
  return v < 10 ? Math.round(v * 10) / 10 : v < 50 ? Math.round(v * 2) / 2 : Math.round(v);
}

/** The smallest step roundDose() can express near `v`. */
export function doseStep(v: number, unit: string): number {
  const u = String(unit).toLowerCase();
  if (u === 'g') return v < 10 ? 0.1 : 1;
  if (u === 'drops') return 1;
  if (u === 'tsp' || u === 'tbsp' || u === 'scoops') return 0.25;
  return v < 10 ? 0.1 : v < 50 ? 0.5 : 1;
}

/**
 * Rounds a new dose to something that can be measured out, without letting the rounding
 * break the 30% step limit or reach zero. A quarter-teaspoon step on a 1/8 tsp dose is
 * +100%, and a small dose rounded down to 0 reads as 'stop dosing'. When rounding
 * overshoots, take the largest measurable step inside the limit; when there is none, keep
 * the dose as it is.
 */
export function settleDose(old: number, raw: number, unit: string): number {
  const next = Math.max(0, roundDose(raw, unit));
  if (!(old > 0)) return next;
  if (next !== 0 && Math.abs(next - old) / old <= 0.3 + 1e-9) return next;
  const step = doseStep(old, unit);
  const n = Math.floor((old * 0.3 + 1e-9) / step);
  if (n < 1 || raw === old) return old;
  return Number((old + (raw > old ? 1 : -1) * n * step).toFixed(4));
}

export type Pt = { t: number; v: number };
export type Trend = { slope: number; se: number; n: number; spanDays: number; last: Pt; first: Pt };

/**
 * Tests taken within 12 hours of each other count as ONE reading (their average). Someone
 * who tests twice in five minutes has one data point, not two: left apart, the pair pins
 * the line so tightly that a single later test reads as a certain trend (8.6, 8.6, 8.2
 * came out as 'dropping, raise the dose' with three readings and no real evidence).
 * Keep in step with mergeClose() in supabase/functions/reef-chat/doseFacts.ts, which the
 * AI Advisor uses; __tests__/doseFacts.test.ts fails if the two disagree.
 */
export function mergeClose(points: Pt[], gapMs = 12 * 3600000): Pt[] {
  const pts = points.filter((p) => Number.isFinite(p.t) && Number.isFinite(p.v)).sort((a, b) => a.t - b.t);
  const out: Pt[] = [];
  let grp: Pt[] = [];
  const flush = () => {
    if (grp.length) out.push({ t: grp.reduce((a, p) => a + p.t, 0) / grp.length, v: grp.reduce((a, p) => a + p.v, 0) / grp.length });
    grp = [];
  };
  for (const p of pts) { if (grp.length && p.t - grp[0].t >= gapMs) flush(); grp.push(p); }
  flush();
  return out;
}

/** Linear trend (units per day) over the last `windowDays`. Needs 3+ separate tests spanning 4+ days. */
export function trendOf(points: Pt[], windowDays = 21, since = 0): Trend | null {
  const now = Date.now();
  const cut = Math.max(now - windowDays * 86400000, since);
  const pts = mergeClose(points.filter((p) => p.t >= cut && p.t <= now && Number.isFinite(p.v)));
  if (pts.length < 3) return null;
  const spanDays = (pts[pts.length - 1].t - pts[0].t) / 86400000;
  if (spanDays < 4) return null;
  const t0 = pts[0].t, xs = pts.map((p) => (p.t - t0) / 86400000), ys = pts.map((p) => p.v);
  const n = pts.length, mx = xs.reduce((a, b) => a + b, 0) / n, my = ys.reduce((a, b) => a + b, 0) / n;
  let num = 0, den = 0;
  for (let i = 0; i < n; i++) { num += (xs[i] - mx) * (ys[i] - my); den += (xs[i] - mx) ** 2; }
  if (!den) return null;
  const slope = num / den;
  // Standard error of the slope, so a couple of noisy tests don't read as a trend.
  const resid = ys.reduce((a, y, i) => a + (y - (my + slope * (xs[i] - mx))) ** 2, 0);
  const se = n > 2 ? Math.sqrt(resid / (n - 2) / den) : Infinity;
  return { slope, se, n, spanDays, last: pts[pts.length - 1], first: pts[0] };
}

/**
 * How far one test may sit from the fitted line and still be test-kit noise. Past this the
 * tests do not line up and no trend can honestly be read from them.
 * Keep equal to SCATTER_LIMIT in supabase/functions/reef-chat/doseFacts.ts (a test checks).
 */
export const SCATTER_LIMIT: Record<TestParam, number> = { alk: 0.5, ca: 25, mg: 60 };

export type Spread = { min: number; max: number; maxResid: number };

/** Lowest and highest test the trend was fitted on, and the furthest any one sits from the line. */
export function spreadOf(points: Pt[], windowDays = 21, since = 0): Spread | null {
  const now = Date.now();
  const cut = Math.max(now - windowDays * 86400000, since);
  const pts = mergeClose(points.filter((p) => p.t >= cut && p.t <= now && Number.isFinite(p.v)));
  if (pts.length < 3) return null;
  const t0 = pts[0].t, xs = pts.map((p) => (p.t - t0) / 86400000), ys = pts.map((p) => p.v);
  const n = pts.length, mx = xs.reduce((a, b) => a + b, 0) / n, my = ys.reduce((a, b) => a + b, 0) / n;
  let num = 0, den = 0;
  for (let i = 0; i < n; i++) { num += (xs[i] - mx) * (ys[i] - my); den += (xs[i] - mx) ** 2; }
  if (!den) return null;
  const slope = num / den;
  const maxResid = ys.reduce((a, y, i) => Math.max(a, Math.abs(y - (my + slope * (xs[i] - mx)))), 0);
  return { min: Math.min(...ys), max: Math.max(...ys), maxResid };
}

/**
 * True only when the tests really do sit on a flat line. A 'stable' dial-in also covers
 * 'too noisy to tell', which is the right reason to leave a dose alone but is not the tank
 * holding steady (alk 9.3, 11.6, 10.2 is not steady). The AI Advisor uses the same rule.
 */
export function isSteady(slope: number, spread: Spread | null, param: TestParam): boolean {
  return !!spread && Math.abs(slope) <= STABLE_SLOPE[param] && spread.maxResid <= SCATTER_LIMIT[param];
}

export type DialIn = {
  status: 'stable' | 'dropping' | 'rising';
  method: 'exact' | 'percent';
  newDose: number;
  changePct: number;
  /** Tank's daily use in param units, when strength is known. */
  consumptionPerDay: number | null;
  /** True when we capped the step at 30%; retest and run the calculator again. */
  capped: boolean;
};

/**
 * A dose amount as text. One fixed decimal turned 0.25 tsp into '0.3' (20% more than the
 * dose), 0.05 mL into '0.1' (double) and 0.04 mL into '0'. Small amounts keep the digits
 * that matter; large ones do not grow noise.
 */
export function fmtDose(v: number): string {
  if (!Number.isFinite(v)) return '0';
  const a = Math.abs(v);
  return String(Number(v.toFixed(a === 0 ? 0 : a < 1 ? 3 : a < 10 ? 2 : 1)));
}

/** Whole calendar days from `earlier` to `later` in the device's time zone. Rounds, so the
 *  23- and 25-hour days at a clock change still count as one day. */
export function calendarDaysBetween(earlier: number, later: number): number {
  const day = (t: number) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  return Math.round((day(later) - day(earlier)) / 86400000);
}

/**
 * True when logged doses show a product is really dosed most days (7 in 10 of the days
 * since its first dose, looking back at most 14, with at least 5 days of history). An
 * as-needed product used like that is a routine; anything less is a one-off top-up.
 * Same rule as the 'Actual rate' line in supabase/functions/reef-chat/doseFacts.ts.
 */
export function dosedMostDays(doseTimes: number[], now = Date.now()): boolean {
  const cut = now - 14 * 86400000;
  const recent = doseTimes.filter((t) => t >= cut && t <= now);
  if (!recent.length) return false;
  const first = Math.min(...doseTimes.filter((t) => t <= now));
  const windowDays = Math.min(14, Math.max(1, calendarDaysBetween(Math.max(first, cut), now) + 1));
  const days = new Set(recent.map((t) => calendarDaysBetween(t, now))).size;
  return windowDays >= 5 && days >= Math.ceil(windowDays * 0.7);
}

/** Text typed into a number field. '7,5' is 7.5 on a comma-decimal keyboard, not 7. */
export const parseNum = (s: string | number | null | undefined): number => parseFloat(String(s ?? '').trim().replace(',', '.'));

/**
 * The dose that holds the parameter steady. With a known strength this is exact
 * (dose - slope * tankL / effect); without one we fall back to the hobby rule of
 * adjusting ~10% and retesting.
 *
 * `dose` is the amount the user gives each time. For a daily product that is the amount
 * per day. For a product on an 'every N days' schedule pass `everyDays: N`: the dose is
 * then per N days, and so is `newDose`. Without that, a 70 mL weekly dose was treated as
 * 70 mL a day, the correction came out a seventh of what was needed, and the result was
 * labelled '/day'.
 */
export function dialIn(args: { dose: number; unit: string; slope: number; slopeSE?: number; param: TestParam; tankL: number; strength?: Strength | null; everyDays?: number }): DialIn {
  const { dose, unit, slope, param, tankL, strength } = args;
  const every = Math.max(1, Math.round(args.everyDays ?? 1));
  const perDay = dose / every;
  // 'Stable' = inside the noise band, or not distinguishable from zero (slope < 2 x its SE).
  const noisy = args.slopeSE != null && Number.isFinite(args.slopeSE) && Math.abs(slope) < 2 * args.slopeSE;
  const status: DialIn['status'] = Math.abs(slope) <= STABLE_SLOPE[param] || noisy ? 'stable' : slope < 0 ? 'dropping' : 'rising';
  const unitOk = !!strength && String(strength.unit).toLowerCase() === String(unit).toLowerCase();
  const exact = isValidStrength(strength) && strength.param === param && unitOk && tankL > 0;
  let rawPerDay = perDay;
  let capped = false;
  let consumption: number | null = null;
  if (exact) {
    const eff = effectPerUnitLiter(strength!);
    consumption = (eff * perDay) / tankL - slope;
    rawPerDay = status === 'stable' ? perDay : perDay - (slope * tankL) / eff;
    // Never change more than 30% in one step; retest and run it again.
    if (rawPerDay > perDay * 1.3 && perDay > 0) { rawPerDay = perDay * 1.3; capped = true; }
    if (rawPerDay < perDay * 0.7) { rawPerDay = perDay * 0.7; capped = true; }
  } else {
    const pct = status === 'stable' ? 0 : Math.abs(slope) > STABLE_SLOPE[param] * 4 ? 15 : 10;
    rawPerDay = perDay * (1 + (status === 'dropping' ? pct : status === 'rising' ? -pct : 0) / 100);
  }
  // Rounding must not undo the safety cap; see settleDose().
  const next = settleDose(dose, rawPerDay * every, unit);
  // The percentage shown is the real change between the two numbers on screen.
  const changePct = dose > 0 ? Math.round(((next - dose) / dose) * 100) : 0;
  return { status, method: exact ? 'exact' : 'percent', newDose: next, changePct, consumptionPerDay: consumption, capped: capped && next !== dose };
}

export type Correction = { totalRise: number; totalAmount: number; days: number; perDay: number };

/** One-time correction from `current` to `target`, split so no day exceeds the safe max. */
export function correctionPlan(args: { current: number; target: number; param: TestParam; tankL: number; strength: Strength; unit: string }): Correction | null {
  const { current, target, param, tankL, strength, unit } = args;
  const totalRise = target - current;
  if (!(totalRise > 0) || !isValidStrength(strength) || tankL <= 0) return null;
  // A strength per gram says nothing about a dose measured in teaspoons.
  if (String(strength.unit).toLowerCase() !== String(unit).toLowerCase()) return null;
  const days = Math.max(1, Math.ceil(totalRise / DAILY_MAX_RISE[param] - 1e-9));
  const totalAmount = doseFor(strength, totalRise, tankL);
  return { totalRise, totalAmount: roundDose(totalAmount, unit), days, perDay: roundDose(totalAmount / days, unit) };
}

/** Local hour (0-23) <-> UTC hour for reminder scheduling. */
export const localHourToUtc = (h: number) => { const d = new Date(); d.setHours(h, 0, 0, 0); return d.getUTCHours(); };
export const utcHourToLocal = (h: number) => { const d = new Date(); d.setUTCHours(h, 0, 0, 0); return d.getHours(); };
export const hourLabel = (h: number) => (h === 0 ? '12 AM' : h < 12 ? h + ' AM' : h === 12 ? '12 PM' : h - 12 + ' PM');
