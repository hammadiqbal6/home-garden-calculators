---
name: google-policy-check
description: Run the YardTally Google Search/AdSense stay-current check and pre-merge policy checklist before content, SEO, or ads changes.
---

# Google policy check (YardTally)

Use **before** content, SEO, structured-data, or AdSense-related changes, and again before opening/updating the PR.

Canonical brief: [`docs/google-policy-brief.md`](../../../docs/google-policy-brief.md) (date in the header). Hard rules summary: [`.cursor/rules/google-policies.mdc`](../../rules/google-policies.mdc) · [AGENTS.md](../../../AGENTS.md).

## 1. Stay current (mandatory)

Fetch / skim these for updates **newer than the brief date**. If anything material changed, update `docs/google-policy-brief.md` + `AGENTS.md` in the same PR (cite URL + date):

1. https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history
2. https://developers.google.com/search/updates
3. https://developers.google.com/search/docs/essentials/spam-policies (check “Last updated”)
4. https://developers.google.com/search/blog
5. https://developers.google.com/search/docs/ranking/stay-informed
6. https://developers.google.com/search/docs/fundamentals/creating-helpful-content
7. https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
8. https://developers.google.com/search/docs/appearance/structured-data/sd-policies
9. https://support.google.com/adsense/answer/48182 (check “Last updated”)
10. https://support.google.com/publisherpolicies/answer/10502938

Note in the PR description: what you checked and whether the brief needed an update. **Avoid large content ships during an active core/spam rollout.**

## 2. Pre-merge checklist (brief §7)

- [ ] Stay-current check done; brief/AGENTS updated if needed
- [ ] No scaled template / doorway / city-variant pages; no keyword stuffing or hidden text
- [ ] Every calculator still works; no button leads to an ad instead of the result
- [ ] Estimate disclaimer + cited sources on cost / rate / frost / coverage claims; no invented stats/authors/ratings
- [ ] Structured data matches visible content; no fake `aggregateRating`; BreadcrumbList matches trail; do not add FAQPage/HowTo for rich results
- [ ] AdSense snippet + `ads.txt` untouched unless owner asked; ads not next to inputs/buttons/nav
- [ ] No history/back-button manipulation; no new interstitials over content
- [ ] Canonical / 301 (no chains) / 404 / sitemap `lastmod` / internal links correct for any URL change
- [ ] Hidden pages (if any) use `noindex,nofollow`, are out of the sitemap and internal links, have ads off, are **not** `Disallow`’d in robots.txt, and are listed in `docs/hidden-pages.md`
- [ ] robots.txt still allows Googlebot, Bingbot, and listed AI crawlers; About / Contact / Privacy intact
- [ ] AI-search shape: answer-first, SSR formulas/tables, question H2s; `llms.txt` / IndexNow still coherent after content changes

## 3. Prefer fix → hide → 301

1. **Fix** thin/templated/overlapping pages with unique useful content when you can do a genuinely good job.
2. **Hide** (`noindex,nofollow` + sitemap/link removal + no ads) pages that would still risk spam/low-value flags—log restore steps in `docs/hidden-pages.md`.
3. **301** only for genuine duplicates (keep `_redirects` + `PATH_ALIAS_REDIRECTS` in sync).

## 4. PR description

Include a short **Google policy check** section: stay-current result, checklist confirmation, list of hidden pages / redirects, and that ads.txt / AdSense tags were not altered.
