import { siteConfig } from '../config/site';
import { guideBodies } from './guideBodies';
import { guideFaqs, type GuideFaq } from './guideFaqs';

export interface GuideDefinition {
  slug: string;
  title: string;
  description: string;
  h1: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  answerFirst: string;
  relatedToolSlugs: string[];
  relatedGuideSlugs: string[];
  datePublished: string;
  dateModified: string;
  bodyHtml: string;
  faq: GuideFaq[];
  /**
   * When false, page is policy-hidden: robots noindex,nofollow; excluded from sitemap
   * and internal discovery surfaces; ads suppressed. Still crawlable (no robots.txt Disallow).
   * Default true. See docs/hidden-pages.md.
   */
  indexable?: boolean;
}

const UPDATED = siteConfig.contentUpdated;

function g(
  partial: Omit<GuideDefinition, 'bodyHtml' | 'faq' | 'dateModified'> & {
    dateModified?: string;
  },
): GuideDefinition {
  const bodyHtml = guideBodies[partial.slug];
  const faq = guideFaqs[partial.slug];
  if (!bodyHtml) throw new Error(`Missing guideBodies for ${partial.slug}`);
  if (!faq) throw new Error(`Missing guideFaqs for ${partial.slug}`);
  return {
    ...partial,
    dateModified: partial.dateModified ?? UPDATED,
    bodyHtml,
    faq,
  };
}

