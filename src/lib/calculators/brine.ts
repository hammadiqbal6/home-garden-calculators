import { round, sqFtToSqM, SQFT_PER_SQM, type AreaUnit } from '../units';

/**
 * Standard 23.3% NaCl (eutectic) brine mix used by many U.S. DOTs for anti-icing.
 * Recipe: 2.5 lb rock salt per US gallon of water (≈304 g/L).
 * Finished brine ≈ 2.3 lb salt per finished US gallon (volume rises slightly as salt dissolves).
 *
 * Sources (methodology / planning rates — confirm local DOT guidance):
 * - FHWA / Clear Roads anti-icing literature: eutectic ≈ −6°F (−21°C) for 23.3% NaCl
 * - Common DIY / agency mix sheets: 2.5 lb NaCl per gallon water
 */

/** lb rock salt per US gallon of water in the mix. */
export const BRINE_SALT_LB_PER_GAL_WATER = 2.5;

/** Approximate lb rock salt per finished US gallon of 23.3% brine. */
export const BRINE_SALT_LB_PER_FINISHED_GAL = 2.3;

/** g NaCl per liter of water (2.5 lb/gal × 453.592 / 3.78541 ≈ 304). */
export const BRINE_SALT_G_PER_L_WATER = 304;

/** Default anti-icing application rate band (gal finished brine per 1,000 sq ft). */
export const DEFAULT_RATE_GAL_PER_1000_SQFT = 0.625;

export const COMMON_SPRAYER_GALS = [1, 2, 4] as const;

export interface BrineBatchBreakdown {
  sprayerGal: number;
  batches: number;
  /** Salt for one full sprayer fill (lb). */
  saltLbPerBatch: number;
  /** Water for one full sprayer fill (US gal). */
  waterGalPerBatch: number;
}

export interface BrineResult {
  areaSqFt: number;
  areaSqM: number;
  rateGalPer1000SqFt: number;
  /** Finished brine volume (US gal). */
  brineGal: number;
  brineL: number;
  /** Mix water volume (US gal). */
  waterGal: number;
  waterL: number;
  saltLb: number;
  saltKg: number;
  bags40: number;
  bags50: number;
  batches: BrineBatchBreakdown[];
}

function toSqFt(area: number, unit: AreaUnit): number {
  if (area <= 0) throw new Error('Area must be positive');
  return unit === 'sqm' ? area * SQFT_PER_SQM : area;
}

/**
 * Finished brine gallons → water + salt for a 23.3% mix.
 * waterGal = brineGal × (2.3 / 2.5); saltLb = brineGal × 2.3.
 */
export function brineFromFinishedVolume(finishedGal: number): {
  brineGal: number;
  waterGal: number;
  saltLb: number;
} {
  if (finishedGal <= 0) throw new Error('Finished brine volume must be positive');
  const brineGal = finishedGal;
  const saltLb = brineGal * BRINE_SALT_LB_PER_FINISHED_GAL;
  const waterGal = brineGal * (BRINE_SALT_LB_PER_FINISHED_GAL / BRINE_SALT_LB_PER_GAL_WATER);
  return { brineGal, waterGal, saltLb };
}

export function brineBatchesForSprayers(
  brineGal: number,
  sprayerGals: readonly number[] = COMMON_SPRAYER_GALS,
): BrineBatchBreakdown[] {
  return sprayerGals.map((sprayerGal) => {
    const { waterGal, saltLb } = brineFromFinishedVolume(sprayerGal);
    return {
      sprayerGal,
      batches: Math.ceil(brineGal / sprayerGal),
      saltLbPerBatch: round(saltLb, 2),
      waterGalPerBatch: round(waterGal, 3),
    };
  });
}

/**
 * Salt brine takeoff for driveway / walkway anti-icing.
 * Prefer area × rate, or pass targetFinishedGal to size a batch directly.
 */
export function saltBrine(opts: {
  area?: number;
  areaUnit?: AreaUnit;
  /** Finished brine gal per 1,000 sq ft (default mid of 0.5–0.75). */
  rateGalPer1000SqFt?: number;
  /** Direct target finished brine volume (US gal). When set, ignores area×rate. */
  targetFinishedGal?: number;
}): BrineResult {
  let brineGal: number;
  let rate = opts.rateGalPer1000SqFt ?? DEFAULT_RATE_GAL_PER_1000_SQFT;
  let areaSqFt = 0;

  if (opts.targetFinishedGal != null && opts.targetFinishedGal > 0) {
    brineGal = opts.targetFinishedGal;
    if (opts.area != null && opts.area > 0) {
      areaSqFt = toSqFt(opts.area, opts.areaUnit ?? 'sqft');
      rate = (brineGal / areaSqFt) * 1000;
    }
  } else {
    areaSqFt = toSqFt(opts.area ?? 0, opts.areaUnit ?? 'sqft');
    if (rate <= 0) throw new Error('Application rate must be positive');
    brineGal = (areaSqFt * rate) / 1000;
  }

  const { waterGal, saltLb } = brineFromFinishedVolume(brineGal);
  const saltKg = saltLb * 0.45359237;
  const brineL = brineGal * 3.785411784;
  const waterL = waterGal * 3.785411784;

  return {
    areaSqFt: round(areaSqFt, 2),
    areaSqM: round(sqFtToSqM(areaSqFt), 2),
    rateGalPer1000SqFt: round(rate, 3),
    brineGal: round(brineGal, 3),
    brineL: round(brineL, 2),
    waterGal: round(waterGal, 3),
    waterL: round(waterL, 2),
    saltLb: round(saltLb, 2),
    saltKg: round(saltKg, 2),
    bags40: Math.ceil(saltLb / 40),
    bags50: Math.ceil(saltLb / 50),
    batches: brineBatchesForSprayers(brineGal),
  };
}
