/**
 * Original data studies (linkable research pages under /studies/).
 * Competitor observation cells stay PENDING until the owner supplies a verified data file.
 */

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
  /** Human-readable dimensions as entered on calculators. */
  dimensions: string;
  /** Matching YardTally calculator path (trailing slash). */
  yardtallyPath: string;
  formula: string;
  /** Mathematically correct volume before any waste factor. */
  baseline: {
    volumeCuFt: number;
    volumeCuYd: number;
    /** Optional secondary units for bulk materials. */
    tonsAtDensity?: number;
    densityNote?: string;
    bags60?: number;
    bags80?: number;
    bags2CuFt?: number;
    bags3CuFt?: number;
    bags05CuFt?: number;
    notes: string;
  };
  /** Same volume with a disclosed planning waste factor (when applicable). */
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

/** One recorded run of a third-party calculator on a fixed scenario. */
export interface CompetitorObservation {
  calculatorId: string;
  scenarioId: string;
  /** ISO date the assistant recorded the output. */
  dateChecked: string;
  urlUsed: string;
  /** Exact primary figure(s) as shown — keep as string for fidelity. */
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
  /** e.g. "none", "10% added in UI", "default 5%", "not shown". */
  wasteFactorNoted: string;
  /** e.g. "ceil to whole bag", "prints 55.42 fractional bags", "nearest bag". */
  roundingNoted: string;
  notes?: string;
}

export interface CompetitorCalculator {
  id: string;
  name: string;
  url: string;
  materials: StudyMaterial[];
  /** pending = awaiting owner data; recorded = has observations; excluded = could not be run. */
  status: 'pending' | 'recorded' | 'excluded';
  excludeReason?: string;
}

export interface StudyFaq {
  question: string;
  answer: string;
}

export interface StudyDefinition {
  slug: string;
  /** Title prop ≤48 chars (formatPageTitle adds | YardTally). */
  title: string;
  h1: string;
  description: string;
  answerFirst: string;
  datePublished: string;
  dateModified: string;
  primaryKeyword: string;
  /** Gate: do not treat competitor tables as final until complete. */
  competitorDataStatus: 'awaiting_owner_file' | 'complete';
  scenarios: StudyScenario[];
  calculators: CompetitorCalculator[];
  /** Empty until owner file is merged. */
  observations: CompetitorObservation[];
  sources: StudySource[];
  faq: StudyFaq[];
  relatedToolSlugs: string[];
  relatedGuideSlugs: string[];
}

/**
 * Bag yields (standard concrete mix planning figures):
 * QUIKRETE Concrete Mix No. 1101 ≈ 0.30 / 0.45 / 0.60 cu ft for 40 / 60 / 80 lb
 * Sakrete High-Strength TDS ≈ 0.30 / 0.45 / 0.6 cu ft for 40 / 60 / 80 lb
 */
const QUIKRETE_TDS =
  'https://www.quikrete.com/pdfs/data_sheet-concrete%20mix%201101.pdf';
const SAKRETE_TDS =
  'https://www.sakrete.com/wp-content/uploads/2024/01/Sakrete-High-Strength-Concrete-Mix-TDS.pdf';

export const studies: StudyDefinition[] = [
  {
    slug: 'concrete-calculators-compared',
    title: 'Concrete Calculators Compared',
    h1: 'We tested popular concrete, gravel and mulch calculators: here’s how much they disagree',
    description:
      'YardTally study: fixed slab, raised-bed, gravel, and mulch scenarios with correct volumes, cited bag yields, and fair calculator comparisons from verified runs.',
    answerFirst:
      'A 10×10 ft slab at 4 inches is 33.33 cu ft (1.235 cu yd) before waste—56 of the 80 lb bags at the QUIKRETE/Sakrete 0.60 cu ft yield, or 62 bags after a 10% waste factor. This study locks four DIY scenarios, shows that math with citations, then compares what popular calculators print once verified runs are recorded.',
    datePublished: '2026-11-29',
    dateModified: '2026-11-29',
    primaryKeyword: 'concrete calculator comparison',
    competitorDataStatus: 'awaiting_owner_file',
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
          bags05CuFt: 64,
          notes:
            'Soil fill volume only (not mulch). Bag count assumes common 0.5 cu ft landscape soil bags when a tool shows bags.',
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
      {
        id: 'quikrete',
        name: 'QUIKRETE',
        url: 'https://www.quikrete.com/calculator/main.asp',
        materials: ['concrete'],
        status: 'pending',
      },
      {
        id: 'sakrete',
        name: 'Sakrete',
        url: 'https://www.sakrete.com/concrete-calculators/?calculator=slab-pour',
        materials: ['concrete'],
        status: 'pending',
      },
      {
        id: 'calculator-net',
        name: 'Calculator.net',
        url: 'https://www.calculator.net/concrete-calculator.html',
        materials: ['concrete'],
        status: 'pending',
      },
      {
        id: 'inch-calculator',
        name: 'Inch Calculator',
        url: 'https://www.inchcalculator.com/concrete-calculator/',
        materials: ['concrete', 'gravel', 'mulch'],
        status: 'pending',
      },
      {
        id: 'omnicalculator',
        name: 'Omni Calculator',
        url: 'https://www.omnicalculator.com/construction/concrete-slab',
        materials: ['concrete'],
        status: 'pending',
      },
      {
        id: 'homedepot',
        name: 'The Home Depot',
        url: 'https://www.homedepot.com/calculator/mulch',
        materials: ['mulch', 'soil', 'concrete'],
        status: 'pending',
      },
      {
        id: 'lowes',
        name: "Lowe's",
        url: 'https://www.lowes.com/n/calculators/concrete-slabs-calculator',
        materials: ['concrete', 'mulch', 'soil'],
        status: 'pending',
      },
      {
        id: 'yardtally',
        name: 'YardTally',
        url: '/calculators/concrete-calculator/',
        materials: ['concrete', 'gravel', 'mulch', 'soil'],
        status: 'pending',
      },
    ],
    observations: [],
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
        label: 'QUIKRETE online concrete calculator',
        href: 'https://www.quikrete.com/calculator/main.asp',
        usedFor: 'Manufacturer calculator URL for the study panel (outputs pending owner file)',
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
          '33.33 cubic feet, or 1.235 cubic yards, before any waste factor. That is 10 × 10 × (4 ÷ 12). Bag counts then depend on the published yield of the mix you buy.',
      },
      {
        question: 'Why do bag counts disagree between calculators?',
        answer:
          'Most often because tools either divide volume by manufacturer yield (about 0.60 cu ft per 80 lb bag) or convert volume to weight with a density assumption and divide by bag weight. Waste factors and rounding (ceil vs fractional bags) add more spread. This study records which method each tool appears to use once verified outputs are filled in.',
      },
      {
        question: 'Should I add a waste factor?',
        answer:
          'For DIY bag pours, 5–10% extra for uneven base and spillage is common planning practice. YardTally’s concrete and gravel tools default to 10% and show it in the UI. Manufacturer calculators often print the bare yield and tell you waste is not included—read the note on the page you use.',
      },
      {
        question: 'Is this study finished?',
        answer:
          'Baseline math and methodology are complete. Competitor comparison cells stay marked pending until a verified observation file from the owner’s assistant is merged. We do not invent third-party outputs.',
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
