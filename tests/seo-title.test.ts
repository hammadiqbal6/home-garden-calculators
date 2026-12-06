import { describe, expect, it } from 'vitest';
import { formatPageTitle } from '../src/lib/seo';
import { siteConfig } from '../src/config/site';
import { tools } from '../src/data/tools';
import { guides } from '../src/data/guides';
import { studies } from '../src/data/studies';

const brand = siteConfig.name;

describe('formatPageTitle', () => {
  it('appends the brand suffix once', () => {
    expect(formatPageTitle('Contact Feedback & Bugs')).toBe(`Contact Feedback & Bugs | ${brand}`);
    expect(formatPageTitle(`Contact Feedback & Bugs | ${brand}`)).toBe(
      `Contact Feedback & Bugs | ${brand}`,
    );
  });

  it('strips brand from the title body so it is not duplicated', () => {
    expect(formatPageTitle(`Contact ${brand}`)).toBe(`Contact | ${brand}`);
    expect(formatPageTitle(`About ${brand} Calculators`)).toBe(`About Calculators | ${brand}`);
    expect(formatPageTitle(`How ${brand} Calculators Work`)).toBe(`How Calculators Work | ${brand}`);
  });

  it('keeps branded document titles within the owner ≤60 policy', () => {
    const samples = [
      'Contact Feedback & Bugs',
      'About the Calculators',
      'How the Calculators Work',
      'Original Calculator Studies',
      'Free Home & Garden Calculators (Concrete, Mulch)',
      ...tools.map((t) => t.title),
      ...guides.map((g) => g.title),
      ...studies.map((s) => s.title),
    ];
    for (const raw of samples) {
      const titled = formatPageTitle(raw);
      expect(titled.length, titled).toBeGreaterThanOrEqual(25);
      expect(titled.length, titled).toBeLessThanOrEqual(60);
      expect((titled.match(new RegExp(brand, 'gi')) || []).length, titled).toBe(1);
    }
  });
});
