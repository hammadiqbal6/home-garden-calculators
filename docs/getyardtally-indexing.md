# getyardtally.com — Google indexing report

Generated 2026-12-04 (PKT) from the Search Console URL Inspection API (property `sc-domain:getyardtally.com`), the live sitemap and 90-day Search Analytics page rows. Read-only; nothing was changed in Search Console.

## Sitemap

- Submitted: `https://getyardtally.com/sitemap-index.xml` (index → `sitemap-0.xml`), last submitted 2026-11-29 11:26 PKT, last downloaded 2026-12-03 22:38 PKT, 0 errors, 0 warnings, **72 URLs**.
- The sitemap API reports `indexed: 0` for every sitemap; Google no longer fills that field, so ignore it. The counts below come from inspecting each URL.

## Summary: 72 sitemap URLs inspected

| Coverage state | Count |
|---|---|
| Submitted and indexed | 57 |
| Discovered - currently not indexed | 12 |
| URL is unknown to Google | 2 |
| Crawled - currently not indexed | 1 |
| **Total** | **72** |

- robotsTxtState: all crawled URLs `ALLOWED`; none blocked by robots.txt.
- indexingState: every crawled sitemap URL is `INDEXING_ALLOWED`; no sitemap URL has `noindex`.
- pageFetchState: every crawled URL `SUCCESSFUL`; no 404, soft 404, 5xx or redirect inside the sitemap.
- Canonical mismatches: **none**. For every crawled sitemap URL, googleCanonical = userCanonical = the URL itself.
- Rich results: Breadcrumbs detected on 56 URLs, all verdict PASS, **0 errors or warnings**. ("Unnamed item" is how Google labels a BreadcrumbList, not an error.) The About page has a Person item ("Hammad Iqbal") with no rich-result type, which is fine (Person markup is not a rich-result feature by itself).
- Pages with no rich-results block: 16 (mostly the non-crawled URLs, plus the homepage).

## Non-indexed / problem sitemap URLs

