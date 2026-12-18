# SEO / policy issue log (YardTally)

Living log of recurring issue types found in audits. Update in the **same PR** when you find or fix items. Cross-check [docs/google-policy-brief.md](google-policy-brief.md), [docs/KEYWORD-MAP.md](KEYWORD-MAP.md), [docs/GROWTH-STATUS.md](GROWTH-STATUS.md), [docs/hidden-pages.md](hidden-pages.md).

**Last audit pass started:** 2026-12-04 (GSC Nov 5–Dec 4 2026: ~5 clicks, ~1,491 impressions, avg pos ~46.7).  
**Full URL Inspection dump:** [docs/getyardtally-indexing.md](getyardtally-indexing.md) (72 sitemap URLs: 57 indexed, 12 discovered-not-indexed, 2 unknown, 1 crawled-not-indexed).

## Recurring issue types (checklist for future work)

Copy into PR thinking before shipping content/SEO:

1. [ ] **Thin / templated calculator bodies** — shared Load-out / unit-toggle / “I'd rather overshoot” boilerplate; bodies ≪ richer siblings; fix with unique examples/tables/FAQs or hide.
2. [ ] **Keyword cannibalization** — two URLs fighting one primary; fix titles/H1/meta/`related*`/301 per KEYWORD-MAP.
3. [ ] **Weak answer-first / AI-quotable passages** — missing direct numeric lead, question H2s, SSR tables.
4. [ ] **Trust gaps** — missing methodology link, last-reviewed tied to real edits, estimate disclaimer, cited sources for costs/frost/coverage.
5. [ ] **Indexing gaps** — URL missing from sitemap, orphan (few inbound links), wrong canonical, accidental noindex, or GSC “Discovered not indexed”.
6. [ ] **Structured data mismatch** — BreadcrumbList ≠ visible trail; FAQ/HowTo schema without on-page content; invented ratings (never).
7. [ ] **Ads / AdSense risk** — ads near inputs/buttons; ads on thin/noindex surfaces; ads.txt / tag edits without owner ask.
8. [ ] **Hidden-page hygiene** — noindex pages still linked or still in sitemap; or Disallow’d in robots.txt (wrong).
9. [ ] **GSC Validate fix misuse** — intentional **Page with redirect** / **Excluded by noindex** buckets must **not** be “validated”; Google re-crawls, still sees redirects/noindex, and emails “Some fixes failed”.

---

## Findings (2026-12-04)

### 1. Thin / near-duplicate templated calculators

| Pages affected (body word count band) | Issue | Fix (this PR / follow-up) |
|---|---|---|
| P0 GSC not-indexed callouts: `paint-calculator`, `gravel-calculator`, `fence-calculator`, `fertilizer-calculator` (~400–570 body words) | Short + shared endings | Enrich unique examples/tables/FAQs; strip shared boilerplate |
| Bulk cluster: `sand`, `topsoil`, `paver`, `raised-bed`, `grass-seed`, `retaining-wall`, `deck-material`, `roof-pitch`, tree-ring/circular mulch, sod, paver-base, post-holes, shed, asphalt, brick, rebar, shingles | High jaccard similarity / shared Load-out checklist | Enrich or **hide** if still below people-first bar after best effort — see `hidden-pages.md` |
| Relatively richer: `concrete-slab-cost-calculator`, `mulch-calculator`, `sonotube-concrete-calculator`, `concrete-calculator` | Still under ~1,900 words but more unique tables | Spot-improve; slab-cost needs cited US $/yd + $/sq ft ranges near top |

### 2. Keyword cannibalization / intent overlap

| Cluster | Pages | Status |
|---|---|---|
| Mulch quantity “how much do I need” | Guide slug vs `/calculators/mulch-calculator/` | **301 already** → calculator; depth stays on `/guides/mulch-depth-guide/` |
| Paint gallons / coverage | `/calculators/paint-calculator/` vs `/guides/how-much-paint-for-a-room/` | Differentiate: tool = interactive gallons; guide retitle toward “how many gallons of paint do I need” + coverage table at top |
| Lumber board feet vs weight chart | `/calculators/lumber-calculator/` vs `/guides/lumber-weight-chart/` | Rename tool → “Lumber Weight & Board Feet Calculator”; chart keeps per-foot tables |
| Slab volume vs slab cost | concrete-calculator vs concrete-slab-cost-calculator | Keep separate; cost page cites typical US ranges as labeled ranges, user quote still drives math |
| Sonotube volume vs footing/depth | sonotube calculator vs `sonotube-footing-and-depth` + volume guide | Bidirectional links; frost-depth-by-region table on footing guide (confirm local code) |
| Deck material list size variants | 10×10 / 12×12 / 12×16 / 12×20 / 16×16 / 16×24 guides | Intentional sized takeoffs—watch for template sameness; enrich only if unique numbers |
| Raised-bed mix size variants | 4×4 / 3×6 / 4×8 / 4×12 | Same—unique volumes required |

