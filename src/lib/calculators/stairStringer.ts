import { round, toFeet, type LengthUnit } from '../units';

export interface StairStringerResult {
  /** Number of risers (ceil of rise ÷ max riser). */
  riserCount: number;
  /** Actual riser height in inches. */
  riserHeightIn: number;
  /** Tread count = risers − 1 (upper floor is the top step). */
  treadCount: number;
  /** Tread depth used (inches). */
  treadDepthIn: number;
  /** Total run in inches. */
  totalRunIn: number;
  /** Hypotenuse layout length of one stringer (inches). */
  stringerLengthIn: number;
  /** Angle of the stringer in degrees. */
  angleDegrees: number;
  /** First-riser cut height when tread boards are used (inches). */
  firstRiserCutIn: number;
  /** Comfort rule of thumb: 2R + T (inches). */
  twoRPlusT: number;
  /** True when riser height ≤ maxRiserIn (IRC planning check). */
  riserWithinMax: boolean;
  /** True when tread depth ≥ 10 in (IRC planning check for residential). */
  treadMeetsMin: boolean;
  /** True when total rise ≤ 151 in (12 ft 7 in) per flight (IRC planning). */
  riseWithinFlightMax: boolean;
}

/**
 * Wood stair stringer layout from total rise.
 * Formulas match common layout practice (showthesteps / Omni-style):
 *   n = ceil(rise ÷ maxRiser); R = rise ÷ n; treads = n − 1; run = treads × tread;
 *   stringer = √(rise² + run²); angle = atan(R/tread).
 * IRC checks are planning flags only — confirm local code (R311.7.*).
 */
export function stairStringer(opts: {
  /** Total rise, finished floor to finished floor. */
  totalRise: number;
  totalRiseUnit?: LengthUnit;
  /** Largest allowed riser height (default 7.75 in — IRC R311.7.5.1 planning). */
  maxRiserIn?: number;
  /** Tread depth / run per tread (default 10 in — IRC R311.7.5.2 planning). */
  treadDepthIn?: number;
  /** Optional total run in same unit system as total rise; when set, tread = run ÷ treads. */
  totalRun?: number;
  totalRunUnit?: LengthUnit;
  /** Tread board thickness for first-riser cut (default 1.5 in). */
  treadThicknessIn?: number;
}): StairStringerResult {
  const riseIn = toFeet(opts.totalRise, opts.totalRiseUnit ?? 'in') * 12;
  if (riseIn <= 0) throw new Error('Total rise must be positive');
  const maxRiser = opts.maxRiserIn ?? 7.75;
  if (maxRiser <= 0) throw new Error('Max riser must be positive');

  const riserCount = Math.ceil(riseIn / maxRiser);
  const riserHeightIn = riseIn / riserCount;
  const treadCount = riserCount - 1;
  if (treadCount < 1) throw new Error('Rise is too small for a stair (need at least 2 risers)');

  let treadDepthIn = opts.treadDepthIn ?? 10;
  if (opts.totalRun != null && opts.totalRun > 0) {
    const runIn = toFeet(opts.totalRun, opts.totalRunUnit ?? 'in') * 12;
    treadDepthIn = runIn / treadCount;
  }
  if (treadDepthIn <= 0) throw new Error('Tread depth must be positive');

  const totalRunIn = treadCount * treadDepthIn;
  const stringerLengthIn = Math.sqrt(riseIn * riseIn + totalRunIn * totalRunIn);
  const angleDegrees = (Math.atan(riserHeightIn / treadDepthIn) * 180) / Math.PI;
  const treadThickness = opts.treadThicknessIn ?? 1.5;
  const firstRiserCutIn = Math.max(0, riserHeightIn - treadThickness);
  const twoRPlusT = 2 * riserHeightIn + treadDepthIn;

  return {
    riserCount,
    riserHeightIn: round(riserHeightIn, 3),
    treadCount,
    treadDepthIn: round(treadDepthIn, 3),
    totalRunIn: round(totalRunIn, 2),
    stringerLengthIn: round(stringerLengthIn, 2),
    angleDegrees: round(angleDegrees, 1),
    firstRiserCutIn: round(firstRiserCutIn, 3),
    twoRPlusT: round(twoRPlusT, 2),
    riserWithinMax: riserHeightIn <= maxRiser + 1e-9,
    treadMeetsMin: treadDepthIn + 1e-9 >= 10,
    riseWithinFlightMax: riseIn <= 151 + 1e-9,
  };
}
