import { round, toFeet, type LengthUnit } from '../units';

export interface RafterLengthResult {
  /** Half-span run to ridge centerline (ft). */
  runFt: number;
  pitchOver12: number;
  slopeFactor: number;
  /** Rafter length to ridge centerline before ridge deduction (ft). */
  rafterToRidgeFt: number;
  /** Overhang along the slope (ft). */
  overhangAlongSlopeFt: number;
  /** Ridge half-thickness deduction along the rafter (ft). */
  ridgeDeductionFt: number;
  /** Total stock length = to-ridge − ridgeDeduction + overhang (ft). */
  rafterLengthFt: number;
  /** Plumb-cut angle in degrees. */
  plumbCutDegrees: number;
  /** Rafters per side when building length + spacing provided. */
  raftersPerSide?: number;
  totalRafters?: number;
}

/**
 * Common rafter length from span (or run), pitch, and overhang.
 * slope factor s = √(1 + (pitch/12)²); length = run × s.
 * Birdsmouth / size / span tables are out of scope.
 */
export function rafterLength(opts: {
  /** Building width (eaves to eaves). Run = span ÷ 2 when set. */
  span?: number;
  spanUnit?: LengthUnit;
  /** Direct horizontal run from plate to ridge centerline. */
  run?: number;
  runUnit?: LengthUnit;
  /** Pitch as inches of rise per 12 in run (e.g. 6 for 6/12). */
  pitchOver12: number;
  /** Horizontal overhang beyond the plate (ft/in/cm). */
  overhang?: number;
  overhangUnit?: LengthUnit;
  /** Ridge board thickness (default 1.5 in). Deduction = (thickness/2) × s along rafter. */
  ridgeThicknessIn?: number;
  /** Building length along the ridge for a count (optional). */
  buildingLength?: number;
  buildingLengthUnit?: LengthUnit;
  /** On-center spacing in inches (default 16). */
  spacingIn?: number;
}): RafterLengthResult {
  if (opts.pitchOver12 < 0) throw new Error('Pitch must be non-negative');
  let runFt: number;
  if (opts.run != null && opts.run > 0) {
    runFt = toFeet(opts.run, opts.runUnit ?? 'ft');
  } else if (opts.span != null && opts.span > 0) {
    runFt = toFeet(opts.span, opts.spanUnit ?? 'ft') / 2;
  } else {
    throw new Error('Provide a positive span or run');
  }
  if (runFt <= 0) throw new Error('Run must be positive');

  const s = Math.sqrt(1 + (opts.pitchOver12 / 12) ** 2);
  const overhangHoriz = toFeet(opts.overhang ?? 0, opts.overhangUnit ?? 'ft');
  if (overhangHoriz < 0) throw new Error('Overhang must be non-negative');
  const ridgeIn = opts.ridgeThicknessIn ?? 1.5;
  if (ridgeIn < 0) throw new Error('Ridge thickness must be non-negative');

  const rafterToRidgeFt = runFt * s;
  const overhangAlongSlopeFt = overhangHoriz * s;
  const ridgeDeductionFt = (ridgeIn / 12 / 2) * s;
  const rafterLengthFt = rafterToRidgeFt - ridgeDeductionFt + overhangAlongSlopeFt;
  const plumbCutDegrees = (Math.atan(opts.pitchOver12 / 12) * 180) / Math.PI;

  const result: RafterLengthResult = {
    runFt: round(runFt, 3),
    pitchOver12: opts.pitchOver12,
    slopeFactor: round(s, 4),
    rafterToRidgeFt: round(rafterToRidgeFt, 3),
    overhangAlongSlopeFt: round(overhangAlongSlopeFt, 3),
    ridgeDeductionFt: round(ridgeDeductionFt, 4),
    rafterLengthFt: round(rafterLengthFt, 3),
    plumbCutDegrees: round(plumbCutDegrees, 2),
  };

  if (opts.buildingLength != null && opts.buildingLength > 0) {
    const lengthFt = toFeet(opts.buildingLength, opts.buildingLengthUnit ?? 'ft');
    const spacingIn = opts.spacingIn ?? 16;
    if (spacingIn <= 0) throw new Error('Spacing must be positive');
    const perSide = Math.ceil((lengthFt * 12) / spacingIn) + 1;
    result.raftersPerSide = perSide;
    result.totalRafters = perSide * 2;
  }
  return result;
}
