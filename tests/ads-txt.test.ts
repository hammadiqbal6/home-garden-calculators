import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { needsTrailingSlashRedirect } from '../src/lib/workerRedirect';

/** IAB ads.txt Google AdSense authorized seller line (YardTally publisher). */
const EXPECTED_LINE =
  'google.com, pub-9917549241084882, DIRECT, f08c47fec0942fa0';

describe('public/ads.txt', () => {
  const adsTxtPath = path.join(process.cwd(), 'public', 'ads.txt');

  it('exists as a committed static file with the exact AdSense seller line', () => {
    expect(fs.existsSync(adsTxtPath)).toBe(true);
    const raw = fs.readFileSync(adsTxtPath);
    // No UTF-8 BOM (EF BB BF) — AdSense crawlers can reject BOM-prefixed files.
    expect(raw[0]).not.toBe(0xef);
    const body = raw.toString('utf8');
    const lines = body.replace(/\r\n/g, '\n').split('\n');
    // Exact authorized seller line; optional single trailing newline only.
    expect(lines[0]).toBe(EXPECTED_LINE);
    expect(lines.filter((l) => l.length > 0)).toEqual([EXPECTED_LINE]);
    expect(body.endsWith('\n')).toBe(true);
    expect(body.trimEnd()).toBe(EXPECTED_LINE);
  });

  it('is not trailing-slash redirected by the Worker (FILE_EXT .txt)', () => {
    expect(needsTrailingSlashRedirect('/ads.txt')).toBe(false);
  });
});
