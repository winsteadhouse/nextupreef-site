// Ported verbatim from the app (mobile/src/dosing/constants.ts). Keep in step with it.
// src/dosing/constants.ts
// Shared dosing vocabulary used by My Reef, the Dosing hub and the calculator.
import type { Strength } from '@/lib/dosing-math';

export type DosingPart = "alk" | "ca" | "mg" | "trace" | "all";

/* ---- Dosing types ---- */

export type DosingSystemType = "2part" | "kalkwasser" | "all_in_one" | "3part" | "4part" | "ca_reactor" | "other";
export type DosingDelivery = "doser" | "manual" | "ato" | "reactor" | "drip";

export type DosingProduct = {
  id: string;
  tank_id: string;
  dosing_system: DosingSystemType | null;
  parameters_covered: string[] | null;
  parameter: string;
  product_brand: string;
  product_name: string;
  delivery: DosingDelivery | null;
  equipment_name: string | null;
  daily_amount: number | null;
  dose_unit: string;
  doses_per_day: number | null;
  schedule: string | null;
  notes: string | null;
  is_active: boolean;
  method: string | null;
  outlet_id?: string | null;
  apex_did?: string | null;
  part?: DosingPart | null;
  strength?: Strength | null;
  reminder_hour_utc?: number | null;
  dose_changed_at?: string | null;
  redsea_integration_id?: string | null;
  redsea_head?: number | null;
};

export const DOSING_SYSTEMS: {
  id: DosingSystemType;
  label: string;
  icon: string;
  color: string;
  covers: string[];
  primaryTestParam: string;
  description: string;
  tip: string;
}[] = [
  {
    id: "2part", label: "2-Part", icon: "beaker-outline", color: "#0EA5E9",
    covers: ["alkalinity", "calcium"],
    primaryTestParam: "alkalinity",
    description: "Separate Alk + Calcium bottles",
    tip: "Most common for tanks under 150g. Test Alk every other day to dial in dose. Never mix Alk and Ca together — dose 30+ min apart.",
  },
  {
    id: "kalkwasser", label: "Kalkwasser", icon: "water-outline", color: "#8B5CF6",
    covers: ["alkalinity", "calcium", "ph"],
    primaryTestParam: "alkalinity",
    description: "Covers Alk + Ca + boosts pH",
    tip: "Dose slowly — pH spikes fast. Best dosed at night. Max ~4% of tank volume/day. Also dose Mg separately if needed.",
  },
  {
    id: "all_in_one", label: "All-in-One", icon: "flask-outline", color: "#10B981",
    covers: ["alkalinity", "calcium", "magnesium", "trace"],
    primaryTestParam: "alkalinity",
    description: "Single product covers Alk + Ca + Mg + traces",
    tip: "Use Alk as your primary dial-in parameter. Increase by 2.5 mL/100L weekly until stable. Examples: All-For-Reef, ATI Essentials, Triton Core7.",
  },
  {
    id: "3part", label: "3-Part / Balling", icon: "cube-outline", color: "#F59E0B",
    covers: ["alkalinity", "calcium", "magnesium"],
    primaryTestParam: "alkalinity",
    description: "Separate Alk + Ca + Mg",
    tip: "Most control — dose each element independently. Space Alk and Ca at least 30 min apart. Mg rarely needs daily dosing.",
  },
  {
    id: "4part", label: "4-Part", icon: "grid-outline", color: "#EF4444",
    covers: ["alkalinity", "calcium", "magnesium", "trace"],
    primaryTestParam: "alkalinity",
    description: "Four balanced bottles (e.g. Triton Core7) dosed together",
    tip: "Dose all bottles in equal amounts and dial in by your alkalinity consumption. Check Ca and Mg every week or two to confirm they stay in balance.",
  },
  {
    id: "ca_reactor", label: "Ca Reactor", icon: "radio-outline", color: "#06B6D4",
    covers: ["alkalinity", "calcium"],
    primaryTestParam: "alkalinity",
    description: "CO2-driven calcium carbonate reactor",
    tip: "Lowers tank pH slightly — many combine with kalkwasser to offset. Test effluent pH and dKH weekly. Best for large or high-demand systems.",
  },
  {
    // The app's action blue, not a grey. Everything hand-dosed lands in this system,
    // and the edit screen colours its header, chips and buttons from here — so a slate
    // grey turned that whole screen colourless while every other system looked normal.
    id: "other", label: "Other / Manual", icon: "ellipsis-horizontal", color: "#0EA5E9",
    covers: [],
    primaryTestParam: "alkalinity",
    description: "Amino acids, trace, carbon dosing, or custom",
    tip: "Use for supplements that don't fit other categories — amino acids, iodide, carbon dosing (vodka/NoPox), GFO, etc.",
  },
];

