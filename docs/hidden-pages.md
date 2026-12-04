# Hidden pages (noindex)

**Policy:** Prefer fixing thin, templated, doorway, broken, or unsourced pages. If a page still risks Google spam / low-value / AdSense “low value” flags after best-effort enrichment in this run, **hide** it—do not delete.

**How to hide (all required):**

1. Emit `<meta name="robots" content="noindex, nofollow">` (via page `robots` / tool|guide `indexable: false`).
2. Exclude the URL from the Astro sitemap filter (`astro.config.mjs`).
3. Remove internal links: homepage, hubs, related chips, body anchors, footer/nav, `llms.txt` / `llms-full.txt` Q→URL lines that point at it.
4. Keep AdSense / ads off that URL (no ad slots on noindexed thin surfaces).
5. **Do not** add `Disallow` in `robots.txt`—Google must crawl the page to see `noindex`.

**Genuine duplicates** still use a **301** to the canonical page (see `public/_redirects` + `src/lib/workerRedirect.ts`), not noindex.

## Currently hidden

| URL | Reason | Restore when |
|---|---|---|
| _(none yet)_ | — | — |

## Already excluded (intentional, not “policy hide”)

| URL | Robots | Notes |
|---|---|---|
| `/embed/<slug>/` | `noindex,follow` | Widget; canonical → calculator |
| `/privacy/`, `/terms/`, `/cookies/` | `noindex,follow` | Legal/preference; not in sitemap |
| `/404/` | — | Error |

## 301 merges (not hidden)

| From | To | Why |
|---|---|---|
| `/guides/how-much-mulch-do-i-need/` | `/calculators/mulch-calculator/` | Duplicate “how much mulch” quantity intent |
| `/guides/how-much-concrete-in-a-sonotube/` | `/calculators/sonotube-concrete-calculator/` | Crawled-not-indexed near-duplicate of Sonotube volume/bags calculator; footing intent stays on `/guides/sonotube-footing-and-depth/` |

## How to restore a hidden calculator/guide

1. Set `indexable: true` (or remove the flag) on the tool/guide registry entry.
2. Re-add reciprocal `relatedSlugs` / hub / homepage links and body anchors.
3. Confirm sitemap inclusion after `npm run build` (`npm run audit:indexing`).
4. Ensure body meets people-first bar (unique tables/examples/FAQ; no shared boilerplate; cited rates).
5. Remove the row from this file; note restore in `docs/GROWTH-STATUS.md` + PR.
6. After deploy: IndexNow + GSC URL Inspection → Request indexing.