| URL | Coverage state | Last crawl | Sitemap lastmod | Internal links in | Likely cause / fix |
|---|---|---|---|---|---|
| /calculators/concrete-steps-calculator/ | Discovered - currently not indexed | — | 2026-11-27 | 5 | Discovered but not crawled yet (no crawl date). Page is in the sitemap (lastmod 2026-11-27) and linked from 5 sitemap pages, returns 200 with a self-canonical and no noindex, so nothing is technically blocking it. Typical "crawl budget / quality threshold" deferral on a young site with many similar calculator pages. Only 5 internal links (weakest on the site) and overlaps other concrete calculators; add links from /hubs/concrete/ and concrete guides. Request indexing in URL Inspection after strengthening unique content. |
| /calculators/deck-footing-calculator/ | Discovered - currently not indexed | — | 2026-11-22 | 14 | Discovered but not crawled yet (no crawl date). Page is in the sitemap (lastmod 2026-11-22) and linked from 14 sitemap pages, returns 200 with a self-canonical and no noindex, so nothing is technically blocking it. Typical "crawl budget / quality threshold" deferral on a young site with many similar calculator pages. Overlaps /calculators/concrete-footing-calculator/ and /calculators/sonotube-concrete-calculator/. Request indexing in URL Inspection after strengthening unique content. |
| /calculators/deck-material-calculator/ | URL is unknown to Google | — | 2026-11-19 | 22 | Google has no record of this URL even though it is in the sitemap (lastmod Nov 19) and linked from 22 site pages. Sitemap was last read Dec 3; Google simply has not picked it up yet (low crawl demand for a young site). Request indexing in URL Inspection; keep strong internal links from /hubs/outdoor-structures/ and the deck guides. |
| /calculators/fence-calculator/ | Discovered - currently not indexed | — | 2026-11-22 | 12 | Discovered but not crawled yet (no crawl date). Page is in the sitemap (lastmod 2026-11-22) and linked from 12 sitemap pages, returns 200 with a self-canonical and no noindex, so nothing is technically blocking it. Typical "crawl budget / quality threshold" deferral on a young site with many similar calculator pages. Request indexing in URL Inspection after strengthening unique content. |
| /calculators/fertilizer-calculator/ | Discovered - currently not indexed | — | 2026-11-22 | 8 | Discovered but not crawled yet (no crawl date). Page is in the sitemap (lastmod 2026-11-22) and linked from 8 sitemap pages, returns 200 with a self-canonical and no noindex, so nothing is technically blocking it. Typical "crawl budget / quality threshold" deferral on a young site with many similar calculator pages. Overlaps /guides/fertilizer-nitrogen-per-1000-sq-ft/ (also not indexed). Request indexing in URL Inspection after strengthening unique content. |
| /calculators/gravel-calculator/ | Discovered - currently not indexed | — | 2026-11-22 | 19 | Discovered but not crawled yet (no crawl date). Page is in the sitemap (lastmod 2026-11-22) and linked from 19 sitemap pages, returns 200 with a self-canonical and no noindex, so nothing is technically blocking it. Typical "crawl budget / quality threshold" deferral on a young site with many similar calculator pages. Overlaps /calculators/french-drain-gravel-calculator/, /calculators/paver-base-calculator/ and /guides/gravel-types-for-driveways/. Request indexing in URL Inspection after strengthening unique content. |
| /calculators/mulch-calculator-circular-beds/ | Discovered - currently not indexed | — | 2026-11-25 | 6 | Discovered but not crawled yet (no crawl date). Page is in the sitemap (lastmod 2026-11-25) and linked from 6 sitemap pages, returns 200 with a self-canonical and no noindex, so nothing is technically blocking it. Typical "crawl budget / quality threshold" deferral on a young site with many similar calculator pages. Variant of /calculators/mulch-calculator/ (plus tree-rings variant): Google tends to defer near-duplicate variants; consider folding variants into the main mulch calculator as modes, or add distinct worked examples. Request indexing in URL Inspection after strengthening unique content. |
| /calculators/mulch-calculator-tree-rings/ | Discovered - currently not indexed | — | 2026-11-19 | 8 | Discovered but not crawled yet (no crawl date). Page is in the sitemap (lastmod 2026-11-19) and linked from 8 sitemap pages, returns 200 with a self-canonical and no noindex, so nothing is technically blocking it. Typical "crawl budget / quality threshold" deferral on a young site with many similar calculator pages. Variant of /calculators/mulch-calculator/; same near-duplicate risk as the circular-beds variant. Request indexing in URL Inspection after strengthening unique content. |
| /calculators/paint-calculator/ | Discovered - currently not indexed | — | 2026-11-29 | 8 | Discovered but not crawled yet (no crawl date). Page is in the sitemap (lastmod 2026-11-29) and linked from 8 sitemap pages, returns 200 with a self-canonical and no noindex, so nothing is technically blocking it. Typical "crawl budget / quality threshold" deferral on a young site with many similar calculator pages. Off-topic for a yard/garden site (interior paint) and lastmod Nov 29 (newest); topical fit is weak. Request indexing in URL Inspection after strengthening unique content. |
| /calculators/rebar-calculator/ | Discovered - currently not indexed | — | 2026-11-22 | 13 | Discovered but not crawled yet (no crawl date). Page is in the sitemap (lastmod 2026-11-22) and linked from 13 sitemap pages, returns 200 with a self-canonical and no noindex, so nothing is technically blocking it. Typical "crawl budget / quality threshold" deferral on a young site with many similar calculator pages. Request indexing in URL Inspection after strengthening unique content. |
| /calculators/retaining-wall-calculator/ | Discovered - currently not indexed | — | 2026-11-19 | 10 | Discovered but not crawled yet (no crawl date). Page is in the sitemap (lastmod 2026-11-19) and linked from 10 sitemap pages, returns 200 with a self-canonical and no noindex, so nothing is technically blocking it. Typical "crawl budget / quality threshold" deferral on a young site with many similar calculator pages. Overlaps /guides/retaining-wall-blocks-and-base/. Request indexing in URL Inspection after strengthening unique content. |
| /calculators/sod-calculator/ | Discovered - currently not indexed | — | 2026-11-25 | 5 | Discovered but not crawled yet (no crawl date). Page is in the sitemap (lastmod 2026-11-25) and linked from 5 sitemap pages, returns 200 with a self-canonical and no noindex, so nothing is technically blocking it. Typical "crawl budget / quality threshold" deferral on a young site with many similar calculator pages. Only 5 internal links; overlaps /calculators/grass-seed-calculator/; link from /hubs/lawn/ and lawn guides. Request indexing in URL Inspection after strengthening unique content. |
| /calculators/topsoil-calculator/ | URL is unknown to Google | — | 2026-11-19 | 20 | Same as above: unknown to Google despite sitemap entry (lastmod Nov 19) and 20 internal links. Request indexing; overlaps with /calculators/raised-bed-soil-calculator/ and /guides/topsoil-vs-garden-soil/, so make the intent distinct (area × depth → cubic yards/bags vs raised-bed mix). |
| /guides/fertilizer-nitrogen-per-1000-sq-ft/ | Discovered - currently not indexed | — | 2026-11-22 | 71 | Discovered but not crawled yet (no crawl date). Page is in the sitemap (lastmod 2026-11-22) and linked from 71 sitemap pages, returns 200 with a self-canonical and no noindex, so nothing is technically blocking it. Typical "crawl budget / quality threshold" deferral on a young site with many similar calculator pages. Linked from 71 pages (sitewide footer/nav), so discovery is not the problem; overlaps /calculators/fertilizer-calculator/. Request indexing in URL Inspection after strengthening unique content. |
| /guides/how-much-concrete-in-a-sonotube/ | Crawled - currently not indexed | 2026-11-18 02:51 PKT | 2026-11-19 | 20 | Google fetched it (Nov 18) and chose not to index. Strong overlap with /calculators/sonotube-concrete-calculator/ and /guides/sonotube-footing-and-depth/ (and /calculators/concrete-calculator-post-holes/, /guides/how-much-concrete-for-fence-posts/): near-duplicate intent, so Google sees little added value. Merge into one of the sonotube pages (301) or rewrite with clearly distinct content (e.g., worked tables by tube diameter × depth, bag counts), then request indexing. |