export const DOSING_DELIVERIES: { id: DosingDelivery; label: string; icon: string }[] = [
  { id: "doser", label: "Auto Doser", icon: "beaker" },
  { id: "ato", label: "ATO", icon: "layers" },
  { id: "manual", label: "Manual", icon: "hand-left" },
  { id: "reactor", label: "Reactor", icon: "radio" },
  { id: "drip", label: "Drip / Gravity", icon: "water" },
];

export const DOSING_SINGLE_PARAMS = [
  { id: "alk", label: "Alkalinity", color: "#0EA5E9" },
  { id: "ca", label: "Calcium", color: "#8B5CF6" },
  { id: "mg", label: "Magnesium", color: "#10B981" },
  { id: "nitrate", label: "Nitrate", color: "#22C55E" },
  { id: "phosphate", label: "Phosphate", color: "#F59E0B" },
  { id: "carbon", label: "Carbon / NO3-PO4 reducer", color: "#64748B" },
  { id: "po4_remover", label: "Phosphate remover / GFO", color: "#D97706" },
  { id: "amino", label: "Amino Acids", color: "#EC4899" },
  { id: "iodide", label: "Iodide / Trace", color: "#06B6D4" },
  { id: "other", label: "Other", color: "#94A3B8" },
];

// Dosing parameters come in two vocabularies: short ids used by the picker (alk, ca…)
// and DB/system names (alkalinity, calcium…). Convert between them in one place.
export const SHORT_TO_DB_PARAM: Record<string, string> = { alk: "alkalinity", ca: "calcium", mg: "magnesium", nitrate: "no3", phosphate: "po4", iodide: "trace" };
export const DB_TO_SHORT_PARAM: Record<string, string> = { alkalinity: "alk", kh: "alk", calcium: "ca", magnesium: "mg", no3: "nitrate", po4: "phosphate", trace: "iodide" };
export function fromDbParam(p: string): string { return DB_TO_SHORT_PARAM[p] ?? p; }

/** Bottles of a multi-part system. "all" = the user tracks the whole system as one entry. */
export const PART_OPTIONS: { id: DosingPart; label: string; param: string }[] = [
  { id: "alk", label: "Alkalinity bottle", param: "alkalinity" },
  { id: "ca", label: "Calcium bottle", param: "calcium" },
  { id: "mg", label: "Magnesium bottle", param: "magnesium" },
  { id: "trace", label: "Trace bottle", param: "trace" },
  { id: "all", label: "Whole system (one entry)", param: "" },
];
export const MULTI_PART_SYSTEMS: DosingSystemType[] = ["2part", "3part", "4part"];

