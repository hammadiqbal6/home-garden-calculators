import { describe, expect, it } from 'vitest';
import { getStudy, studies } from '../src/data/studies';

describe('studies registry', () => {
  it('registers the concrete calculators comparison study', () => {
    const study = getStudy('concrete-calculators-compared');
    expect(study).toBeDefined();
    expect(study!.slug).toBe('concrete-calculators-compared');
    expect(study!.title.length).toBeLessThanOrEqual(48);
    expect(study!.scenarios.length).toBe(4);
  });

  it('locks baseline math for the four scenarios', () => {
    const study = getStudy('concrete-calculators-compared')!;
    const slab = study.scenarios.find((s) => s.id === 'slab_10x10x4')!;
    expect(slab.baseline.volumeCuFt).toBeCloseTo(33.333, 2);
    expect(slab.baseline.volumeCuYd).toBeCloseTo(1.235, 2);
    expect(slab.baseline.bags80).toBe(56);
    expect(slab.withWaste?.bags80).toBe(62);

    const bed = study.scenarios.find((s) => s.id === 'raised_bed_4x8x12')!;
    expect(bed.baseline.volumeCuFt).toBe(32);
    expect(bed.baseline.volumeCuYd).toBeCloseTo(1.185, 2);

    const gravel = study.scenarios.find((s) => s.id === 'gravel_12x20x4')!;
    expect(gravel.baseline.volumeCuFt).toBe(80);
    expect(gravel.baseline.volumeCuYd).toBeCloseTo(2.963, 2);
    expect(gravel.baseline.tonsAtDensity).toBeCloseTo(4.0, 1);

    const mulch = study.scenarios.find((s) => s.id === 'mulch_200_at_3')!;
    expect(mulch.baseline.volumeCuFt).toBe(50);
    expect(mulch.baseline.bags2CuFt).toBe(25);
    expect(mulch.baseline.bags3CuFt).toBe(17);
  });

  it('loads verified observations when the study is marked complete', () => {
    const study = getStudy('concrete-calculators-compared')!;
    expect(study.competitorDataStatus).toBe('complete');
    expect(study.observations.length).toBeGreaterThan(10);
    expect(study.excluded.length).toBeGreaterThan(3);
    expect(study.observations.some((o) => o.calculatorId === 'omnicalculator' && o.bags80 === 62)).toBe(
      true,
    );
    expect(study.calculators.find((c) => c.id === 'homedepot')?.status).toBe('excluded');
    expect(study.calculators.find((c) => c.id === 'scotts-chart')?.sourceKind).toBe('chart');
    const soilExcl = study.excluded.find((e) => e.calculatorId === 'calculator-net-soil');
    expect(soilExcl?.deadUrl).toBe(true);
    expect(soilExcl?.replacementUrl).toBe('https://www.inchcalculator.com/soil-calculator/');
    expect(soilExcl?.reason).not.toMatch(/calculator\.net\/soil-calculator/i);
  });

  it('uses trailing-slash study paths and FAQ for schema', () => {
    for (const study of studies) {
      expect(study.slug).toMatch(/^[a-z0-9-]+$/);
      expect(study.faq.length).toBeGreaterThanOrEqual(3);
      expect(study.sources.length).toBeGreaterThanOrEqual(2);
      expect(study.relatedToolSlugs.length).toBeGreaterThanOrEqual(2);
    }
  });
});
