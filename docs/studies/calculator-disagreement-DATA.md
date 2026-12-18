# Competitor observation file — format for owner / assistant

**Study URL:** `/studies/concrete-calculators-compared/`  
**Code registry:** `src/data/studies.ts`  
**Live observations:** `src/data/studies/calculator-disagreement-observations.json` (merged 2026-11-29; `competitorDataStatus: complete`)

## Shipped

- Fixed scenarios + mathematically correct baseline volumes / bag counts
- Cited QUIKRETE 1101 + Sakrete High-Strength bag yields
- Verified competitor observations + exclusions (HD/Lowe’s 403, Vigoro TLS, Scotts/MG charts, Gardener’s 404)
- Page: methodology, comparison tables, spread, FAQ, cite block, schema, sitemap wiring

## Format (for future refreshes)

A JSON file at `src/data/studies/calculator-disagreement-observations.json` with **only real recorded runs**. If a calculator cannot be run, list it under `excluded` with a reason — do not invent numbers.

### Top-level shape

```json
{
  "studySlug": "concrete-calculators-compared",
  "collectedBy": "owner-assistant",
  "collectedAt": "2026-11-29",
  "observations": [ /* CompetitorObservation[] */ ],
  "excluded": [
    {
      "calculatorId": "example-id",
      "name": "Example Co",
      "url": "https://…",
      "reason": "Blocked by geo/CAPTCHA / widget would not calculate / no matching tool"
    }
  ]
}
```

### Each `observations[]` item (required fields)

| Field | Type | Notes |
|---|---|---|
| `calculatorId` | string | Must match an id in `studies[].calculators` (or add a new calculator object in the same PR) |
| `scenarioId` | string | One of: `slab_10x10x4`, `raised_bed_4x8x12`, `gravel_12x20x4`, `mulch_200_at_3` |
| `dateChecked` | `YYYY-MM-DD` | Day you recorded the output |
| `urlUsed` | string | Exact URL of the tool page used |
| `rawPrimaryOutput` | string | Exact primary figure(s) as shown (e.g. `"56 bags (80 lb)"`, `"1.23 cu yd"`) |
| `wasteFactorNoted` | string | e.g. `"none"`, `"10% added in UI"`, `"not shown"` |
| `roundingNoted` | string | e.g. `"ceil whole bags"`, `"prints 55.42 fractional"` |

### Optional numeric fields (fill when the UI shows them)

`volumeCuFt`, `volumeCuYd`, `bags40`, `bags60`, `bags80`, `bags2CuFt`, `bags3CuFt`, `bags05CuFt`, `tons`, `notes`

Use `null` when the tool does not show that unit. Prefer numbers parsed from the UI; keep the verbatim string in `rawPrimaryOutput`.

### Scenario entry checklist

**`slab_10x10x4`** — 10 ft × 10 ft × 4 in (or 100 sq ft at 4 in if the tool is area-only). Prefer **80 lb** bag output; also record 60 lb if shown.

**`raised_bed_4x8x12`** — 4 ft × 8 ft × **12 in** soil fill (not mulch). Record cu ft / cu yd / bags if shown.

**`gravel_12x20x4`** — 12 ft × 20 ft × 4 in. Record cu yd and tons if shown; note density if the page states one.

**`mulch_200_at_3`** — 200 sq ft at 3 in (or 20×10×3). Record cu yd and 2 / 3 cu ft bag counts if shown.

### Suggested calculators (add/remove as needed)

| id | Name | Start URL |
|---|---|---|
| `quikrete` | QUIKRETE | https://www.quikrete.com/calculator/main.asp |
| `sakrete` | Sakrete | https://www.sakrete.com/concrete-calculators/?calculator=slab-pour |
| `calculator-net` | Calculator.net | https://www.calculator.net/concrete-calculator.html (concrete/gravel/mulch only — **no** soil tool; do not link a soil path) |
| `inch-calculator` | Inch Calculator | https://www.inchcalculator.com/concrete-calculator/ (also gravel, mulch, and [soil](https://www.inchcalculator.com/soil-calculator/) tools on same site) |
| `omnicalculator` | Omni Calculator | https://www.omnicalculator.com/construction/concrete-slab |
| `homedepot` | The Home Depot | https://www.homedepot.com/calculator/mulch (+ concrete project calculator if present) |
| `lowes` | Lowe's | https://www.lowes.com/n/calculators/concrete-slabs-calculator (+ mulch/soil calculator) |
| `yardtally` | YardTally | https://getyardtally.com/calculators/concrete-calculator/ (and gravel / mulch / raised-bed tools) |

For multi-material brands (Inch Calculator, Home Depot, Lowe's, YardTally), submit **one observation per scenario** the tool can run (same `calculatorId`, different `scenarioId`).

### Fairness rules

- Leave non-scenario settings at page defaults unless noted in `notes`.
- Record waste / density / bag-size settings when the UI exposes them.
- Screenshot optional; not required for the merge if `rawPrimaryOutput` + URL + date are solid.
- Never copy numbers from another blog study — only from the live calculator.

### After you send the file

1. Agent merges observations into `src/data/studies.ts` (sets calculator `status` to `recorded` / `excluded`).
2. Sets `competitorDataStatus` → `complete`.
3. Fills comparison tables, spread stats, and key findings from real data only.
4. Then opens the PR.
