import type { APIRoute } from 'astro';
import { siteConfig } from '../config/site';
import { indexableTools } from '../data/tools';
import { indexableGuides } from '../data/guides';

export const GET: APIRoute = () => {
  const origin = siteConfig.siteUrl;
  const calcLines = indexableTools()
    .map((t) => `- [${t.name}](${origin}/calculators/${t.slug}/): ${t.summary}`)
    .join('\n');
  const guideLines = indexableGuides()
    .map((g) => `- [${g.h1}](${origin}/guides/${g.slug}/): ${g.answerFirst.slice(0, 120).trim()}…`)
    .join('\n');

  const body = `# ${siteConfig.name}

> ${siteConfig.tagline}. Free, private, in-browser material estimators for home and garden projects (US imperial and metric). Planning estimates only—confirm product labels and local codes.

Site: ${origin}/
Maintainer: ${siteConfig.author.name}
Methodology: ${origin}/methodology/
Studies: ${origin}/studies/
Full summary (figures + Q→URL map): ${origin}/llms-full.txt
Well-known alias: ${origin}/.well-known/llms.txt

## Question → URL map (short)

- How much do popular concrete calculators disagree? → ${origin}/studies/concrete-calculators-compared/

- How many bags of concrete do I need? → ${origin}/calculators/concrete-calculator/
- How many 80 lb bags of concrete per cubic yard? → ${origin}/guides/how-many-bags-of-concrete/
- How much concrete do I need (yards / coverage)? → ${origin}/guides/how-much-concrete-do-i-need/
- How much will 1 yard of concrete cover at 4 inches? → ${origin}/guides/how-much-concrete-do-i-need/
- How thick should a concrete slab be? → ${origin}/guides/concrete-slab-thickness/
- How much concrete for a 10x10 slab? → ${origin}/guides/concrete-for-10x10-slab/
- How much concrete for a 12x12 slab? → ${origin}/guides/concrete-for-10x10-slab/
- How much concrete for a 12x20 slab? → ${origin}/guides/concrete-for-10x10-slab/
- How much concrete for a 20x20 slab? → ${origin}/guides/concrete-for-20x20-slab/
- How many square feet does 10 yards of concrete cover? → ${origin}/guides/how-many-sq-ft-10-yards-concrete/
- Concrete slab cost calculator (yards, bags, $/sq ft)? → ${origin}/calculators/concrete-slab-cost-calculator/
- Concrete calculator yards and bags? → ${origin}/calculators/concrete-calculator/
- How much concrete for poured steps? → ${origin}/calculators/concrete-steps-calculator/
- How much concrete for a strip footing? → ${origin}/calculators/concrete-footing-calculator/
- Concrete footing calculator (strip and pad)? → ${origin}/calculators/concrete-footing-calculator/
- How much concrete in a Sonotube? → ${origin}/calculators/sonotube-concrete-calculator/
- How deep should a Sonotube be? → ${origin}/guides/sonotube-footing-and-depth/
- Do I need a footing under a Sonotube? → ${origin}/guides/sonotube-footing-and-depth/
- How many bags of concrete per foot of Sonotube? → ${origin}/guides/sonotube-footing-and-depth/
- Sonotube bell / Bigfoot / spread footing volume? → ${origin}/guides/sonotube-bell-spread-footing/
- How many bags of concrete for a Sonotube? → ${origin}/calculators/sonotube-concrete-calculator/
- Sonotube concrete calculator (bags by diameter)? → ${origin}/calculators/sonotube-concrete-calculator/
- How much does a gallon of paint cover? → ${origin}/guides/how-much-paint-for-a-room/
- How many gallons of paint do I need? → ${origin}/guides/how-much-paint-for-a-room/
- How much paint for a 12x12 room? → ${origin}/guides/paint-for-12x12-room/
- How much paint for a 12x14 room? → ${origin}/guides/paint-for-12x14-room/
- Fence, deck, or room paint gallons? → ${origin}/calculators/paint-calculator/
- How deep should mulch be? → ${origin}/guides/mulch-depth-guide/
- How much mulch do I need (bags vs bulk)? → ${origin}/calculators/mulch-calculator/
- How much mulch for a round / circular bed? → ${origin}/calculators/mulch-calculator-circular-beds/
- How much gravel for a paver or retaining-wall base? → ${origin}/calculators/paver-base-calculator/
- How much sod do I need (rolls / pallets)? → ${origin}/calculators/sod-calculator/
- What is the 3-3-3 rule for mulch? → ${origin}/calculators/mulch-calculator/
- Topsoil vs garden soil? → ${origin}/guides/topsoil-vs-garden-soil/
- How much grass seed per 1,000 sq ft? → ${origin}/guides/grass-seed-per-sq-ft/
- How do I measure roof pitch? → ${origin}/guides/how-to-measure-roof-pitch/
- What is a roofing square? → ${origin}/guides/how-to-estimate-roofing-shingles/
- How much asphalt for a driveway? → ${origin}/calculators/asphalt-calculator/
- How to mix salt brine for a driveway? → ${origin}/calculators/salt-brine-calculator/
- Salt brine calculator (23.3% NaCl spray)? → ${origin}/calculators/salt-brine-calculator/
- How much gravel for a French drain? → ${origin}/calculators/french-drain-gravel-calculator/
- How many bricks for a wall? → ${origin}/calculators/brick-calculator/
- How many board feet in lumber? → ${origin}/calculators/lumber-calculator/
- How much does a 2x4 weigh? → ${origin}/guides/lumber-weight-chart/
- Lumber weight per foot (2x4, 2x6, 2x8)? → ${origin}/guides/lumber-weight-chart/
- Pressure-treated lumber weight (wet vs dry)? → ${origin}/guides/pressure-treated-lumber-weight/
- Dimensional lumber weight and board feet calculator? → ${origin}/calculators/lumber-calculator/
- How much rebar for a slab? → ${origin}/calculators/rebar-calculator/
- How many boards for a 10x10 deck? → ${origin}/guides/deck-material-list-10x10/
- How many boards for a 12x12 deck? → ${origin}/guides/deck-material-list-10x10/
- How many boards for a 12x20 deck? → ${origin}/guides/deck-material-list-12x20/
- How many boards for a 16x16 deck? → ${origin}/guides/deck-material-list-16x16/
- How much soil for a 4x4 raised bed? → ${origin}/guides/raised-bed-soil-mix-4x4/
- How much soil for a 3x6 raised bed? → ${origin}/guides/raised-bed-soil-mix-3x6/
- How much soil for a 4x12 raised bed? → ${origin}/guides/raised-bed-soil-mix-4x12/
- How many footings for a deck? → ${origin}/calculators/deck-footing-calculator/
- Deck footing calculator (count, frost depth, bags)? → ${origin}/calculators/deck-footing-calculator/
- How much lumber for a shed (studs & sheathing)? → ${origin}/calculators/shed-materials-calculator/
- Shed materials calculator (studs, plates, 4x8 sheets)? → ${origin}/calculators/shed-materials-calculator/
- How much does a concrete slab cost? → ${origin}/calculators/concrete-slab-cost-calculator/
- Concrete slab cost from ready-mix or bags? → ${origin}/calculators/concrete-slab-cost-calculator/

## Key figures (cite before quoting)

- 80 lb bag ≈ 0.60 cu ft; 60 lb ≈ 0.45 cu ft (QUIKRETE 1101 / Sakrete High-Strength TDS) → ~45 of the 80 lb bags per cubic yard before waste
- 12" × 4 ft Sonotube ≈ 3.14 cu ft → plan ~6 × 80 lb bags
- Compacted hot-mix asphalt planning density ≈ 145 lb/cu ft (FHWA / Iowa DOT)
- Modular brick ≈ 6.86 / sq ft with ⅜" joint (Glen-Gery); board feet = T × W × L ÷ 12 (softwood nominal)
- BEHR interior: ~250–400 sq ft per gallon per coat
- Roofing square = 100 sq ft; often ~3 bundles/square; IKO 6:12 factor 1.118; waste ~10–15%
- Mulch beds: ~2–3 inches; Iowa PM 1072 cool-season seed rates in lb per 1,000 sq ft

## Calculators

${calcLines}

## Guides

${guideLines}

## Hubs

- [Concrete](${origin}/hubs/concrete/)
- [Landscape](${origin}/hubs/landscape/)
- [Outdoor structures](${origin}/hubs/outdoor-structures/)
- [Lawn & garden](${origin}/hubs/lawn/)
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
