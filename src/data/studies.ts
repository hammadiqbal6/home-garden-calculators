/**
 * Original data studies (linkable research pages under /studies/).
 * Competitor observations load from calculator-disagreement-observations.json (owner-verified).
 */
import observationsFile from './studies/calculator-disagreement-observations.json';

export type StudyMaterial = 'concrete' | 'gravel' | 'mulch' | 'soil';

export interface StudySource {
  label: string;
  href: string;
  usedFor: string;
  checked: string;
}

export interface StudyScenario {
  id: string;
  label: string;
  material: StudyMaterial;
  dimensions: string;
  yardtallyPath: string;
  formula: string;
  baseline: {
    volumeCuFt: number;
    volumeCuYd: number;
    tonsAtDensity?: number;
    densityNote?: string;
    bags60?: number;
    bags80?: number;
    bags2CuFt?: number;
    bags3CuFt?: number;
    bags15CuFt?: number;
    bags05CuFt?: number;
    notes: string;
  };
  withWaste?: {
    wasteFactor: number;
    volumeCuFt: number;
    volumeCuYd: number;
    bags60?: number;
    bags80?: number;
    tonsAtDensity?: number;
    bags05CuFt?: number;
    notes: string;
  };
}

export interface CompetitorObservation {
  calculatorId: string;
  scenarioId: string;
  dateChecked: string;
  urlUsed: string;
  rawPrimaryOutput: string;
  volumeCuFt?: number | null;
  volumeCuYd?: number | null;
  bags40?: number | null;
  bags60?: number | null;
  bags80?: number | null;
  bags2CuFt?: number | null;
  bags3CuFt?: number | null;
  bags05CuFt?: number | null;
  tons?: number | null;
  wasteFactorNoted: string;
  roundingNoted: string;
  notes?: string;
  /** Optional: chart vs interactive calculator. */
  sourceKind?: 'calculator' | 'chart';
}

export interface CompetitorCalculator {
  id: string;
  name: string;
  url: string;
  materials: StudyMaterial[];
  status: 'pending' | 'recorded' | 'excluded';
  excludeReason?: string;
  /** Label charts clearly (Scotts / Miracle-Gro printed tables). */
  sourceKind?: 'calculator' | 'chart';
}

export interface StudyExclusion {
  calculatorId: string;
  name: string;
  /** Attempted competitor URL (kept for research notes; never rendered when dead). */
  url: string;
  reason: string;
  /**
   * When true (or when `reason` matches a dead-URL pattern), do not emit `url` in HTML
   * (even as `<code>`) — link checkers treat bare absolute URLs as crawlable links.
   */
  deadUrl?: boolean;
  /** Working URL used instead (safe to link). */
  replacementUrl?: string;
  replacementLabel?: string;
}

export interface StudyFaq {
  question: string;
  answer: string;
}

export interface StudyDefinition {
  slug: string;
  title: string;
  h1: string;
  description: string;
  answerFirst: string;
  datePublished: string;
  dateModified: string;
  primaryKeyword: string;
  competitorDataStatus: 'awaiting_owner_file' | 'complete';
  dataCollectedAt?: string;
  scenarios: StudyScenario[];
  calculators: CompetitorCalculator[];
  observations: CompetitorObservation[];
  excluded: StudyExclusion[];
  sources: StudySource[];
  faq: StudyFaq[];
  relatedToolSlugs: string[];
  relatedGuideSlugs: string[];
}

const QUIKRETE_TDS =
  'https://www.quikrete.com/pdfs/data_sheet-concrete%20mix%201101.pdf';
const SAKRETE_TDS =
  'https://www.sakrete.com/wp-content/uploads/2024/01/Sakrete-High-Strength-Concrete-Mix-TDS.pdf';

type ObsFile = {
  studySlug: string;
  collectedBy: string;
  collectedAt: string;
  observations: CompetitorObservation[];
  excluded: StudyExclusion[];
};

const obsData = observationsFile as ObsFile;

const recordedIds = new Set(obsData.observations.map((o) => o.calculatorId));
const excludedById = new Map(obsData.excluded.map((e) => [e.calculatorId, e]));