Every URL above returns HTTP 200 live, has a self-referencing canonical and no `noindex` (checked with curl on 2026-12-04).

## URLs known to Google that are NOT in the sitemap

From 90-day Search Analytics page rows plus inspection of http / www variants. Trailing-slash variants (`/about` → `/about/`) return a 308 to the slash version and `/index.html` returns 307 → `/`; none of them show up in Search Analytics.

| URL | Coverage state | indexingState | Fetch | Last crawl | googleCanonical | userCanonical | Assessment |
|---|---|---|---|---|---|---|---|
| http://getyardtally.com/ | Page with redirect | INDEXING_ALLOWED | SUCCESSFUL | 2026-12-02 04:25 PKT | http://getyardtally.com/ | https://getyardtally.com/ | Not in sitemap; was in referringUrls of the homepage. Expected for the http→https redirect. Google lists the http URL as its own canonical for this redirect entry, which is normal for a redirect source; the https homepage itself is indexed with matching canonicals. |
| https://www.getyardtally.com/ | Page with redirect | INDEXING_ALLOWED | SUCCESSFUL | 2026-12-01 02:18 PKT | https://getyardtally.com/ | https://getyardtally.com/ | Not in sitemap; 301 → https://getyardtally.com/. Correct, no action. |
| https://getyardtally.com/guides/how-much-mulch-do-i-need/ | Page with redirect | INDEXING_ALLOWED | SUCCESSFUL | 2026-11-30 20:03 PKT | https://getyardtally.com/calculators/mulch-calculator/ | https://getyardtally.com/calculators/mulch-calculator/ | Old guide URL, still got 1 impression in the last 90 days (pos 7). 301 → /calculators/mulch-calculator/. Correct consolidation; make sure no internal link still points at the old URL (none found in the crawl of sitemap pages). |
| https://getyardtally.com/privacy/ | Excluded by ‘noindex’ tag | BLOCKED_BY_META_TAG | SUCCESSFUL | 2026-11-30 21:18 PKT | https://getyardtally.com/privacy/ | https://getyardtally.com/privacy/ | Intentional `noindex, follow`; not in sitemap (correct). 2 impressions in 90 days from before the noindex. Fine to keep, but AdSense reviewers only need it reachable, not indexed. |
| https://getyardtally.com/terms/ | Excluded by ‘noindex’ tag | BLOCKED_BY_META_TAG | SUCCESSFUL | 2026-11-28 04:43 PKT | https://getyardtally.com/terms/ | https://getyardtally.com/terms/ | Intentional `noindex, follow`; not in sitemap (correct). |

