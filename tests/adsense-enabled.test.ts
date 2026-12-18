import { describe, expect, it } from 'vitest';
import { DEFAULT_ADSENSE_SCRIPT_ALLOWED } from '../src/config/siteDefaults.mjs';
import { siteConfig } from '../src/config/site';

describe('AdSense script gate', () => {
  it('keeps DEFAULT_ADSENSE_SCRIPT_ALLOWED false until post-approval flip', () => {
    expect(DEFAULT_ADSENSE_SCRIPT_ALLOWED).toBe(false);
  });

  it('does not enable AdSense when the repo kill switch is off', () => {
    // Even if Workers Builds has PUBLIC_ADSENSE_ENABLED=true, siteConfig must stay off
    // while DEFAULT_ADSENSE_SCRIPT_ALLOWED is false.
    expect(siteConfig.adsense.enabled).toBe(false);
  });
});
