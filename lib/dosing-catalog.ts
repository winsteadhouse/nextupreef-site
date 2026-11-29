// Ported verbatim from the app (mobile/src/dosing/catalog.ts). Keep in step with it.
// src/dosing/catalog.ts
// Common reef supplements, so users pick instead of typing (no more "Tropic Marine"
// vs "Tropic Marin"). Strengths are filled only where verified: exact chemistry for plain
// chemicals, and manufacturer-published label values (Red Sea Foundation, Seachem Fusion,
// Brightwell Reef Code). Everything else gets its strength from the bottle label in the form.
import type { DosingDelivery, DosingPart, DosingSystemType } from '@/lib/dosing-constants';
import type { Strength } from '@/lib/dosing-math';

export type CatalogItem = {
  brand: string;
  name: string;
  system: DosingSystemType;
  part?: DosingPart;
  /** For "other" products: what it doses (short ids used by the picker). */
  doses?: string;
  unit: string;
  delivery?: DosingDelivery;
  strength?: Strength;
  hint?: string;
  /** Spellings seen in the wild, so "tropie all for reed" still finds All-For-Reef. */
  aliases?: string[];
};

const chem = (param: Strength["param"], rise: number, amount: number, unit: string, volume_l: number): Strength =>
  ({ param, rise, amount, unit, volume_l, source: "chemistry" });
/** Manufacturer-published strength (verified against the label/instructions). */
const label = (param: Strength["param"], rise: number, amount: number, unit: string, volume_l: number): Strength =>
  ({ param, rise, amount, unit, volume_l, source: "label" });