Search Analytics (2026-09-05 → 2026-12-04, includes fresh data): 48 pages had impressions; all but the ones listed above are sitemap URLs. No duplicate, query-string or legacy URLs are getting impressions.

## Canonical mismatches

None among sitemap URLs. The only entries where googleCanonical differs from the inspected URL are redirect sources (http/www/old guide), and those are expected. For `http://getyardtally.com/` Google records googleCanonical = `http://getyardtally.com/` while userCanonical = `https://getyardtally.com/`; that is a leftover of the redirect entry, the https homepage is indexed with matching canonicals, so no action is needed.

## Recommended actions (in order)

1. **Merge or differentiate the sonotube cluster.** `/guides/how-much-concrete-in-a-sonotube/` is the only page Google crawled and then refused (quality/duplication signal). Fold it into `/calculators/sonotube-concrete-calculator/` or `/guides/sonotube-footing-and-depth/` with a 301, or rewrite it with clearly unique content.
2. **Reduce near-duplicate calculator variants.** The mulch variants (circular beds, tree rings), deck-footing vs concrete-footing vs sonotube, gravel vs french-drain-gravel vs paver-base, and topsoil vs raised-bed-soil compete with each other. Merge variants into modes of one calculator, or give each a distinct worked example, table and FAQ that the others lack.
3. **Strengthen internal links to the weakest pages** (`concrete-steps-calculator` and `sod-calculator` have only 5 links each). Link them from the matching hub (`/hubs/concrete/`, `/hubs/lawn/`) and from 2–3 relevant guides, using descriptive anchor text.
4. **Reconsider `/calculators/paint-calculator/`.** Interior paint is off-topic for a yard/garden site; either tie it to exterior use (fences, decks, sheds) or drop it from the sitemap.
5. **Request indexing** in Search Console URL Inspection (manual, about 10/day quota) for the 2 "unknown" URLs first (`deck-material-calculator`, `topsoil-calculator`), then the most important "Discovered" ones, once the content changes are deployed. The API cannot request indexing; it has to be done in the UI.
6. Keep updating `<lastmod>` only when content really changes, and resubmit the sitemap after the merges.

## Appendix: all sitemap URLs