export const guides: GuideDefinition[] = [
  g({
    slug: 'how-much-concrete-for-fence-posts',
    title: 'How Much Concrete for a Fence Post? Bags',
    description:
      'How much concrete for a fence post by hole diameter and depth. Bag charts for 4×4 and 6×6 posts, frost tips, and a free post-hole calculator.',
    h1: 'How Much Concrete for a Fence Post? Bags',
    primaryKeyword: 'how much concrete for fence posts',
    secondaryKeywords: ['concrete per fence post', 'bags of concrete for fence posts'],
    answerFirst:
      'Most residential fence posts need about one to three 60–80 lb bags of concrete each, depending on hole diameter and depth. An 8-inch-wide, 2-foot-deep hole holds roughly 0.70 cubic feet—about two bags of standard mix after waste. Multiply by your post count, and dig below the local frost line.',
    relatedToolSlugs: [
      'concrete-calculator-post-holes',
      'fence-calculator',
      'sonotube-concrete-calculator',
      'concrete-calculator',
    ],
    relatedGuideSlugs: [
      'how-many-bags-of-concrete',
      'concrete-for-10x10-slab',
          ],
    datePublished: '2026-10-19',
    dateModified: '2026-11-19',
  }),
  g({
    slug: 'mulch-depth-guide',
    title: 'Mulch Depth: 2–3 Inches for Beds & Trees',
    description:
      'How deep should mulch be? Most beds need 2–3 inches (not 4+). Tree rings keep a bare trunk collar. Coverage table + free mulch calculator for bags and yards.',
    h1: 'Mulch Depth: 2–3 Inches for Beds & Trees',
    primaryKeyword: 'mulch depth',
    secondaryKeywords: [
      'how deep should mulch be',
      'mulch depth for gardens',
      'mulch depth for flower beds',
    ],
    answerFirst:
      'Most flower beds and garden plantings do well with about 2–3 inches of organic mulch. Mississippi State Extension says pull mulch 2–3 inches back from trunks. UF/IFAS Florida-Friendly guidance targets about 3 inches and warns against deeper beds. Clemson lists 2–3 inches for many wood and bark mulches. Measure existing depth, then use the mulch calculator for bags and yards.',
    relatedToolSlugs: [
      'mulch-calculator',
      'mulch-calculator-circular-beds',
      'mulch-calculator-tree-rings',
      'topsoil-calculator',
    ],
    relatedGuideSlugs: [
      'mulch-for-common-garden-beds',
      'topsoil-vs-garden-soil',
      'raised-bed-soil-mix-4x8',
      'raised-bed-soil-mix-4x4',
      'raised-bed-soil-mix-4x12',
    ],
    datePublished: '2026-10-19',
    dateModified: '2026-12-09',
  }),
  g({
    slug: 'how-many-bags-of-concrete',
    title: 'How Many Bags of Concrete Per Yard? Chart',
    description:
      'How many bags of concrete per cubic yard for 40, 60, and 80 lb mixes. Chart bag counts for slabs, posts, and Sonotubes with standard yields.',
    h1: 'How Many Bags of Concrete Per Yard? Chart',
    primaryKeyword: 'how many bags of concrete do I need',
    secondaryKeywords: ['80 lb bags of concrete per yard', 'concrete bag calculator'],
    answerFirst:
      'An 80 lb bag yields about 0.60 cu ft; you need roughly 45 bags per cubic yard before waste. Divide your project volume in cubic feet by the bag yield (about 0.30 / 0.45 / 0.60 for 40 / 60 / 80 lb), then round up. For pours larger than about one yard, ready-mix is usually more practical.',
    relatedToolSlugs: [
      'concrete-calculator',
      'concrete-steps-calculator',
      'concrete-slab-cost-calculator',
      'concrete-calculator-post-holes',
      'sonotube-concrete-calculator',
      'rebar-calculator',
    ],
    relatedGuideSlugs: [
      'how-much-concrete-do-i-need',
      'concrete-slab-thickness',
      'how-much-concrete-for-fence-posts',
      'concrete-for-10x10-slab',
      'sonotube-footing-and-depth',
    ],
    datePublished: '2026-10-19',
    dateModified: '2026-12-04',
  }),
  g({
    slug: 'concrete-for-10x10-slab',
    title: 'How Much Concrete for a 10×10 Slab?',
    description:
      'How much concrete for a 10×10 slab at 4–6 inches: yards, 60/80 lb bags with waste, and links to 12×12, 12×20, and 20×20 size guides.',
    h1: 'How Much Concrete for a 10×10 Slab?',
    primaryKeyword: 'how much concrete for a 10x10 slab',
    secondaryKeywords: ['10x10 concrete slab bags', 'concrete for patio slab'],
    answerFirst:
      'A 10×10 ft slab at 4 inches needs about 1.23 cubic yards (33.3 cu ft) before waste—roughly 62 bags of 80 lb mix or 82 bags of 60 lb mix after 10% waste. At 6 inches the same footprint is about 1.85 cu yd. Use these figures as planning estimates and confirm bag yields on the label.',
    relatedToolSlugs: [
      'concrete-calculator',
      'concrete-slab-cost-calculator',
      'rebar-calculator',
      'gravel-calculator',
    ],
    relatedGuideSlugs: [
      'concrete-for-12x12-slab',
      'concrete-for-12x20-slab',
      'concrete-for-20x20-slab',
      'concrete-slab-thickness',
      'how-much-concrete-do-i-need',
      'how-many-bags-of-concrete',
      'how-many-sq-ft-10-yards-concrete',
    ],
    datePublished: '2026-10-20',
    dateModified: '2026-12-18',
  }),
  g({
    slug: 'mulch-for-common-garden-beds',
    title: 'Mulch for Garden Beds: 4x8, 10x10 & Sizes',
    description:
      'Mulch amounts for common garden bed sizes—4×8, 10×10, and more. Cubic yards and bags at typical depths, with a free mulch calculator.',
    h1: 'Mulch for Garden Beds: 4x8, 10x10 & Sizes',
    primaryKeyword: 'mulch for garden bed sizes',
    secondaryKeywords: [
      'how much mulch for a 4x8 garden bed',
      'how many bags of mulch for flower bed',
      'mulch bags vs bulk',
    ],
    answerFirst:
      'At 3 inches deep, a 4×8 ft bed needs 8 cu ft of mulch (four 2 cu ft bags). A 20×5 bed needs about 25 cu ft (thirteen 2 cu ft bags). Iowa notes bags are commonly 2 or 3 cu ft; UF/IFAS says one cubic yard covers about 108 sq ft at 3 inches. Calculate area × depth first.',
    relatedToolSlugs: ['mulch-calculator', 'mulch-calculator-tree-rings'],
    relatedGuideSlugs: ['mulch-depth-guide', 'topsoil-vs-garden-soil'],
    datePublished: '2026-10-20',
    dateModified: '2026-11-19',
  }),
  g({
    slug: 'gravel-types-for-driveways',
    title: 'Best Gravel for a Driveway: Types & Depths',
    description:
      'Best gravel for a driveway: dense-grade base vs surface stone, depth and tonnage tables, and a free gravel calculator for yards and tons.',
    h1: 'Best Gravel for a Driveway: Types & Depths',
    primaryKeyword: 'gravel types for driveways',
    secondaryKeywords: [
      'best gravel for driveway',
      'what is dense grade gravel',
      'crushed stone vs pea gravel',
    ],
    answerFirst:
      'Driveways usually need a compacted angular crushed-stone base (dense grade / crusher run) plus a stable surface course. Pea gravel rolls under tires and is a poor sole driving surface. Estimate length × width × depth, then ask your quarry for compacted density when converting yards to tons—or use the gravel calculator.',
    relatedToolSlugs: [
      'gravel-calculator',
      'paver-base-calculator',
      'asphalt-calculator',
      'sand-calculator',
      'paver-calculator',
    ],
    relatedGuideSlugs: [
      'paver-base-gravel-and-sand-depth',
      'retaining-wall-blocks-and-base',
    ],
    datePublished: '2026-10-19',
    dateModified: '2026-11-22',
  }),
  g({
    slug: 'how-to-measure-roof-pitch',
    title: 'How to Measure Roof Pitch: 3 Easy Methods',
    description:
      'How to measure roof pitch safely from the attic, roof, or ground. Convert rise and run to pitch and degrees with a free pitch calculator.',
    h1: 'How to Measure Roof Pitch: 3 Easy Methods',
    primaryKeyword: 'how to measure roof pitch',
    secondaryKeywords: ['measure roof slope', 'roof pitch from ground'],
    answerFirst:
      'Roof pitch is inches of rise per 12 inches of run. Place a level horizontally against a rafter or roof surface, mark 12 inches along the level, then measure vertical rise at that mark. A 6-inch rise is a 6/12 pitch (~26.6°). Prefer attic or rake measurements when climbing is unsafe.',
    relatedToolSlugs: ['roof-pitch-calculator', 'roofing-shingles-calculator'],
    relatedGuideSlugs: ['how-to-estimate-roofing-shingles', 'deck-material-list-12x16'],
    datePublished: '2026-10-19',
    dateModified: '2026-11-19',
  }),
  g({
    slug: 'grass-seed-per-sq-ft',
    title: 'Grass Seed per Sq Ft: New Lawn & Overseed',
    description:
      'Grass seed per square foot and per 1,000 sq ft for new lawns and overseeding. Use bag rates with worked examples for cool-season turf.',
    h1: 'Grass Seed per Sq Ft: New Lawn & Overseed',
    primaryKeyword: 'grass seed per square foot',
    secondaryKeywords: [
      'how much grass seed per 1000 sq ft',
      'grass seed rate per 1000 sq ft',
      'how much grass seed per sq ft',
    ],
    answerFirst:
      'Grass seed rates are listed in pounds per 1,000 square feet. Multiply (lawn sq ft ÷ 1,000) by the bag or extension rate. Iowa State PM 1072 lists cool-season mixes from 1–1.5 lb per 1,000 for Kentucky bluegrass up to 7–9 lb for tall fescue. Warm-season grasses need Southern extension rates; do not invent them here.',
    relatedToolSlugs: ['grass-seed-calculator', 'sod-calculator', 'topsoil-calculator', 'fertilizer-calculator'],
    relatedGuideSlugs: [
      'fertilizer-nitrogen-per-1000-sq-ft',
      'topsoil-vs-garden-soil',
    ],
    datePublished: '2026-10-23',
    dateModified: '2026-12-14',
  }),
  g({
    slug: 'fertilizer-nitrogen-per-1000-sq-ft',
    title: 'Fertilizer N-P-K: lb N per 1,000 Sq Ft',
    description:
      'What N-P-K means and how to convert nitrogen targets into product pounds per 1,000 sq ft. Label math for 10-10-10 and 30-0-4.',
    h1: 'Fertilizer N-P-K: lb N per 1,000 Sq Ft',
    primaryKeyword: 'fertilizer nitrogen per 1000 sq ft',
    secondaryKeywords: [
      'how to calculate fertilizer for 1 lb nitrogen',
      'what does 30-0-4 mean',
      'how much fertilizer per 1000 sq ft',
      'lawn fertilizer rate calculator',
    ],
    answerFirst:
      'This guide is the label math: product lb = desired lb N ÷ (N% ÷ 100). For 1 lb N per 1,000 sq ft with 30-0-4, use about 3.3 lb of product per 1,000. Use the fertilizer calculator for lawn-area totals. Penn State cites about 2 lb N per 1,000 per season as a starting rate—follow the label.',
    relatedToolSlugs: ['fertilizer-calculator', 'grass-seed-calculator', 'sod-calculator'],
    relatedGuideSlugs: ['grass-seed-per-sq-ft', 'topsoil-vs-garden-soil'],
    datePublished: '2026-10-23',
    dateModified: '2026-12-14',
  }),
  g({
    slug: 'raised-bed-soil-mix-4x8',
    title: '4x8 Raised Bed Soil Mix: Mel’s Mix Cu Ft',
    description:
      '4×8 raised bed soil mix for vegetable beds: Mel’s Mix–style thirds, Iowa State ratios, and 1.5/2/3 cu ft bag counts at 6–12 in. Free calculator linked.',
    h1: '4x8 Raised Bed Soil Mix: Mel’s Mix Cu Ft',
    primaryKeyword: 'raised bed soil mix 4x8',
    secondaryKeywords: [
      'how much soil for 4x8 raised bed',
      'good soil mix for raised bed',
      'raised bed soil depth',
      'Mel’s Mix 4x8 volumes',
    ],
    answerFirst:
      'A 4×8 vegetable bed filled 12 inches deep needs 32 cubic feet of mix (about 1.19 cubic yards)—about 22 bags at 1.5 cu ft. Iowa State Extension describes equal parts topsoil, organic matter, and coarse sand, or about 70% topsoil and 30% compost. Mel’s Mix–style thirds split that 32 cu ft into ~10.7 cu ft each.',
    relatedToolSlugs: ['raised-bed-soil-calculator', 'topsoil-calculator'],
    relatedGuideSlugs: [
      'raised-bed-soil-mix-4x4',
      'raised-bed-soil-mix-3x6',
      'raised-bed-soil-mix-4x12',
      'topsoil-vs-garden-soil',
      'mulch-depth-guide',
    ],
    datePublished: '2026-10-23',
    dateModified: '2026-12-09',
  }),
  g({
    slug: 'raised-bed-soil-mix-4x4',
    title: '4x4 Raised Bed Soil Mix: Patio Bag List',
    description:
      '4×4 raised bed soil mix for patio herb beds: bag-only shopping lists, Iowa/UMN ratios, and 1.5/2/3 cu ft bag counts for 6–12 in fills.',
    h1: '4x4 Raised Bed Soil Mix: Patio Bag List',
    primaryKeyword: 'raised bed soil mix 4x4',
    secondaryKeywords: [
      'how much soil for 4x4 raised bed',
      'good soil mix for raised bed 4x4',
      '4x4 raised bed soil depth',
      '4x4 raised bed soil bags',
    ],
    answerFirst:
      'A 4×4 patio or herb bed filled 12 inches deep needs 16 cubic feet (about 0.59 cubic yards)—roughly 11 bags at 1.5 cu ft, 8 at 2 cu ft, or 6 at 3 cu ft. Iowa State Extension describes equal parts topsoil, organic matter, and coarse sand, or about 70% topsoil and 30% compost. Bag shopping fits this footprint cleanly.',
    relatedToolSlugs: ['raised-bed-soil-calculator', 'topsoil-calculator'],
    relatedGuideSlugs: [
      'raised-bed-soil-mix-3x6',
      'raised-bed-soil-mix-4x8',
      'raised-bed-soil-mix-4x12',
      'topsoil-vs-garden-soil',
      'mulch-depth-guide',
    ],
    datePublished: '2026-11-29',
    dateModified: '2026-12-09',
  }),
  g({
    slug: 'raised-bed-soil-mix-3x6',
    title: '3x6 Raised Bed Soil Mix: Narrow Access',
    description:
      '3×6 raised bed soil mix for against-wall or balcony layouts: reach-friendly fill volumes, Clemson width notes, and bag counts at 6–12 in.',
    h1: '3x6 Raised Bed Soil Mix: Narrow Access',
    primaryKeyword: 'raised bed soil mix 3x6',
    secondaryKeywords: [
      'how much soil for 3x6 raised bed',
      'good soil mix for raised bed 3x6',
      '3x6 raised bed soil calculator',
      'narrow raised bed soil volume',
    ],
    answerFirst:
      'A 3×6 narrow-access bed filled 12 inches deep needs 18 cubic feet (about 0.67 cubic yards)—about 12 bags at 1.5 cu ft. The 3 ft width lets you tend from one side against a wall or balcony rail. Iowa State Extension describes equal parts topsoil, organic matter, and coarse sand, or about 70% topsoil and 30% compost.',
    relatedToolSlugs: ['raised-bed-soil-calculator', 'topsoil-calculator'],
    relatedGuideSlugs: [
      'raised-bed-soil-mix-4x4',
      'raised-bed-soil-mix-4x8',
      'raised-bed-soil-mix-4x12',
      'topsoil-vs-garden-soil',
      'mulch-depth-guide',
    ],
    datePublished: '2026-11-29',
    dateModified: '2026-12-09',
  }),
  g({
    slug: 'raised-bed-soil-mix-4x12',
    title: '4x12 Raised Bed Soil Mix: Bulk Lasagna',
    description:
      '4×12 raised bed soil mix at bulk scale: 1.78 cu yd at 12 in, Iowa State volumes, OSU lasagna layering splits, and bag counts for 6–12 in.',
    h1: '4x12 Raised Bed Soil Mix: Bulk Lasagna',
    primaryKeyword: 'raised bed soil mix 4x12',
    secondaryKeywords: [
      'how much soil for 4x12 raised bed',
      'good soil mix for raised bed 4x12',
      '4x12 raised bed soil bags',
      'lasagna fill raised bed 4x12',
    ],
    answerFirst:
      'A 4×12 bed filled 12 inches deep needs 48 cubic feet (about 1.78 cubic yards)—roughly 32 bags at 1.5 cu ft. Bulk usually wins past about a yard and a half. Iowa State Extension describes equal parts topsoil, organic matter, and coarse sand, or about 70% topsoil and 30% compost; lasagna layers can cut bought mix below.',
    relatedToolSlugs: ['raised-bed-soil-calculator', 'topsoil-calculator'],
    relatedGuideSlugs: [
      'raised-bed-soil-mix-4x4',
      'raised-bed-soil-mix-3x6',
      'raised-bed-soil-mix-4x8',
      'topsoil-vs-garden-soil',
      'mulch-depth-guide',
    ],
    datePublished: '2026-11-29',
    dateModified: '2026-12-09',
  }),
  g({
    slug: 'how-much-paint-for-a-room',
    title: 'How Much Does a Gallon of Paint Cover?',
    description:
      'How much does a gallon of paint cover? About 350–400 sq ft on smooth primed walls; brand table, room gallons, and a free paint calculator.',
    h1: 'How Much Does a Gallon of Paint Cover? Gallons per Room',
    primaryKeyword: 'how much does a gallon of paint cover',
    secondaryKeywords: [
      'how many gallons of paint do I need',
      'how much paint for a room',
      'how many square feet does a gallon of paint cover',
      'paint gallons for a room',
      'how much paint for small bathroom',
      'how much paint for a 12x12 room',
      'paint coverage per gallon',
    ],
    answerFirst:
      'One gallon covers roughly 350–400 sq ft on smooth, primed interior walls (high end of common label bands). Behr publishes about 250–400 sq ft/gal for several ULTRA / PREMIUM PLUS interiors; YardTally defaults to 350. Gallons ≈ paintable area × coats ÷ coverage—confirm the can, then run the paint calculator.',
    relatedToolSlugs: ['paint-calculator', 'fence-calculator', 'deck-material-calculator'],
    relatedGuideSlugs: [
      'paint-for-12x12-room',
      'paint-for-12x14-room',
      'deck-material-list-12x16',
      'retaining-wall-blocks-and-base',
    ],
    datePublished: '2026-10-23',
    dateModified: '2026-12-18',
  }),
  g({
    slug: 'paver-base-gravel-and-sand-depth',
    title: 'Paver Base Depth: Gravel & Sand Thickness',
    description:
      'Paver base depth for gravel and sand under patios and walkways. Typical compacted thicknesses and how to estimate yards before you order.',
    h1: 'Paver Base Depth: Gravel & Sand Thickness',
    primaryKeyword: 'paver base gravel and sand depth',
    secondaryKeywords: [
      'how deep should paver base gravel be',
      'paver base thickness',
      'bedding sand depth for pavers',
      'how much sand under pavers',
    ],
    answerFirst:
      'YardTally’s patio calculator defaults to about 4 inches of compacted paver base gravel plus about 1 inch of bedding sand under concrete pavers. Those are planning assumptions, not a universal standard. Follow the paver manufacturer sheet; driveway assemblies use different depths.',
    relatedToolSlugs: ['paver-calculator', 'sand-calculator', 'gravel-calculator'],
    relatedGuideSlugs: [
      'gravel-types-for-driveways',
      'retaining-wall-blocks-and-base',
    ],
    datePublished: '2026-10-23',
    dateModified: '2026-11-19',
  }),
  g({
    slug: 'deck-material-list-12x16',
    title: '12x16 Deck List: 192 Sq Ft Rectangle',
    description:
      '12×16 (192 sq ft) rectangular deck list: ~35 twelve-foot boards and 10 joists when boards run along 12 ft. Orientation-aware—not a scaled 16×16 square list.',
    h1: '12x16 Deck List: 192 Sq Ft Rectangle',
    primaryKeyword: 'deck material list 12x16',
    secondaryKeywords: [
      '12x16 deck boards',
      'how many joists for 12x16 deck',
      '12x16 deck plan vs material list',
      '12 x 16 deck material list',
    ],
    answerFirst:
      'This is a shopping takeoff for a 12×16 ft rectangular deck (192 sq ft)—not construction plans, not a priced BOM, and not the square 16×16 list. With YardTally defaults (5.5 in face, 16 in O.C. joists) and boards along 12 ft, plan about 35 twelve-foot boards and 10 field joists before waste; verify current span tables.',
    relatedToolSlugs: [
      'deck-material-calculator',
      'deck-footing-calculator',
      'lumber-calculator',
      'sonotube-concrete-calculator',
    ],
    relatedGuideSlugs: [
      'deck-material-list-10x10',
      'deck-material-list-12x12',
      'deck-material-list-12x20',
      'deck-material-list-16x16',
      'deck-material-list-16x24',
      'sonotube-footing-and-depth',
      'lumber-weight-chart',
      'how-much-concrete-for-fence-posts',
    ],
    datePublished: '2026-10-23',
    dateModified: '2026-12-09',
  }),
  g({
    slug: 'deck-material-list-16x24',
    title: '16x24 Deck Material List: Lumber Takeoff',
    description:
      '16×24 deck material list for boards, joists, beams, posts, and footings. Full lumber takeoff assumptions you can adjust before you buy.',
    h1: '16x24 Deck Material List: Lumber Takeoff',
    primaryKeyword: '16x24 deck material list',
    secondaryKeywords: [
      '16x24 deck boards',
      'how many joists for 16x24 deck',
      '16 by 24 deck lumber list',
      'is 16x24 deck list same as 12x16 scaled',
    ],
    answerFirst:
      'A 16×24 list is not the 12×16 list scaled by area. With YardTally defaults and boards along 24 ft across a 16 ft width, plan about 70 twelve-foot boards and 19 field joists before waste, then size beams, posts, and footings separately from span tables.',
    relatedToolSlugs: ['deck-material-calculator', 'lumber-calculator', 'sonotube-concrete-calculator'],
    relatedGuideSlugs: [
      'deck-material-list-10x10',
      'deck-material-list-12x12',
      'deck-material-list-12x16',
      'deck-material-list-12x20',
      'deck-material-list-16x16',
      'lumber-weight-chart',
      'how-much-concrete-for-fence-posts',
    ],
    datePublished: '2026-11-13',
    dateModified: '2026-11-29',
  }),
  g({
    slug: 'deck-material-list-10x10',
    title: '10x10 Deck Material List: Boards & Joists',
    description:
      '10×10 deck material list for deck boards, joists, posts, and hardware. Planning takeoff with YardTally defaults—confirm spans with local code.',
    h1: '10x10 Deck Material List: Boards & Joists',
    primaryKeyword: 'deck material list 10x10',
    secondaryKeywords: [
      '10x10 deck boards',
      'how many joists for 10x10 deck',
      '10x10 deck plan vs material list',
    ],
    answerFirst:
      'A 10×10 ft deck is 100 sq ft. With YardTally defaults (5.5 in face, 12 ft boards, 16 in O.C. joists), plan about 22 twelve-foot deck boards and 8 field joists before waste. This is a shopping takeoff, not construction plans—verify spans with current AWC or DCA tables and your decking brand.',
    relatedToolSlugs: ['deck-material-calculator', 'lumber-calculator', 'sonotube-concrete-calculator'],
    relatedGuideSlugs: [
      'deck-material-list-12x12',
      'deck-material-list-12x16',
      'deck-material-list-16x16',
      'lumber-weight-chart',
      'how-much-concrete-for-fence-posts',
    ],
    datePublished: '2026-11-29',
    dateModified: '2026-11-29',
  }),
  g({
    slug: 'deck-material-list-12x12',
    title: '12x12 Deck Material List: Boards & Joists',
    description:
      '12×12 deck material list for deck boards, joists, posts, and hardware. Planning takeoff with YardTally defaults—confirm spans with local code.',
    h1: '12x12 Deck Material List: Boards & Joists',
    primaryKeyword: 'deck material list 12x12',
    secondaryKeywords: [
      '12x12 deck boards',
      'how many joists for 12x12 deck',
      '12x12 deck lumber list',
    ],
    answerFirst:
      'A 12×12 ft deck is 144 sq ft. With YardTally defaults (5.5 in face, 12 ft boards, 16 in O.C. joists), plan about 27 twelve-foot deck boards and 10 field joists before waste. This is a shopping takeoff, not construction plans—verify spans with current AWC or DCA tables and your decking brand.',
    relatedToolSlugs: ['deck-material-calculator', 'lumber-calculator', 'sonotube-concrete-calculator'],
    relatedGuideSlugs: [
      'deck-material-list-10x10',
      'deck-material-list-12x16',
      'deck-material-list-12x20',
      'lumber-weight-chart',
      'how-much-concrete-for-fence-posts',
    ],
    datePublished: '2026-11-29',
    dateModified: '2026-11-29',
  }),
  g({
    slug: 'deck-material-list-12x20',
    title: '12x20 Deck Material List: Boards & Joists',
    description:
      '12×20 deck material list for boards, joists, beams, posts, and footings. Orientation-aware lumber takeoff you can adjust before you buy.',
    h1: '12x20 Deck Material List: Boards & Joists',
    primaryKeyword: 'deck material list 12x20',
    secondaryKeywords: [
      '12x20 deck boards',
      'how many joists for 12x20 deck',
      '12 by 20 deck lumber list',
    ],
    answerFirst:
      'A 12×20 ft deck is 240 sq ft. With YardTally defaults and boards along the longer 20 ft side (covering 12 ft width), plan about 54 twelve-foot boards and 16 field joists before waste. Flip orientation and counts change—this is a takeoff, not plans; check AWC/DCA span tables.',
    relatedToolSlugs: ['deck-material-calculator', 'lumber-calculator', 'sonotube-concrete-calculator'],
    relatedGuideSlugs: [
      'deck-material-list-12x16',
      'deck-material-list-16x16',
      'deck-material-list-16x24',
      'lumber-weight-chart',
      'how-much-concrete-for-fence-posts',
    ],
    datePublished: '2026-11-29',
    dateModified: '2026-11-29',
  }),
  g({
    slug: 'deck-material-list-16x16',
    title: '16x16 Square Deck Material List',
    description:
      '16×16 square deck (256 sq ft) list: ~70 twelve-foot boards and 13 joists with YardTally defaults. Two sticks per row—do not scale the 12×16 rectangle list.',
    h1: '16x16 Square Deck Material List',
    primaryKeyword: 'deck material list 16x16',
    secondaryKeywords: [
      '16x16 deck boards',
      'how many joists for 16x16 deck',
      '16 by 16 deck lumber list',
      '16 x 16 deck',
    ],
    answerFirst:
      'A 16×16 ft square deck is 256 sq ft—larger and square, not a scaled 12×16 rectangle. With YardTally defaults (5.5 in face, 12 ft boards, 16 in O.C. joists), plan about 70 twelve-foot deck boards and 13 field joists before waste. Same board count either way on a square; still verify spans with AWC or DCA tables before you buy.',
    relatedToolSlugs: [
      'deck-material-calculator',
      'deck-footing-calculator',
      'lumber-calculator',
      'sonotube-concrete-calculator',
    ],
    relatedGuideSlugs: [
      'deck-material-list-12x16',
      'deck-material-list-12x20',
      'deck-material-list-16x24',
      'sonotube-footing-and-depth',
      'lumber-weight-chart',
      'how-much-concrete-for-fence-posts',
    ],
    datePublished: '2026-11-29',
    dateModified: '2026-12-09',
  }),
  g({
    slug: 'retaining-wall-blocks-and-base',
    title: 'Retaining Wall Blocks & Base: Count & Build',
    description:
      'How many retaining wall blocks you need, gravel base depth, and drainage backfill—with a planning table and free retaining wall calculator.',
    h1: 'Retaining Wall Blocks & Base: Count & Build',
    primaryKeyword: 'retaining wall blocks and base',
    secondaryKeywords: [
      'how many retaining wall blocks',
      'retaining wall gravel base',
      'can I use paver base under a retaining wall',
      'typical retaining wall block dimensions',
    ],
    answerFirst:
      'A 20 ft wall that is 3 ft exposed with 18×6 in face blocks needs about 84 face blocks before waste (six courses × 14), plus a compacted gravel trench. YardTally’s 24×6 in trench is a planning default. Use the retaining wall calculator for live counts; taller walls need engineering.',
    relatedToolSlugs: [
      'retaining-wall-calculator',
      'brick-calculator',
      'gravel-calculator',
      'paver-base-calculator',
    ],
    relatedGuideSlugs: [
      'paver-base-gravel-and-sand-depth',
      'gravel-types-for-driveways',
    ],
    datePublished: '2026-10-23',
    dateModified: '2026-11-22',
  }),
  g({
    slug: 'topsoil-vs-garden-soil',
    title: 'Topsoil vs Garden Soil: Differences & Uses',
    description:
      'Topsoil vs garden soil: differences, best uses, and when to buy each. Pair with free topsoil and raised-bed calculators for yards and bags.',
    h1: 'Topsoil vs Garden Soil: Differences & Uses',
    primaryKeyword: 'topsoil vs garden soil',
    secondaryKeywords: [
      'garden soil vs topsoil',
      'how many yards of topsoil',
      'can I use topsoil in pots',
      'is garden soil the same as topsoil',
    ],
    answerFirst:
      'Garden soil is not the same as topsoil. Topsoil is mainly mineral soil for grading and fill; bagged garden soil is often a compost blend for beds. Calculate yards as area × depth ÷ 27, read ingredients, and use potting mix in containers instead of heavy topsoil.',
    relatedToolSlugs: [
      'topsoil-calculator',
      'mulch-calculator',
      'raised-bed-soil-calculator',
    ],
    relatedGuideSlugs: [
      'raised-bed-soil-mix-4x8',
      'raised-bed-soil-mix-4x4',
      'raised-bed-soil-mix-4x12',
      'mulch-depth-guide',
      'grass-seed-per-sq-ft',
    ],
    datePublished: '2026-10-23',
    dateModified: '2026-12-09',
  }),
  g({
    slug: 'how-to-estimate-roofing-shingles',
    title: 'Estimate Roofing Shingles: Squares & Bundles',
    description:
      'Estimate roofing shingles in squares and bundles from plan area and pitch. Waste for hips and valleys, with a free shingle calculator link.',
    h1: 'Estimate Roofing Shingles: Squares & Bundles',
    primaryKeyword: 'how to estimate roofing shingles',
    secondaryKeywords: [
      'how to figure shingles for a roof',
      'roofing squares vs square feet',
      'how many bundles per square',
    ],
    answerFirst:
      'One roofing square covers 100 square feet of roof surface. Multiply plan length × width by the pitch area factor, divide by 100 for squares, then add about 10–15% waste. Most common asphalt products use about 3 bundles per square; specialty products can need 4–5.',
    relatedToolSlugs: ['roofing-shingles-calculator', 'roof-pitch-calculator', 'shed-materials-calculator'],
    relatedGuideSlugs: ['how-to-measure-roof-pitch'],
    datePublished: '2026-11-13',
    dateModified: '2026-12-09',
  }),
  g({
    slug: 'concrete-slab-thickness',
    title: 'How Thick Should a Concrete Slab Be?',
    description:
      'How thick should a concrete slab be for a patio, driveway, or shed? Compare 4, 5, and 6 inch options and see how thickness changes yards and bags.',
    h1: 'How Thick Should a Concrete Slab Be?',
    primaryKeyword: 'concrete slab thickness',
    secondaryKeywords: [
      'what is the standard thickness for a concrete slab',
      'how thick should a concrete slab be',
      'does a 4 inch concrete slab need rebar',
      'how many yards of concrete for a 30x40 slab',
    ],
    answerFirst:
      'IRMCA recommends a 4-inch minimum for residential exterior flatwork and 5 inches where delivery vehicles or heavy loads are expected. QUIKRETE lists sidewalks and patios at least 4 inches thick. A 12×12 slab at 4 inches is about 1.78 cu yd before waste; run the calculator for bags.',
    relatedToolSlugs: [
      'concrete-calculator',
      'concrete-steps-calculator',
      'concrete-slab-cost-calculator',
      'concrete-footing-calculator',
      'rebar-calculator',
      'gravel-calculator',
    ],
    relatedGuideSlugs: [
      'how-much-concrete-do-i-need',
      'concrete-for-10x10-slab',
      'how-many-bags-of-concrete',
    ],
    datePublished: '2026-11-19',
    dateModified: '2026-12-09',
  }),
  g({
    slug: 'how-much-concrete-do-i-need',
    title: 'How Much Concrete? Slab, Footing & Post Math',
    description:
      'How much concrete do you need for slabs, footings, and posts? Formulas, waste tips, and links to free YardTally calculators for each shape.',
    h1: 'How Much Concrete? Slab, Footing & Post Math',
    primaryKeyword: 'how much concrete do I need',
    secondaryKeywords: [
      'how much will 1 yard of concrete cover',
      'how much does 3 yards of concrete cover',
      'concrete coverage per cubic yard',
      'bags vs ready mix concrete',
    ],
    answerFirst:
      'One cubic yard of concrete covers about 81 sq ft at 4 inches thick, or about 54 sq ft at 6 inches. Three yards cover about 243 sq ft at 4 inches. Past roughly one yard, ready-mix usually beats bagging by hand. Convert yards to bags with the bags guide and QUIKRETE 1101 yields when you stay on bags.',
    relatedToolSlugs: [
      'concrete-calculator',
      'concrete-steps-calculator',
      'concrete-slab-cost-calculator',
      'concrete-footing-calculator',
      'concrete-calculator-post-holes',
      'sonotube-concrete-calculator',
    ],
    relatedGuideSlugs: [
      'how-many-bags-of-concrete',
      'how-many-sq-ft-10-yards-concrete',
      'concrete-slab-thickness',
      'concrete-for-10x10-slab',
      'concrete-for-12x12-slab',
      'concrete-for-12x20-slab',
      'concrete-for-20x20-slab',
      'sonotube-footing-and-depth',
    ],
    datePublished: '2026-11-19',
    dateModified: '2026-12-04',
  }),
  g({
    slug: 'sonotube-footing-and-depth',
    title: 'How Deep Should a Sonotube Be?',
    description:
      'Sonotube depth below the frost line, diameter for 4x4 and 6x6 posts, and bags per foot. Free calculator.',
    h1: 'How Deep Should a Sonotube Be? Footing Size & Frost',
    primaryKeyword: 'how deep should a Sonotube be',
    secondaryKeywords: [
      'sonotube footing',
      'do I need a footing under a Sonotube',
      'do I need rebar in a Sonotube',
      'how many bags of concrete for a 4 foot sonotube',
      'frost depth for deck footings',
      'sonotube size for 4x4 post',
    ],
    answerFirst:
      'Dig a Sonotube to local frost depth (your AHJ’s IRC Table R301.2 entry)—not a catalog tube length. Footings typically must extend below frost; many warm sites still keep a 12 in minimum. A 12″ tube needs about two 80 lb bags per foot before waste. Confirm depth and diameter with the building department, then run bags on the Sonotube calculator.',
    relatedToolSlugs: [
      'sonotube-concrete-calculator',
      'deck-footing-calculator',
      'concrete-footing-calculator',
      'concrete-calculator-post-holes',
      'deck-material-calculator',
      'rebar-calculator',
    ],
    relatedGuideSlugs: [
      'sonotube-bell-spread-footing',
      'how-much-concrete-do-i-need',
      'how-much-concrete-for-fence-posts',
      'deck-material-list-12x16',
      'deck-material-list-16x16',
      'deck-material-list-16x24',
    ],
    datePublished: '2026-11-19',
    dateModified: '2026-12-18',
  }),
  g({
    slug: 'lumber-weight-chart',
    title: 'Lumber Weight Chart: 2×4 per Foot',
    description:
      'Softwood lumber weight chart for 2×4–4×4: lb per foot and per 8 ft for SPF, Douglas fir, and southern pine from USDA Wood Handbook density.',
    h1: 'Lumber Weight Chart (2×4, 2×6, 2×8, 4×4)',
    primaryKeyword: 'lumber weight chart',
    secondaryKeywords: [
      '2x4 weight',
      '2x4 weight per foot',
      'how much does a 2x4x8 weigh',
      'lumber weight per foot',
      'dimensional lumber weight',
    ],
    answerFirst:
      'A kiln-dried SPF 2×4 weighs about 1.05 lb per linear foot—roughly 8.4 lb for an 8 ft stick—using the dressed 1½×3½ in section and USDA Wood Handbook density (~28.7 lb/cu ft). Douglas fir-larch KD is closer to 9.8 lb; wet treated southern pine can hit ~15 lb. Treat these as planning estimates.',
    relatedToolSlugs: [
      'lumber-calculator',
      'deck-material-calculator',
      'fence-calculator',
    ],
    relatedGuideSlugs: [
      'pressure-treated-lumber-weight',
      'deck-material-list-12x16',
      'deck-material-list-16x24',
    ],
    datePublished: '2026-11-22',
    dateModified: '2026-12-18',
  }),
  g({
    slug: 'concrete-for-12x12-slab',
    title: "How Much Concrete for a 12\u00d712 Slab?",
    description:
      "How much concrete for a 12\u00d712 slab at 4\u2033 and 6\u2033: yards, 60/80 lb bags with 10% waste, plus labeled materials vs installed cost planning bands.",
    h1: "How Much Concrete for a 12\u00d712 Slab?",
    primaryKeyword: "how much concrete for a 12x12 slab",
    secondaryKeywords: [
      '12x12 concrete slab bags',
      '12x12 patio concrete yards',
      'how many bags for 12x12 slab',
    ],
    answerFirst:
      "A 12\u00d712 slab at 4 inches needs about 1.78 cu yd (48 cu ft) before waste\u2014roughly 89 of the 80 lb bags or 118 of 60 lb after 10% waste. At 6 inches, about 2.67 cu yd (~132 / 176 bags). Materials often ~$2.50\u2013$4.50/sq ft; installed ~$7\u2013$13/sq ft\u2014bands, not bids.",
    relatedToolSlugs: [
      'concrete-calculator',
      'concrete-slab-cost-calculator',
      'rebar-calculator',
      'gravel-calculator',
    ],
    relatedGuideSlugs: [
      'concrete-for-10x10-slab',
      'concrete-for-20x20-slab',
      'concrete-for-12x20-slab',
      'concrete-slab-thickness',
      'how-many-bags-of-concrete',
    ],
    datePublished: '2026-12-18',
    dateModified: '2026-12-18',
  }),
  g({
    slug: 'concrete-for-20x20-slab',
    title: "How Much Concrete for a 20\u00d720 Slab?",
    description:
      "How much concrete for a 20\u00d720 slab at 4\u2033 and 6\u2033: cubic yards, bag counts with 10% waste, and labeled materials vs installed cost planning bands.",
    h1: "How Much Concrete for a 20\u00d720 Slab?",
    primaryKeyword: "how much concrete for a 20x20 slab",
    secondaryKeywords: [
      '20x20 concrete slab bags',
      '20x20 patio concrete yards',
      'how many yards for 20x20 slab',
    ],
    answerFirst:
      "A 20\u00d720 slab at 4 inches needs about 4.94 cu yd before waste\u2014roughly 245 of the 80 lb bags or 326 of 60 lb after 10% waste. At 6 inches, about 7.41 cu yd (~367 / 489 bags). Ready-mix for most crews. Materials ~$2.50\u2013$4.50/sq ft; installed ~$7\u2013$13\u2014bands, not bids.",
    relatedToolSlugs: [
      'concrete-calculator',
      'concrete-slab-cost-calculator',
      'rebar-calculator',
      'gravel-calculator',
    ],
    relatedGuideSlugs: [
      'concrete-for-10x10-slab',
      'concrete-for-12x12-slab',
      'concrete-for-12x20-slab',
      'concrete-slab-thickness',
      'how-many-bags-of-concrete',
    ],
    datePublished: '2026-12-18',
    dateModified: '2026-12-18',
  }),
  g({
    slug: 'concrete-for-12x20-slab',
    title: "How Much Concrete for a 12\u00d720 Slab?",
    description:
      "How much concrete for a 12\u00d720 slab at 4\u2033 and 6\u2033: yards, 60/80 lb bag counts with 10% waste, and labeled materials vs installed cost ranges.",
    h1: "How Much Concrete for a 12\u00d720 Slab?",
    primaryKeyword: "how much concrete for a 12x20 slab",
    secondaryKeywords: [
      '12x20 concrete slab bags',
      '12x20 patio concrete',
      'how many bags for 12x20 slab',
    ],
    answerFirst:
      "A 12\u00d720 ft slab at 4 inches needs about 2.96 cu yd (80 cu ft) before waste\u2014roughly 147 bags of 80 lb mix or 196 of 60 lb after 10% waste. At 6 inches, about 4.44 cu yd (~220 / 294 bags). Materials ~$2.50\u2013$4.50/sq ft; installed ~$7\u2013$13/sq ft\u2014bands, not bids.",
    relatedToolSlugs: [
      'concrete-calculator',
      'concrete-slab-cost-calculator',
      'rebar-calculator',
      'gravel-calculator',
    ],
    relatedGuideSlugs: [
      'concrete-for-10x10-slab',
      'concrete-for-12x12-slab',
      'concrete-for-20x20-slab',
      'concrete-slab-thickness',
      'how-many-bags-of-concrete',
    ],
    datePublished: '2026-12-18',
    dateModified: '2026-12-18',
  }),
  g({
    slug: 'paint-for-12x12-room',
    title: "How Much Paint for a 12\u00d712 Room?",
    description:
      "How much paint for a 12\u00d712 room: wall and ceiling sq ft, gallons for 1 vs 2 coats at 350 sq ft/gal, with door/window deductions.",
    h1: "How Much Paint for a 12\u00d712 Room?",
    primaryKeyword: "how much paint for a 12x12 room",
    secondaryKeywords: [
      'how much paint for a 12x12 room',
      '12x12 room paint gallons',
      'paint for 12x12 bedroom',
    ],
    answerFirst:
      "A 12\u00d712\u00d78 room has about 384 sq ft of wall before openings. After one door and two windows (~50 sq ft), plan on ~334 sq ft paintable\u2014about 0.95 gal for one coat or 1.91 gal for two at 350 sq ft/gal. Ceiling is 144 sq ft (~0.41 / 0.82 gal). Buy two gallons.",
    relatedToolSlugs: [
      'paint-calculator',
    ],
    relatedGuideSlugs: [
      'how-much-paint-for-a-room',
      'paint-for-12x14-room',
    ],
    datePublished: '2026-12-18',
    dateModified: '2026-12-18',
  }),
  g({
    slug: 'paint-for-12x14-room',
    title: "How Much Paint for a 12\u00d714 Room?",
    description:
      "How much paint for a 12\u00d714 room: wall and ceiling square footage, gallons for 1 vs 2 coats at 350 sq ft/gal, openings deducted.",
    h1: "How Much Paint for a 12\u00d714 Room?",
    primaryKeyword: "how much paint for a 12x14 room",
    secondaryKeywords: [
      'how much paint for a 12x14 room',
      '12x14 room paint gallons',
      'paint for 12x14 bedroom',
    ],
    answerFirst:
      "A 12\u00d714\u00d78 room has about 416 sq ft of wall before openings. After one door and two windows (~50 sq ft), ~366 sq ft paintable\u2014about 1.05 gal for one coat or 2.09 gal for two at 350 sq ft/gal. Ceiling is 168 sq ft (~0.48 / 0.96 gal). Buy two to three gallons.",
    relatedToolSlugs: [
      'paint-calculator',
    ],
    relatedGuideSlugs: [
      'how-much-paint-for-a-room',
      'paint-for-12x12-room',
    ],
    datePublished: '2026-12-18',
    dateModified: '2026-12-18',
  }),
  g({
    slug: 'how-many-sq-ft-10-yards-concrete',
    title: "How Many Sq Ft Will 10 Yards Cover?",
    description:
      "How many sq ft 10 yards of concrete covers at 3\u201312 inches thick\u2014coverage table, formula, and worked examples. Free concrete calculator link.",
    h1: "How Many Square Feet Will 10 Yards of Concrete Cover?",
    primaryKeyword: "how many square feet will 10 yards of concrete cover",
    secondaryKeywords: [
      'how many square feet does 10 yards of concrete cover',
      '10 yards of concrete coverage',
      '10 cubic yards concrete sq ft',
    ],
    answerFirst:
      "Ten cubic yards cover about 810 sq ft at 4 inches thick, or 540 sq ft at 6 inches. Formula: sq ft = 10 \u00d7 27 \u00f7 (thickness_in \u00f7 12) = 270 \u00f7 (t/12). At 3 inches that\u2019s 1,080 sq ft; at 12 inches, 270. This page owns \u201c10 yards covers how many sq ft.\u201d",
    relatedToolSlugs: [
      'concrete-calculator',
      'concrete-slab-cost-calculator',
    ],
    relatedGuideSlugs: [
      'how-much-concrete-do-i-need',
      'how-many-bags-of-concrete',
      'concrete-slab-thickness',
      'concrete-for-10x10-slab',
    ],
    datePublished: '2026-12-18',
    dateModified: '2026-12-18',
  }),
  g({
    slug: 'pressure-treated-lumber-weight',
    title: "Pressure-Treated Lumber Weight Chart",
    description:
      "Pressure-treated lumber weight per foot and per 8/10/12/16 ft stick for 2x4\u20132x12, 4x4, and 6x6\u2014wet vs dry PT planning estimates.",
    h1: "Pressure-Treated Lumber Weight (Wet vs Dry)",
    primaryKeyword: "pressure treated lumber weight",
    secondaryKeywords: [
      'pressure treated lumber weight',
      'wet vs dry treated lumber weight',
      'how much does pressure treated 2x4 weigh',
    ],
    answerFirst:
      "Wet PT southern pine plans near ~53 lb/cu ft; dried PT often ~35\u201340 lb/cu ft. A wet PT 2\u00d74 is about 1.93 lb/ft (~15.5 lb \u00d7 8 ft); dried mid-band ~1.37 lb/ft. USDA Wood Handbook planning estimates\u2014not scale tickets. This page owns PT wet/dry; softwood species charts live elsewhere.",
    relatedToolSlugs: [
      'lumber-calculator',
      'deck-material-calculator',
      'fence-calculator',
    ],
    relatedGuideSlugs: [
      'lumber-weight-chart',
      'deck-material-list-12x12',
    ],
    datePublished: '2026-12-18',
    dateModified: '2026-12-18',
  }),
  g({
    slug: 'sonotube-bell-spread-footing',
    title: "Sonotube Bell & Spread Footing Volume",
    description:
      "Sonotube bell and Bigfoot-style flared bases: planning concrete volume added, frost heave notes, and links to Sonotube and footing calculators.",
    h1: "Sonotube Bell, Bigfoot & Spread Footing Volume",
    primaryKeyword: "sonotube bell footing",
    secondaryKeywords: [
      'sonotube bell footing',
      'bigfoot footing volume',
      'flared sonotube base',
      'spread footing under sonotube',
    ],
    answerFirst:
      "A flared bell or Bigfoot-style base under a Sonotube adds concrete beyond the straight tube. YardTally models a bell as a frustum: V = (\u03c0h/3)(R\u00b2 + Rr + r\u00b2)\u2014planning volume only, not a structural size. Frost heave still wants the footing bottom below local frost depth. Confirm diameter and depth with your permit.",
    relatedToolSlugs: [
      'sonotube-concrete-calculator',
      'deck-footing-calculator',
      'concrete-footing-calculator',
    ],
    relatedGuideSlugs: [
      'sonotube-footing-and-depth',
      'how-much-concrete-for-fence-posts',
      'deck-material-list-12x16',
    ],
    datePublished: '2026-12-18',
    dateModified: '2026-12-18',
  }),
];

export function getGuide(slug: string): GuideDefinition | undefined {
  return guides.find((g) => g.slug === slug);
}

/** Default true — only false when explicitly policy-hidden. */
export function isGuideIndexable(guide: GuideDefinition): boolean {
  return guide.indexable !== false;
}

export function indexableGuides(): GuideDefinition[] {
  return guides.filter(isGuideIndexable);
}
