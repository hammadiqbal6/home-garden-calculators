import { round, sqFtToSqM, toFeet, type LengthUnit } from '../units';

export interface ShedResult {
  floorAreaSqFt: number;
  floorAreaSqM: number;
  perimeterFt: number;
  wallAreaSqFt: number;
  /** Studs around the perimeter at the given spacing, plus one extra at each corner. */
  wallStuds: number;
  /** Bottom plate + double top plate linear feet (3 × perimeter). */
  platesLinearFt: number;
  /** 4×8 sheets for walls (32 sq ft each), after waste. */
  wallSheathingSheets: number;
  roofPlanAreaSqFt: number;
  roofAreaSqFt: number;
  /** 4×8 sheets for roof (32 sq ft each), after waste. */
  roofSheathingSheets: number;
  studSpacingIn: number;
  wastePercent: number;
}

/**
 * Simple rectangular shed framing / sheathing takeoff.
 * Studs: ceil(perimeter ÷ spacing) + 4 corner extras (planning model).
 * Plates: 3 × perimeter (sill + double top).
 * Sheathing: ceil(area × (1+waste) ÷ 32) for 4×8 sheets.
 * Roof: plan area × pitch factor √(1+(rise/12)²); default 4/12.
 * Not a structural design—verify spans, snow load, and local code.
 */
export function shedMaterials(opts: {
  length: number;
  width: number;
  wallHeight: number;
  lengthUnit?: LengthUnit;
  widthUnit?: LengthUnit;
  heightUnit?: LengthUnit;
  studSpacingIn?: number;
  wastePercent?: number;
  /** Pitch as inches of rise per 12 in run (default 4). */
  roofPitchOver12?: number;
}): ShedResult {
  const L = toFeet(opts.length, opts.lengthUnit ?? 'ft');
  const W = toFeet(opts.width, opts.widthUnit ?? 'ft');
  const H = toFeet(opts.wallHeight, opts.heightUnit ?? 'ft');
  const spacingIn = opts.studSpacingIn ?? 16;
  const waste = Math.max(0, opts.wastePercent ?? 10) / 100;
  const pitch = Math.max(0, opts.roofPitchOver12 ?? 4);
  if (L <= 0 || W <= 0 || H <= 0) throw new Error('Dimensions must be positive');
  if (spacingIn <= 0) throw new Error('Stud spacing must be positive');

  const floorArea = L * W;
  const perimeter = 2 * (L + W);
  const wallArea = perimeter * H;
  const spacingFt = spacingIn / 12;
  // Field studs along each wall run, plus four dedicated corner studs.
  const wallStuds = Math.ceil(perimeter / spacingFt) + 4;
  const platesLinearFt = round(perimeter * 3, 1);
  const sheetArea = 32; // 4×8
  const wallSheathingSheets = Math.ceil((wallArea * (1 + waste)) / sheetArea);
  const roofPlan = floorArea;
  const areaFactor = Math.sqrt(1 + (pitch / 12) ** 2);
  const roofArea = roofPlan * areaFactor;
  const roofSheathingSheets = Math.ceil((roofArea * (1 + waste)) / sheetArea);

  return {
    floorAreaSqFt: round(floorArea, 2),
    floorAreaSqM: round(sqFtToSqM(floorArea), 2),
    perimeterFt: round(perimeter, 2),
    wallAreaSqFt: round(wallArea, 2),
    wallStuds,
    platesLinearFt,
    wallSheathingSheets,
    roofPlanAreaSqFt: round(roofPlan, 2),
    roofAreaSqFt: round(roofArea, 2),
    roofSheathingSheets,
    studSpacingIn: spacingIn,
    wastePercent: opts.wastePercent ?? 10,
  };
}