/** Which test parameter a product moves most, for calculators and charts. */
export function primaryParamOf(p: Pick<DosingProduct, "part" | "parameter" | "dosing_system" | "parameters_covered">): "alk" | "ca" | "mg" | null {
  if (p.part === "alk" || p.part === "ca" || p.part === "mg") return p.part;
  const sys = DOSING_SYSTEMS.find((s) => s.id === p.dosing_system);
  // A row saved before parts existed can be a 2/3/4-part bottle with no `part` but with
  // parameter "calcium" or "magnesium". That is the user saying what the bottle is, and it
  // beats the system default: otherwise a calcium bottle is dialled on the alkalinity trend.
  const own = fromDbParam(p.parameter || "");
  if (!p.part && (own === "ca" || own === "mg")) return own;
  const raw = (p.part === "all" || !p.part) && sys && sys.id !== "other" ? sys.primaryTestParam : p.parameter;
  const short = fromDbParam(raw || "");
  if (short === "alk" || short === "ca" || short === "mg") return short;
  if (raw === "kalkwasser") return "alk";
  const cov = (p.parameters_covered ?? []).map(fromDbParam);
  return cov.length === 1 && (cov[0] === "alk" || cov[0] === "ca" || cov[0] === "mg") ? (cov[0] as "alk" | "ca" | "mg") : null;
}

/** True when the product is dosed by an app-controlled device (Shelly outlet or Apex). */
export const isAppAutomated = (p: Pick<DosingProduct, "outlet_id" | "apex_did">) => !!(p.outlet_id || p.apex_did);
/** A product kept in step with a Red Sea ReefDose head: its amount and schedule are set in ReefBeat. */
export const isReefDoseProduct = (p: Pick<DosingProduct, "redsea_integration_id">) => !!p.redsea_integration_id;

/* ------------------------------ doser brands ------------------------------ *
 * Someone with a dosing pump we cannot talk to has typed its model into
 * equipment_name — 54 of 89 such products name one. When that name is a brand we
 * CAN reach, that is a connect prompt we can target precisely, instead of the
 * nothing those tanks see today.
 *
 * `supported` gates the prompt: never invite someone to connect a pump we have no
 * integration for. Red Sea's ReefDose is listed because the name shows up in real
 * data and will be matched the day it ships, not because it works now.
 * -------------------------------------------------------------------------- */

/**
 * ReefDose is written but has NEVER touched a real device.
 *
 * The parsing is tested against fixtures derived from Red Sea's own simulator config and
 * the ReefBeat component, but the simulator ships no ReefDose payloads — its data comes
 * from `run.py` run against hardware — so no request this client makes has ever been
 * answered by a doser. Offering "Connect your ReefDose" to someone who then hits a dead
 * end is the same failure as telling a user to use a screen her build did not have.
 *
 * Flip this to true once somebody with a ReefDose has connected one successfully.
 */
export const REEFDOSE_ENABLED = false;

export type DoserBrandId =
  | 'jebao' | 'redsea' | 'kamoer' | 'neptune' | 'ghl' | 'hydros'
  | 'brs' | 'ecotech' | 'chihiros' | 'coralbox' | 'icecap' | 'reeffactory' | 'autoaqua';

export type DoserBrand = {
  id: DoserBrandId;
  label: string;
  /** Where "connect it" goes. Null while unsupported. */
  route: string | null;
  supported: boolean;
};