| URL | Coverage state | Last crawl | Rich results |
|---|---|---|---|
| / | Submitted and indexed | 2026-12-02 04:25 PKT | — |
| /about/ | Submitted and indexed | 2026-11-28 20:18 PKT | Breadcrumbs; [PASS] |
| /calculators/ | Submitted and indexed | 2026-11-30 22:34 PKT | Breadcrumbs [PASS] |
| /calculators/asphalt-calculator/ | Submitted and indexed | 2026-12-02 06:55 PKT | Breadcrumbs [PASS] |
| /calculators/brick-calculator/ | Submitted and indexed | 2026-12-02 19:27 PKT | Breadcrumbs [PASS] |
| /calculators/concrete-calculator-post-holes/ | Submitted and indexed | 2026-11-28 05:18 PKT | Breadcrumbs [PASS] |
| /calculators/concrete-calculator/ | Submitted and indexed | 2026-12-01 09:29 PKT | Breadcrumbs [PASS] |
| /calculators/concrete-footing-calculator/ | Submitted and indexed | 2026-11-27 18:21 PKT | Breadcrumbs [PASS] |
| /calculators/concrete-slab-cost-calculator/ | Submitted and indexed | 2026-11-29 13:48 PKT | Breadcrumbs [PASS] |
| /calculators/concrete-steps-calculator/ | Discovered - currently not indexed | — | — |
| /calculators/deck-footing-calculator/ | Discovered - currently not indexed | — | — |
| /calculators/deck-material-calculator/ | URL is unknown to Google | — | — |
| /calculators/fence-calculator/ | Discovered - currently not indexed | — | — |
| /calculators/fertilizer-calculator/ | Discovered - currently not indexed | — | — |
| /calculators/french-drain-gravel-calculator/ | Submitted and indexed | 2026-12-02 10:40 PKT | Breadcrumbs [PASS] |
| /calculators/grass-seed-calculator/ | Submitted and indexed | 2026-12-04 15:34 PKT | Breadcrumbs [PASS] |
| /calculators/gravel-calculator/ | Discovered - currently not indexed | — | — |
| /calculators/lumber-calculator/ | Submitted and indexed | 2026-12-02 18:12 PKT | Breadcrumbs [PASS] |
| /calculators/mulch-calculator-circular-beds/ | Discovered - currently not indexed | — | — |
| /calculators/mulch-calculator-tree-rings/ | Discovered - currently not indexed | — | — |
| /calculators/mulch-calculator/ | Submitted and indexed | 2026-11-30 20:03 PKT | Breadcrumbs [PASS] |
| /calculators/paint-calculator/ | Discovered - currently not indexed | — | — |
| /calculators/paver-base-calculator/ | Submitted and indexed | 2026-12-04 06:59 PKT | Breadcrumbs [PASS] |
| /calculators/paver-calculator/ | Submitted and indexed | 2026-11-08 13:44 PKT | Breadcrumbs [PASS] |
| /calculators/raised-bed-soil-calculator/ | Submitted and indexed | 2026-12-04 15:58 PKT | Breadcrumbs [PASS] |
| /calculators/rebar-calculator/ | Discovered - currently not indexed | — | — |
| /calculators/retaining-wall-calculator/ | Discovered - currently not indexed | — | — |
| /calculators/roof-pitch-calculator/ | Submitted and indexed | 2026-11-08 12:15 PKT | Breadcrumbs [PASS] |
| /calculators/roofing-shingles-calculator/ | Submitted and indexed | 2026-11-08 11:15 PKT | Breadcrumbs [PASS] |
| /calculators/sand-calculator/ | Submitted and indexed | 2026-12-04 14:19 PKT | Breadcrumbs [PASS] |
| /calculators/shed-materials-calculator/ | Submitted and indexed | 2026-12-02 01:55 PKT | Breadcrumbs [PASS] |
| /calculators/sod-calculator/ | Discovered - currently not indexed | — | — |
| /calculators/sonotube-concrete-calculator/ | Submitted and indexed | 2026-11-29 11:18 PKT | Breadcrumbs [PASS] |
| /calculators/topsoil-calculator/ | URL is unknown to Google | — | — |
| /contact/ | Submitted and indexed | 2026-12-01 07:46 PKT | Breadcrumbs [PASS] |
| /guides/ | Submitted and indexed | 2026-11-29 06:18 PKT | Breadcrumbs [PASS] |
| /guides/concrete-for-10x10-slab/ | Submitted and indexed | 2026-11-28 07:48 PKT | Breadcrumbs [PASS] |
| /guides/concrete-slab-thickness/ | Submitted and indexed | 2026-11-28 22:48 PKT | Breadcrumbs [PASS] |
| /guides/deck-material-list-10x10/ | Submitted and indexed | 2026-12-01 20:55 PKT | Breadcrumbs [PASS] |
| /guides/deck-material-list-12x12/ | Submitted and indexed | 2026-11-29 16:44 PKT | Breadcrumbs [PASS] |
| /guides/deck-material-list-12x16/ | Submitted and indexed | 2026-11-29 12:46 PKT | Breadcrumbs [PASS] |
| /guides/deck-material-list-12x20/ | Submitted and indexed | 2026-11-29 17:19 PKT | Breadcrumbs [PASS] |
| /guides/deck-material-list-16x16/ | Submitted and indexed | 2026-12-01 09:48 PKT | Breadcrumbs [PASS] |
| /guides/deck-material-list-16x24/ | Submitted and indexed | 2026-11-29 16:18 PKT | Breadcrumbs [PASS] |
| /guides/fertilizer-nitrogen-per-1000-sq-ft/ | Discovered - currently not indexed | — | — |
| /guides/grass-seed-per-sq-ft/ | Submitted and indexed | 2026-12-03 23:28 PKT | Breadcrumbs [PASS] |
| /guides/gravel-types-for-driveways/ | Submitted and indexed | 2026-11-29 03:48 PKT | Breadcrumbs [PASS] |
| /guides/how-many-bags-of-concrete/ | Submitted and indexed | 2026-12-02 03:43 PKT | Breadcrumbs [PASS] |
| /guides/how-much-concrete-do-i-need/ | Submitted and indexed | 2026-11-28 12:09 PKT | Breadcrumbs [PASS] |
| /guides/how-much-concrete-for-fence-posts/ | Submitted and indexed | 2026-12-03 01:27 PKT | Breadcrumbs [PASS] |
| /guides/how-much-concrete-in-a-sonotube/ | Crawled - currently not indexed | 2026-11-18 02:51 PKT | — |
| /guides/how-much-paint-for-a-room/ | Submitted and indexed | 2026-11-30 23:49 PKT | Breadcrumbs [PASS] |
| /guides/how-to-estimate-roofing-shingles/ | Submitted and indexed | 2026-12-01 06:31 PKT | Breadcrumbs [PASS] |
| /guides/how-to-measure-roof-pitch/ | Submitted and indexed | 2026-12-01 18:25 PKT | Breadcrumbs [PASS] |
| /guides/lumber-weight-chart/ | Submitted and indexed | 2026-11-29 18:08 PKT | Breadcrumbs [PASS] |
| /guides/mulch-depth-guide/ | Submitted and indexed | 2026-11-27 01:12 PKT | Breadcrumbs [PASS] |
| /guides/mulch-for-common-garden-beds/ | Submitted and indexed | 2026-12-01 21:33 PKT | Breadcrumbs [PASS] |
| /guides/paver-base-gravel-and-sand-depth/ | Submitted and indexed | 2026-11-28 13:24 PKT | Breadcrumbs [PASS] |
| /guides/raised-bed-soil-mix-3x6/ | Submitted and indexed | 2026-12-01 02:03 PKT | Breadcrumbs [PASS] |
| /guides/raised-bed-soil-mix-4x4/ | Submitted and indexed | 2026-12-01 04:48 PKT | Breadcrumbs [PASS] |
| /guides/raised-bed-soil-mix-4x8/ | Submitted and indexed | 2026-12-02 05:43 PKT | Breadcrumbs [PASS] |
| /guides/raised-bed-soil-mix-4x12/ | Submitted and indexed | 2026-12-01 00:11 PKT | Breadcrumbs [PASS] |
| /guides/retaining-wall-blocks-and-base/ | Submitted and indexed | 2026-12-04 14:57 PKT | Breadcrumbs [PASS] |
| /guides/sonotube-footing-and-depth/ | Submitted and indexed | 2026-11-30 18:48 PKT | Breadcrumbs [PASS] |
| /guides/topsoil-vs-garden-soil/ | Submitted and indexed | 2026-11-27 11:50 PKT | Breadcrumbs [PASS] |
| /hubs/concrete/ | Submitted and indexed | 2026-12-01 07:18 PKT | Breadcrumbs [PASS] |
| /hubs/landscape/ | Submitted and indexed | 2026-11-28 05:58 PKT | Breadcrumbs [PASS] |
| /hubs/lawn/ | Submitted and indexed | 2026-11-27 10:23 PKT | Breadcrumbs [PASS] |
| /hubs/outdoor-structures/ | Submitted and indexed | 2026-11-28 00:18 PKT | Breadcrumbs [PASS] |
| /methodology/ | Submitted and indexed | 2026-12-02 04:28 PKT | Breadcrumbs [PASS] |
| /studies/ | Submitted and indexed | 2026-11-30 17:33 PKT | Breadcrumbs [PASS] |
| /studies/concrete-calculators-compared/ | Submitted and indexed | 2026-11-30 20:12 PKT | Breadcrumbs [PASS] |
