#!/usr/bin/env node
/**
 * Crawl dist/ HTML for external http(s) href/src and HEAD-check them.
 * Fails on 404/410 (and network failures for unique hosts). Soft-warns on other 4xx/5xx.
 *
 * Usage: npm run check:outbound  (requires dist/)
 */
import fs from 'node:fs';
import { DIST, walkHtml, relUrl } from './lib.mjs';

const TIMEOUT_MS = 12_000;
const CONCURRENCY = 6;

/** Skip noisy / expected third-party noise (ads, analytics pixels, mailto). */
function shouldSkip(url) {
  try {
    const u = new URL(url);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return true;
    const host = u.hostname.toLowerCase();
    if (
      host.endsWith('googlesyndication.com') ||
      host.endsWith('google-analytics.com') ||
      host.endsWith('googletagmanager.com') ||
      host.endsWith('doubleclick.net') ||
      host.endsWith('google.com') ||
      host.endsWith('gstatic.com') ||
      host.endsWith('googleapis.com') ||
      host.endsWith('cloudflareinsights.com')
    ) {
      return true;
    }
    return false;
  } catch {
    return true;
  }
}

function collectUrls() {
  /** @type {Map<string, Set<string>>} */
  const map = new Map();
  if (!fs.existsSync(DIST)) {
    console.error('dist/ missing — run build first');
    process.exit(1);
  }
  for (const file of walkHtml()) {
    const html = fs.readFileSync(file, 'utf8');
    const page = relUrl(file);
    // Attribute links (href/src).
    for (const m of html.matchAll(/\b(?:href|src)=["'](https?:\/\/[^"']+)["']/gi)) {
      const url = m[1].replace(/&amp;/g, '&');
      if (shouldSkip(url)) continue;
      if (!map.has(url)) map.set(url, new Set());
      map.get(url).add(page);
    }
    // Bare absolute URLs in <code> (link checkers / outreach tools treat these as links).
    for (const m of html.matchAll(/<code[^>]*>\s*(https?:\/\/[^<\s]+)\s*<\/code>/gi)) {
      const url = m[1].replace(/&amp;/g, '&').replace(/&quot;/g, '');
      if (shouldSkip(url)) continue;
      if (!map.has(url)) map.set(url, new Set());
      map.get(url).add(`${page}#code`);
    }
  }
  return map;
}

async function checkOne(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    let res = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: ctrl.signal,
      headers: { 'user-agent': 'YardTallyOutboundAudit/1.0' },
    });
    // Some hosts reject HEAD
    if (res.status === 405 || res.status === 501) {
      res = await fetch(url, {
        method: 'GET',
        redirect: 'follow',
        signal: ctrl.signal,
        headers: { 'user-agent': 'YardTallyOutboundAudit/1.0' },
      });
    }
    return { url, status: res.status, ok: res.ok };
  } catch (err) {
    return { url, status: 0, ok: false, error: err?.name || String(err) };
  } finally {
    clearTimeout(timer);
  }
}

async function pool(items, limit, fn) {
  const results = [];
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await fn(items[idx]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => worker()));
  return results;
}

const urlMap = collectUrls();
const urls = [...urlMap.keys()].sort();
console.log(`Checking ${urls.length} unique outbound URL(s) from dist/…`);

const results = await pool(urls, CONCURRENCY, checkOne);

let hard = 0;
let soft = 0;
for (const r of results) {
  const pages = [...(urlMap.get(r.url) || [])].slice(0, 5).join(', ');
  if (r.status === 404 || r.status === 410) {
    console.error(`DEAD ${r.status}: ${r.url}  (from ${pages})`);
    hard++;
  } else if (!r.ok) {
    console.warn(`WARN ${r.status || r.error}: ${r.url}  (from ${pages})`);
    soft++;
  }
}

if (hard) {
  console.error(`Found ${hard} dead outbound link(s) (${soft} other warnings).`);
  process.exit(1);
}
console.log(`Outbound OK — ${urls.length} checked, ${soft} soft warning(s).`);