const DOSER_BRANDS: { re: RegExp; brand: DoserBrand }[] = [
  { re: /jebao|jecod/i,
    brand: { id: 'jebao', label: 'Jebao', route: '/devices/jebao', supported: true } },
  // Local HTTP on the device, no cloud and no password.
  { re: /red\s*sea|reefdose|reef\s*dose|rsdose/i,
    brand: { id: 'redsea', label: 'Red Sea ReefDose',
             route: REEFDOSE_ENABLED ? '/devices/reefdose' : null, supported: REEFDOSE_ENABLED } },
  { re: /kamoer|kaomer/i,
    brand: { id: 'kamoer', label: 'Kamoer', route: null, supported: false } },
  // Listed so the picker is complete and we learn the real distribution, even though
  // neither can be driven: Neptune's DOS/DDR is not exposed, and GHL's write surface is
  // a single feed-pause command.
  { re: /neptune|\bdos\b|\bddr\b|quiet\s*drive/i,
    brand: { id: 'neptune', label: 'Neptune DOS / DDR', route: null, supported: false } },
  { re: /\bghl\b|profilux|doser\s*2/i,
    brand: { id: 'ghl', label: 'GHL Doser', route: null, supported: false } },
  // Readable today: the HYDROS event log states the millilitres it dosed.
  { re: /hydros|coralvue/i,
    brand: { id: 'hydros', label: 'HYDROS', route: '/devices/hydros', supported: true } },
  // The rest are real pumps people own. Listed so they can say what they have — none is
  // reachable, and `supported: false` is what stops us offering to connect them.
  { re: /\bbrs\b|bulk\s*reef/i,
    brand: { id: 'brs', label: 'BRS / Bulk Reef Supply', route: null, supported: false } },
  { re: /ecotech|versa/i,
    brand: { id: 'ecotech', label: 'EcoTech Versa', route: null, supported: false } },
  { re: /chihiros/i,
    brand: { id: 'chihiros', label: 'Chihiros', route: null, supported: false } },
  { re: /coral\s*box/i,
    brand: { id: 'coralbox', label: 'Coral Box', route: null, supported: false } },
  { re: /icecap/i,
    brand: { id: 'icecap', label: 'IceCap', route: null, supported: false } },
  { re: /reef\s*factory/i,
    brand: { id: 'reeffactory', label: 'Reef Factory', route: null, supported: false } },
  { re: /autoaqua|auto\s*aqua/i,
    brand: { id: 'autoaqua', label: 'AutoAqua', route: null, supported: false } },
];

/**
 * What the "which doser?" picker offers.
 *
 * It exists because the field used to be optional free text and 21 of 49 people with a
 * doser left it blank — which is the only reason we cannot tell them their pump is
 * connectable. Two more typed their hardware into the supplement box instead.
 *
 * Picking from this list writes the canonical label into equipment_name, so
 * matchDoserBrand below is matching text we wrote rather than text someone typed at
 * midnight. "Other" keeps free text available and is the honest escape hatch.
 */
/**
 * Models per brand, so the doser is picked rather than typed twice over.
 *
 * Only the brand is used for matching — the model is recorded because it is what the
 * user actually owns, and because "Jebao DP-4" in equipment_name is the string that will
 * one day let us say which Gizwits product key to expect. "Other" stays on every list:
 * these line-ups change, and a missing model must never block someone.
 */
export const DOSER_MODELS: Record<DoserBrandId, string[]> = {
  jebao: ['DP-3', 'DP-4', 'DP-5', 'Doser 3.4', 'Doser 4'],
  redsea: ['ReefDose 2', 'ReefDose 4'],
  kamoer: ['X1 Pro', 'X1 Pro2', 'X2 SR', 'F4 Pro', 'FX-STP'],
  neptune: ['DOS', 'DDR', 'Quiet Drive (QD)'],
  ghl: ['Doser 2.1', 'Doser 2.2 SA', 'Doser 2.4'],
  hydros: ['Four Pump Doser', 'Two Pump Doser'],
  brs: ['1.1 mL Dosing Pump', '50 mL Dosing Pump', 'Doser 4'],
  ecotech: ['Versa'],
  chihiros: ['Doser 4', 'Doser 2'],
  coralbox: ['Dosing Pump 4', 'Dosing Pump 2'],
  icecap: ['4-Channel Doser', '2-Channel Doser'],
  reeffactory: ['Dosing Pump 4', 'Dosing Pump 3'],
  autoaqua: ['Smart Doser'],
};

export const DOSER_BRAND_CHOICES: { id: DoserBrandId | 'other'; label: string }[] = [
  ...DOSER_BRANDS.map((b) => ({ id: b.brand.id, label: b.brand.label })),
  { id: 'other', label: 'Other' },
];

