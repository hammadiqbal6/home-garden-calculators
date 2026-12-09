import { cuFtToCuM, cuFtToCuYd, round, toFeet, type LengthUnit } from '../units';

/** Loose yd³ needed per compacted yd³ (planning factors from U.S. Army FM 5-434 Table 1-1, as commonly cited). */
export const FILL_LOOSE_FACTOR = {
  sandGravel: 1.17,
  loam: 1.39,
  clay: 1.59,
} as const;

export type FillSoilType = keyof typeof FILL_LOOSE_FACTOR;

export interface FillDirtResult {
  areaSqFt: number;
  /** Average fill depth in feet. */
  depthFt: number;
  /** In-place (compacted) cubic feet. */
  inPlaceCuFt: number;
  inPlaceCuYd: number;
  inPlaceCuM: number;
  looseFactor: number;
  /** Ordered (loose) yards after compaction factor + waste. */
  orderCuYd: number;
  orderCuFt: number;
  orderCuM: number;
  soilType: FillSoilType;
  /** Tons only when densityLbPerCuYd is provided (user or sourced). */
  tons?: number;
  /** Truck loads when truckCapacityCuYd > 0. */
  truckLoads?: number;
}

/**
 * Fill dirt / grading fill volume with compaction allowance.
 * In-place yards = area × depth ÷ 27 (or wedge average depth).
 * Order (loose) yards = in-place × looseFactor × (1 + waste).
 * Tons require a user/sourced density — no invented fill density default.
 */
export function fillDirtVolume(opts: {
  shape?: 'rectangle' | 'circle' | 'wedge';
  length?: number;
  width?: number;
  diameter?: number;
  lengthUnit?: LengthUnit;
  widthUnit?: LengthUnit;
  diameterUnit?: LengthUnit;
  /** Depth in inches (rectangle/circle) or deep-end depth for wedge. */
  depthInches: number;
  /** Shallow-end depth in inches (wedge only). */
  depthShallowInches?: number;
  soilType?: FillSoilType;
  wastePercent?: number;
  /** Optional supplier density lb/cu yd for ton estimate. */
  densityLbPerCuYd?: number;
  /** Optional truck capacity in cubic yards (user-entered). */
  truckCapacityCuYd?: number;
}): FillDirtResult {
  const shape = opts.shape ?? 'rectangle';
  const soilType = opts.soilType ?? 'loam';
  const looseFactor = FILL_LOOSE_FACTOR[soilType];
  const waste = Math.max(0, opts.wastePercent ?? 5) / 100;

  let area: number;
  if (shape === 'circle') {
    const d = toFeet(opts.diameter ?? 0, opts.diameterUnit ?? 'ft');
    if (d <= 0) throw new Error('Diameter must be positive');
    area = Math.PI * (d / 2) ** 2;
  } else {
    const L = toFeet(opts.length ?? 0, opts.lengthUnit ?? 'ft');
    const W = toFeet(opts.width ?? 0, opts.widthUnit ?? 'ft');
    if (L <= 0 || W <= 0) throw new Error('Length and width must be positive');
    area = L * W;
  }

  const deepFt = opts.depthInches / 12;
  if (deepFt <= 0) throw new Error('Depth must be positive');
  let depthFt = deepFt;
  if (shape === 'wedge') {
    const shallowFt = (opts.depthShallowInches ?? 0) / 12;
    if (shallowFt < 0) throw new Error('Shallow depth must be non-negative');
    depthFt = (deepFt + shallowFt) / 2;
  }

  const inPlaceCuFt = area * depthFt;
  const inPlaceCuYd = cuFtToCuYd(inPlaceCuFt);
  const orderCuYd = inPlaceCuYd * looseFactor * (1 + waste);
  const orderCuFt = orderCuYd * 27;

  const result: FillDirtResult = {
    areaSqFt: round(area, 2),
    depthFt: round(depthFt, 4),
    inPlaceCuFt: round(inPlaceCuFt, 2),
    inPlaceCuYd: round(inPlaceCuYd, 2),
    inPlaceCuM: round(cuFtToCuM(inPlaceCuFt), 2),
    looseFactor,
    orderCuYd: round(orderCuYd, 2),
    orderCuFt: round(orderCuFt, 2),
    orderCuM: round(cuFtToCuM(orderCuFt), 2),
    soilType,
  };

  if (opts.densityLbPerCuYd != null && opts.densityLbPerCuYd > 0) {
    result.tons = round((orderCuYd * opts.densityLbPerCuYd) / 2000, 2);
  }
  if (opts.truckCapacityCuYd != null && opts.truckCapacityCuYd > 0) {
    result.truckLoads = Math.ceil(orderCuYd / opts.truckCapacityCuYd);
  }
  return result;
}