export const CATALOG: CatalogItem[] = [
  // Plain chemicals (exact stoichiometry)
  { brand: "Arm & Hammer", name: "Baking Soda (sodium bicarbonate)", system: "other", doses: "alk", unit: "g", strength: chem("alk", 0.333, 1, "g", 100), hint: "1 g raises 100 L by 0.33 dKH. Gentle on pH." },
  { brand: "Generic", name: "Soda Ash (sodium carbonate)", system: "other", doses: "alk", unit: "g", strength: chem("alk", 0.528, 1, "g", 100), hint: "1 g raises 100 L by 0.53 dKH. Raises pH; dose slowly." },
  { brand: "Generic", name: "Calcium Chloride (dihydrate)", system: "other", doses: "ca", unit: "g", strength: chem("ca", 2.73, 1, "g", 100), hint: "1 g raises 100 L by 2.7 ppm calcium. For the dihydrate form; anhydrous is ~30% stronger." },
  { brand: "Generic", name: "Magnesium Chloride (hexahydrate)", system: "other", doses: "mg", unit: "g", strength: chem("mg", 1.2, 1, "g", 100), hint: "1 g raises 100 L by 1.2 ppm magnesium. Mix with Mg sulfate. +100 ppm Mg raises salinity ~0.4 ppt." },
  { brand: "Generic", name: "Magnesium Sulfate (Epsom salt)", system: "other", doses: "mg", unit: "g", strength: chem("mg", 0.99, 1, "g", 100), hint: "1 g raises 100 L by 1.0 ppm magnesium. Don’t use it alone long term (sulfate builds up)." },
  { brand: "Generic", name: "Kalkwasser (saturated limewater)", system: "kalkwasser", unit: "mL", delivery: "ato", strength: chem("alk", 1.14, 1000, "mL", 100), hint: "Approx.: 1 L of fully saturated kalk raises 100 L by ~1.1 dKH and ~8 ppm Ca. For daily dosing only; too slow and pH-heavy for corrections." },

  // All-in-one / multi-part systems
  { brand: "Tropic Marin", name: "All-For-Reef", system: "all_in_one", part: "all", unit: "mL" },
  { brand: "Triton", name: "Core7 Base Elements", system: "4part", part: "all", unit: "mL" },
  { brand: "Red Sea", name: "Reef Foundation A (Calcium)", system: "3part", part: "ca", unit: "mL", strength: label("ca", 2, 1, "mL", 100) },
  { brand: "Red Sea", name: "Reef Foundation B (Alkalinity)", system: "3part", part: "alk", unit: "mL", strength: label("alk", 0.1, 1, "mL", 100) },
  { brand: "Red Sea", name: "Reef Foundation C (Magnesium)", system: "3part", part: "mg", unit: "mL", strength: label("mg", 1, 1, "mL", 100) },
  { brand: "BRS", name: "2-Part Alkalinity", system: "2part", part: "alk", unit: "mL" },
  { brand: "BRS", name: "2-Part Calcium", system: "2part", part: "ca", unit: "mL" },
  { brand: "BRS", name: "Magnesium", system: "other", doses: "mg", unit: "mL" },
  { brand: "Seachem", name: "Reef Fusion 1 (Calcium)", system: "2part", part: "ca", unit: "mL", strength: label("ca", 4, 1, "mL", 25) },
  { brand: "Seachem", name: "Reef Fusion 2 (Alkalinity)", system: "2part", part: "alk", unit: "mL", strength: label("alk", 0.494, 1, "mL", 25) },
  { brand: "Brightwell", name: "Reef Code A (Calcium)", system: "2part", part: "ca", unit: "mL", strength: label("ca", 16, 1, "mL", 3.78541) },
  { brand: "Brightwell", name: "Reef Code B (Alkalinity)", system: "2part", part: "alk", unit: "mL", strength: label("alk", 2.22, 1, "mL", 3.78541) },
  { brand: "ESV", name: "B-Ionic Component 1 (Alkalinity)", system: "2part", part: "alk", unit: "mL" },
  { brand: "ESV", name: "B-Ionic Component 2 (Calcium)", system: "2part", part: "ca", unit: "mL" },
  // Fritz and ESV figures read off the makers' own pages on 2026-11-16 (per mL per US gallon).
  { brand: "Fritz", name: "RPM Elements Alkalinity (Pt 1)", system: "2part", part: "alk", unit: "mL", strength: label("alk", 2.1, 1, "mL", 3.78541) },
  { brand: "Fritz", name: "RPM Elements Calcium (Pt 2)", system: "2part", part: "ca", unit: "mL", strength: label("ca", 15, 1, "mL", 3.78541) },
  { brand: "Fritz", name: "RPM Liquid Magnesium", system: "other", doses: "mg", unit: "mL", strength: label("mg", 18, 1, "mL", 3.78541) },
  { brand: "ESV", name: "B-Ionic Magnesium", system: "other", doses: "mg", unit: "mL", strength: label("mg", 10, 1, "mL", 3.78541), aliases: ["b-ionic magnesium", "esv magnesium", "b ionic mg", "bionic magnesium"] },

  // Single-element
  { brand: "Seachem", name: "Reef Carbonate", system: "other", doses: "alk", unit: "mL" },
  { brand: "Seachem", name: "Reef Buffer", system: "other", doses: "alk", unit: "g" },
  { brand: "Seachem", name: "Reef Builder", system: "other", doses: "alk", unit: "g" },
  { brand: "Seachem", name: "Reef Calcium", system: "other", doses: "ca", unit: "mL" },
  { brand: "Seachem", name: "Reef Complete", system: "other", doses: "ca", unit: "mL" },
  { brand: "Seachem", name: "Reef Advantage Calcium", system: "other", doses: "ca", unit: "g" },
  { brand: "Seachem", name: "Reef Advantage Magnesium", system: "other", doses: "mg", unit: "g" },
  { brand: "Brightwell", name: "Alkalin8.3", system: "other", doses: "alk", unit: "mL" },
  { brand: "Brightwell", name: "Magnesion", system: "other", doses: "mg", unit: "mL" },
  { brand: "Tropic Marin", name: "Bio-Magnesium", system: "other", doses: "mg", unit: "mL" },
  { brand: "Red Sea", name: "Magnesium", system: "other", doses: "mg", unit: "mL" },

  // Nutrients, traces, amino
  { brand: "Red Sea", name: "NO3:PO4-X", system: "other", doses: "carbon", unit: "mL" },
  { brand: "Brightwell", name: "NeoNitro", system: "other", doses: "nitrate", unit: "mL" },
  { brand: "Brightwell", name: "NeoPhos", system: "other", doses: "phosphate", unit: "mL" },
  { brand: "Tropic Marin", name: "Elimi-Phos Rapid", system: "other", doses: "po4_remover", unit: "mL" },
  { brand: "Tropic Marin", name: "NP-Bacto-Balance", system: "other", doses: "carbon", unit: "mL" },
  { brand: "Tropic Marin", name: "K+ Elements", system: "other", doses: "iodide", unit: "mL" },
  { brand: "Tropic Marin", name: "A- Elements", system: "other", doses: "iodide", unit: "mL" },
  { brand: "Red Sea", name: "Reef Energy A+B", system: "other", doses: "amino", unit: "mL" },
  { brand: "Red Sea", name: "Trace Colors A (Iodine+)", system: "other", doses: "iodide", unit: "mL" },
  { brand: "Red Sea", name: "Trace Colors B (Potassium+)", system: "other", doses: "iodide", unit: "mL" },
  { brand: "Red Sea", name: "Trace Colors C (Iron+)", system: "other", doses: "iodide", unit: "mL" },
  { brand: "Red Sea", name: "Trace Colors D (Bioactive)", system: "other", doses: "iodide", unit: "mL" },
  { brand: "Seachem", name: "Reef Iodide", system: "other", doses: "iodide", unit: "mL" },
  { brand: "Seachem", name: "Reef Trace", system: "other", doses: "iodide", unit: "mL" },
  { brand: "Brightwell", name: "Microbacter7", system: "other", doses: "other", unit: "mL" },
  { brand: "Aquaforest", name: "AF Energy", system: "other", doses: "amino", unit: "mL" },
  { brand: "Aquaforest", name: "AF Power Elixir", system: "other", doses: "amino", unit: "mL" },
];

/**
 * The list the form actually searches.
 *
 * Starts as the built-in CATALOG below and is replaced at runtime by the dosing_catalog
 * table, which is larger and — crucially — can gain a product without an app release.
 * The built-in copy stays as the offline fallback: somebody adding a dose on a boat with
 * no signal should still get a list, and an empty search box is a worse failure than a
 * slightly stale one.
 */
let ACTIVE: CatalogItem[] = [];
let SOURCE: 'table' | 'builtin' = 'builtin';

/** Install the rows fetched from dosing_catalog. Empty or failed leaves the built-ins. */
export function setCatalog(items: CatalogItem[] | null | undefined): void {
  if (items && items.length) { ACTIVE = items; SOURCE = 'table'; }
}
export function catalogSource(): 'table' | 'builtin' { return SOURCE; }
export function catalogSize(): number { return (ACTIVE.length ? ACTIVE : CATALOG).length; }

export function searchCatalog(q: string, limit = 8): CatalogItem[] {
  const words = q.toLowerCase().replace(/[^a-z0-9+ ]/g, " ").split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return (ACTIVE.length ? ACTIVE : CATALOG)
    .map((c) => {
      const hay = (c.brand + " " + c.name + " " + (c.aliases ?? []).join(" "))
        .toLowerCase().replace(/[^a-z0-9+ ]/g, " ");
      const hits = words.filter((w) => hay.includes(w)).length;
      return { c, score: hits === words.length ? hits + (hay.startsWith(words[0]) ? 0.5 : 0) : 0 };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.c);
}