### 3. Trust signals

| Gap | Pages | Fix |
|---|---|---|
| Methodology page exists | `/methodology/` | Expand missing calculator links + estimate/cost citation policy; changelog for this PR |
| Visible last updated | Tools TrustBlock + guides byline already | Bump `dateModified` only on real edits |
| Estimate disclaimer | Structural tools have planning note; cost page needs stronger cited-range disclaimer | Add cost-specific disclaimer + sources |
| About page | `/about/` | Strengthen how/why; no invented credentials; owner TODO if bio still thin |
| Unsourced cost/frost claims | Risk on slab-cost + sonotube guide | Cite Concrete Network / IRC jurisdiction rule; label typical ranges |

### 4. Indexing gaps (from URL Inspection 2026-12-04)

| URL | State | Fix in this PR |
|---|---|---|
| concrete-steps, deck-footing, fence, fertilizer, gravel, paint, rebar, retaining-wall, sod, mulch-circular, mulch-tree-rings | Discovered – not indexed | Unique bodies enriched; hub/home/guide inbound links strengthened; `dateModified` 2026-12-04 |
| deck-material, topsoil | Unknown to Google | Same enrichment + homepage popular links; request indexing after deploy |
| `/guides/how-much-concrete-in-a-sonotube/` | Crawled – not indexed | **301 →** `/calculators/sonotube-concrete-calculator/`; removed from guides registry/sitemap |
| `/guides/fertilizer-nitrogen-per-1000-sq-ft/` | Discovered – not indexed | Retitled toward N-P-K label math vs calculator area takeoff |
| Paint calculator topical fit | Off-topic risk | Kept; reframed as fence/deck/shed + rooms under outdoor hub (not hidden) |
| Sitemap filter | — | `indexable: false` wired for future policy hides; embeds/privacy/terms/cookies still excluded |
| Mulch quantity guide | Redirect | Already 301 → mulch calculator |

### 5. Structured data

| Item | Status | Action |
|---|---|---|
| BreadcrumbList | Present on tools/guides; must match visible crumbs | Audit names vs `tool.name` / hub |
| WebApplication + Offer price 0 | Used (not SoftwareApplication+fake ratings) | Keep; never add aggregateRating without real reviews |
| FAQPage / HowTo JSON-LD | Still emitted when FAQ/steps on-page; **Google rich results deprecated** | Do not add for ranking; optional remove later; visible FAQ/steps stay |
| Organization / WebSite / Person | Home graph; sameAs only real profiles | Keep |

### 6. AI search readiness

| Item | Status |
|---|---|
| Answer-first SSR | Present on tools/guides; strengthen where thin |
| `/llms.txt`, `/llms-full.txt`, `/.well-known/llms.txt` | Present (Google ignores; keep for other AI tools) |
| robots.txt AI bots | Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot/User, Applebot, GPTBot, Google-Extended allowed |
| IndexNow | Key file + post-deploy ping via Workers Builds (`wrangler deploy && node scripts/indexnow.mjs`) |
| Sitemap lastmod | From real `dateModified` |

### 7. Ads

| Item | Rule |
|---|---|
| `ads.txt` / AdSense tag | **Do not alter** in this work |
| Ads on hidden/thin pages | Keep ads off noindexed hidden surfaces |

---

## Owner TODOs (not inventable in-repo)

- Add richer real author bio / optional professional profiles to About when available (do **not** invent credentials).
- After deploy: IndexNow (hook) + GSC Request indexing for changed **indexable** URLs; Inspect redirect **sources** only to refresh Google’s 301 record — **do not** Validate fix on intentional redirect/noindex buckets.
- Paste full GSC indexing-status CSV when available to refine hide vs fix list.