/** The brand a user named for their doser, if we recognise it. */
export function matchDoserBrand(equipmentName: string | null | undefined): DoserBrand | null {
  const n = (equipmentName ?? '').trim();
  if (!n) return null;
  return DOSER_BRANDS.find((b) => b.re.test(n))?.brand ?? null;
}

/**
 * A dosing product running on a pump the app cannot see: delivery says doser, but it is
 * tied to no outlet and no Apex channel. This is the 49-tank bucket.
 */
export function isUnlinkedDoser(p: Pick<DosingProduct, 'outlet_id' | 'apex_did' | 'delivery' | 'method'>): boolean {
  if (p.outlet_id || p.apex_did) return false;
  return (p.delivery ?? p.method) === 'doser';
}

/**
 * When the regular dosing of `param` last changed: the newest dose change (or, for a product
 * never changed, the day it was added) among the scheduled, unpaused products dialled in by
 * that parameter. With two products feeding alkalinity, a change to EITHER changes the trend,
 * so tests from before it cannot judge the other. Using only the chosen product's own date
 * recommended a kalkwasser cut from a rise the user had already answered by changing
 * All-For-Reef (Adam's Office Tank, 2026-11-29).
 * Keep in step with the same rule in supabase/functions/reef-chat/doseFacts.ts.
 */
export function lastDoseChange(
  products: (Pick<DosingProduct, 'part' | 'parameter' | 'dosing_system' | 'parameters_covered' | 'schedule' | 'daily_amount' | 'dose_changed_at'> & { created_at?: string | null; paused_until?: string | null })[],
  param: 'alk' | 'ca' | 'mg',
  now = Date.now(),
): { at: number; index: number; started: boolean } {
  let at = 0, index = -1, started = false;
  products.forEach((p, i) => {
    if (primaryParamOf(p) !== param) return;
    if (['as_needed', 'as needed'].includes(String(p.schedule ?? '').toLowerCase()) || !p.daily_amount) return;
    if (p.paused_until && new Date(p.paused_until).getTime() > now) return;
    const iso = p.dose_changed_at ?? p.created_at ?? null;
    const t = iso ? new Date(iso).getTime() : NaN;
    if (Number.isFinite(t) && t <= now && t > at) { at = t; index = i; started = !p.dose_changed_at; }
  });
  return { at, index, started };
}

/** Systems that add calcium and/or magnesium along with the alkalinity they are dialled in by. */
const ALSO_ADDS: Record<string, ('ca' | 'mg')[]> = {
  all_in_one: ['ca', 'mg'], kalkwasser: ['ca'], ca_reactor: ['ca'],
  '2part': ['ca'], '3part': ['ca', 'mg'], '4part': ['ca', 'mg'],
};
/** One-bottle systems. A multi-part entry only counts as the whole system when it says so. */
const ONE_BOTTLE = ['all_in_one', 'kalkwasser', 'ca_reactor'];

/**
 * True when `p` is dialled in by alkalinity but also adds `param` (kalkwasser adds calcium,
 * an all-in-one adds calcium and magnesium). The calculator does not dial such a product on
 * the calcium or magnesium tab: one pump would get two answers. It names it instead, so
 * 'nothing you dose adds calcium' is never said about a kalk tank.
 * Same rule as alsoSupplies() in supabase/functions/reef-chat/doseFacts.ts.
 */
export function alsoAdds(p: Pick<DosingProduct, 'part' | 'parameter' | 'dosing_system' | 'parameters_covered'>, param: 'ca' | 'mg'): boolean {
  if (primaryParamOf(p) !== 'alk') return false;
  const sys = String(p.dosing_system ?? '');
  if (!(ALSO_ADDS[sys] ?? []).includes(param)) return false;
  if (p.part === 'alk' || p.part === 'ca' || p.part === 'mg') return false;
  return ONE_BOTTLE.includes(sys) ? true : p.part === 'all';
}