function calc(
  id: string,
  name: string,
  url: string,
  materials: StudyMaterial[],
  opts: { sourceKind?: 'calculator' | 'chart' } = {},
): CompetitorCalculator {
  const excl = excludedById.get(id);
  if (excl) {
    return {
      id,
      name: excl.name || name,
      url: excl.url || url,
      materials,
      status: 'excluded',
      excludeReason: excl.reason,
      sourceKind: opts.sourceKind,
    };
  }
  if (recordedIds.has(id)) {
    return { id, name, url, materials, status: 'recorded', sourceKind: opts.sourceKind };
  }
  return { id, name, url, materials, status: 'pending', sourceKind: opts.sourceKind };
}

export const studies: StudyDefinition[] = [
  {
    slug: 'concrete-calculators-compared',
    title: 'Concrete Calculators Compared',
    h1: 'We tested popular concrete, gravel and mulch calculators: here’s how much they disagree',
    description:
      'YardTally study (2026-11-29): slab, raised-bed, gravel, and mulch scenarios with cited yields and verified outputs—Omni bags high; gravel tons span ~40%.',
    answerFirst:
      'Checked 2026-11-29: a 10×10×4″ slab is 56×80 lb bags at QUIKRETE/Sakrete yield; Omni printed 62 (~11% more) via set-concrete density. Gravel tons for 12×20×4″ spanned 3.6–5.04 t (~40%). Mulch matched across tools. YardTally’s 10% waste (62/82) matches Sakrete’s +10% column.',
    datePublished: '2026-11-29',
    dateModified: '2026-12-18',
    primaryKeyword: 'concrete calculator comparison',
    competitorDataStatus: 'complete',
    dataCollectedAt: '2026-11-29',
    scenarios: [
      {
        id: 'slab_10x10x4',
        label: '10×10 ft concrete slab at 4 in',
        material: 'concrete',
        dimensions: '10 ft × 10 ft × 4 in',
        yardtallyPath: '/calculators/concrete-calculator/',
        formula: 'V = L × W × (T ÷ 12) = 10 × 10 × (4 ÷ 12) = 33.333… cu ft; cu yd = V ÷ 27',
        baseline: {
          volumeCuFt: 33.333,
          volumeCuYd: 1.235,
          bags60: 75,
          bags80: 56,
          notes:
            'Bags = ceil(volume ÷ yield) with no waste. Yields 0.45 / 0.60 cu ft for 60 / 80 lb (QUIKRETE 1101 / Sakrete High-Strength).',
        },
        withWaste: {
          wasteFactor: 0.1,
          volumeCuFt: 36.667,
          volumeCuYd: 1.358,
          bags60: 82,
          bags80: 62,
          notes: 'Volume × 1.10, then ceil ÷ yield. YardTally concrete default waste is 10%.',
        },
      },
      {
        id: 'raised_bed_4x8x12',
        label: '4×8 ft raised bed at 12 in soil depth',
        material: 'soil',
        dimensions: '4 ft × 8 ft × 12 in (interior fill)',
        yardtallyPath: '/calculators/raised-bed-soil-calculator/',
        formula: 'V = L × W × (D ÷ 12) = 4 × 8 × 1 = 32 cu ft; cu yd = 32 ÷ 27',
        baseline: {
          volumeCuFt: 32,
          volumeCuYd: 1.185,
          bags15CuFt: 22,
          bags2CuFt: 16,
          notes:
            'Soil fill only. Exact bag math: ceil(32÷1.5)=22 of 1.5 cu ft; ceil(32÷2)=16 of 2 cu ft.',
        },
      },
      {
        id: 'gravel_12x20x4',
        label: '12×20 ft gravel driveway at 4 in',
        material: 'gravel',
        dimensions: '12 ft × 20 ft × 4 in',
        yardtallyPath: '/calculators/gravel-calculator/',
        formula: 'V = L × W × (D ÷ 12) = 12 × 20 × (4 ÷ 12) = 80 cu ft; cu yd = 80 ÷ 27',
        baseline: {
          volumeCuFt: 80,
          volumeCuYd: 2.963,
          tonsAtDensity: 4.0,
          densityNote: 'Mid crushed-stone planning density 2,700 lb/cu yd (1.35 ton/cu yd)',
          bags05CuFt: 160,
          notes: 'No compaction/waste factor. Tons = yards × (2,700 ÷ 2,000).',
        },
        withWaste: {
          wasteFactor: 0.1,
          volumeCuFt: 88,
          volumeCuYd: 3.259,
          tonsAtDensity: 4.4,
          bags05CuFt: 176,
          notes: 'YardTally gravel default waste/compaction allowance is 10%.',
        },
      },
      {
        id: 'mulch_200_at_3',
        label: 'Mulch bed 200 sq ft at 3 in',
        material: 'mulch',
        dimensions: '200 sq ft × 3 in (e.g. 20 ft × 10 ft)',
        yardtallyPath: '/calculators/mulch-calculator/',
        formula: 'V = area × (D ÷ 12) = 200 × (3 ÷ 12) = 50 cu ft; cu yd = 50 ÷ 27',
        baseline: {
          volumeCuFt: 50,
          volumeCuYd: 1.852,
          bags2CuFt: 25,
          bags3CuFt: 17,
          notes: 'Bags = ceil(volume ÷ bag size) for common 2 cu ft and 3 cu ft mulch bags. No waste factor.',
        },
      },
    ],
    calculators: [
      calc('yardtally', 'YardTally', '/calculators/concrete-calculator/', [
        'concrete',
        'gravel',
        'mulch',
        'soil',
      ]),
      calc('quikrete', 'QUIKRETE', 'https://www.quikrete.com/calculator/main.asp', ['concrete']),
      calc('sakrete', 'Sakrete', 'https://www.sakrete.com/concrete-calculators/?calculator=slab-pour', [
        'concrete',
        'gravel',
      ]),
      calc('calculator-net', 'Calculator.net', 'https://www.calculator.net/concrete-calculator.html', [
        'concrete',
        'gravel',
        'mulch',
      ]),
      calc('inch-calculator', 'Inch Calculator', 'https://www.inchcalculator.com/concrete-calculator/', [
        'concrete',
        'gravel',
        'mulch',
        'soil',
      ]),
      calc('calculator-soup', 'Calculator Soup', 'https://www.calculatorsoup.com/calculators/construction/concrete-calculator.php', [
        'concrete',
        'gravel',
        'mulch',
        'soil',
      ]),
      calc('omnicalculator', 'Omni Calculator', 'https://www.omnicalculator.com/construction/concrete-slab', [
        'concrete',
        'gravel',
        'mulch',
        'soil',
      ]),
      calc('gravelcalculator-org', 'GravelCalculator.org', 'https://gravelcalculator.org/', ['gravel']),
      calc(
        'miracle-gro-chart',
        'Miracle-Gro / Scotts raised-bed chart',
        'https://scottsmiraclegro.com/en-us/support/help-center/mulchessoils.html',
        ['soil'],
        { sourceKind: 'chart' },
      ),
      calc(
        'scotts-chart',
        'Scotts mulch coverage chart',
        'https://scottsmiraclegro.com/en-us/support/help-center/mulchessoils.html',
        ['mulch'],
        { sourceKind: 'chart' },
      ),
      calc('homedepot', 'The Home Depot', 'https://www.homedepot.com/c/concrete_calculator', [
        'concrete',
        'mulch',
        'soil',
      ]),
      calc('lowes', "Lowe's", 'https://www.lowes.com/n/how-to/concrete-calculator', [
        'concrete',
        'mulch',
        'soil',
      ]),
      calc('vigoro', 'Vigoro', 'https://www.vigoro.com/mulch-calculator', ['mulch']),
      calc(
        'scotts-mulch-calculator',
        'Scotts interactive mulch calculator',
        'https://scottsmiraclegro.com/en-us/mulch-calculator.html',
        ['mulch'],
      ),
      calc(
        'miraclegro-soil-calculator',
        'Miracle-Gro soil calculator',
        'https://www.miraclegro.com/en-us/soil-calculator.html',
        ['soil'],
      ),
      calc(
        'gardeners-supply',
        "Gardener's Supply raised bed soil calculator",
        'https://www.gardeners.com/how-to/raised-bed-soil-calculator/9019.html',
        ['soil'],
      ),
    ],
    observations: obsData.observations.map((o) => ({
      ...o,
      sourceKind:
        o.calculatorId === 'miracle-gro-chart' || o.calculatorId === 'scotts-chart'
          ? 'chart'
          : 'calculator',
    })),
    excluded: obsData.excluded,
    sources: [
      {
        label: 'QUIKRETE Concrete Mix (No. 1101) data sheet',
        href: QUIKRETE_TDS,
        usedFor: 'Bag yields ≈ 0.30 / 0.45 / 0.60 cu ft for 40 / 60 / 80 lb',
        checked: '2026-11-29',
      },
      {
        label: 'Sakrete High Strength Concrete Mix TDS',
        href: SAKRETE_TDS,
        usedFor: 'Cross-check bag yields ≈ 0.30 / 0.45 / 0.6 cu ft for 40 / 60 / 80 lb',
        checked: '2026-11-29',
      },
      {
        label: 'Owner-verified observation file (2026-11-29)',
        href: '/studies/concrete-calculators-compared/#comparison',
        usedFor: 'Recorded calculator outputs, waste notes, rounding, and exclusions',
        checked: '2026-11-29',
      },
      {
        label: 'YardTally methodology',
        href: '/methodology/',
        usedFor: 'How YardTally formulas, waste defaults, and citations are maintained',
        checked: '2026-11-29',
      },
    ],
    faq: [
      {
        question: 'What is the correct volume for a 10×10×4 inch slab?',
        answer:
          '33.33 cubic feet, or 1.235 cubic yards, before any waste factor. That is 10 × 10 × (4 ÷ 12). At the QUIKRETE/Sakrete 0.60 cu ft per 80 lb yield that is 56 whole bags before waste, or 62 after 10%.',
      },
      {
        question: 'Why did Omni ask for more bags than QUIKRETE?',
        answer:
          'On 2026-11-29 Omni’s slab tool defaulted to about 150 lb/cu ft (set/placed concrete density) and divided weight by bag weight, printing 62 × 80 lb and 83 × 60 lb at 0% waste—about 10.7–12.3% above the manufacturer yield path (56 / 75). We switched its loaded metric defaults to imperial feet/inches/pounds and left its density and 0% waste unchanged.',
      },
      {
        question: 'Should I add a waste factor?',
        answer:
          'For DIY bag pours, 5–10% extra for uneven base and spillage is common. YardTally’s concrete and gravel tools default to 10% and show it. Sakrete’s slab tool prints both EST and +10%; YardTally’s 62 / 82 matches Sakrete’s +10% column for this slab. QUIKRETE’s calculator does not add waste.',
      },
      {
        question: 'Why do gravel ton estimates disagree so much?',
        answer:
          'Volume for 12×20×4″ is the same (~2.96 cu yd). Tons depend on density. Recorded outputs on 2026-11-29 spanned about 3.6 t (Calculator Soup #57 at 2,431 lb/yd³) to 5.04 t (Inch Calculator range high)—roughly a 40% spread.',
      },
      {
        question: 'Which calculators were excluded?',
        answer:
          'Home Depot and Lowe’s returned HTTP 403 (bot protection). Vigoro failed TLS (ERR_CERT_COMMON_NAME_INVALID). Scotts/Miracle-Gro interactive calculators were gone (404 / blank); their published coverage charts were used and labelled as charts. Gardener’s Supply raised-bed URL returned 404.',
      },
    ],
    relatedToolSlugs: [
      'concrete-calculator',
      'gravel-calculator',
      'mulch-calculator',
      'raised-bed-soil-calculator',
    ],
    relatedGuideSlugs: [
      'how-many-bags-of-concrete',
      'concrete-for-10x10-slab',
      'mulch-depth-guide',
      'gravel-types-for-driveways',
      'raised-bed-soil-mix-4x8',
    ],
  },
];

export function getStudy(slug: string): StudyDefinition | undefined {
  return studies.find((s) => s.slug === slug);
}

export function studyPath(slug: string): string {
  return `/studies/${slug}/`;
}

/** Helpers for study page spread stats (no invented values). */
export function observationsFor(study: StudyDefinition, scenarioId: string): CompetitorObservation[] {
  return study.observations.filter((o) => o.scenarioId === scenarioId);
}
