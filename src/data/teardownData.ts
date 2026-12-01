export type JourneyStageId = 'onboarding' | 'search' | 'checkout';

export interface InterviewNote {
  id: string;
  participant: string;
  role: string;
  frequency: string;
  stage: JourneyStageId;
  quote: string;
  painPoint: string;
  insight: string;
}

export interface JourneyStage {
  id: JourneyStageId;
  stepNumber: string;
  title: string;
  userAction: string;
  friction: string;
  dropOffRate: string;
  emotionLabel: string;
  linkedFixId: string;
}

export interface RiceFix {
  id: string;
  label: string;
  title: string;
  stage: JourneyStageId;
  reach: number;
  impact: number;
  confidence: number;
  effort: number;
  baselineScore: number;
  rationale: string;
  beforeSummary: string;
  afterSummary: string;
}

export interface ValidationMetric {
  label: string;
  before: string;
  after: string;
  delta: string;
}

export const CASE_STUDY_META = {
  brandName: 'TearDown Studio',
  projectTitle: 'Project 1: Product Teardown & Redesign',
  appName: 'FreshCart',
  appCategory: '15-Minute Grocery Delivery App',
  skills: [
    'User Research',
    'Problem Framing',
    'Figma Wireframing',
    'RICE Prioritization',
  ],
  hiringSignals: [
    {
      title: 'Evidence over assumptions',
      detail: 'Every friction point traces back to 5 moderated 1:1 user interviews.',
    },
    {
      title: 'Structured ranking over gut feel',
      detail: 'Candidate fixes are scored transparently with Reach, Impact, Confidence, and Effort.',
    },
    {
      title: 'Insight to validated prototype',
      detail: 'Top fixes are prototyped in an interactive Onboarding → Search → Checkout flow and re-tested.',
    },
  ],
};

export const INTERVIEWS: InterviewNote[] = [
  {
    id: 'u1',
    participant: 'Maya R.',
    role: 'Working parent, orders 4x/week',
    frequency: 'Daily',
    stage: 'onboarding',
    quote: 'I just want to check if avocados are in stock before I type my apartment buzzer and gate code.',
    painPoint: 'Mandatory 4-step address & phone verification gate before browsing catalog.',
    insight: 'Allow guest browsing by zip code first; defer full address entry to checkout.',
  },
  {
    id: 'u2',
    participant: 'Devon K.',
    role: 'Product designer, orders 3x/week',
    frequency: '3x / week',
    stage: 'search',
    quote: 'When I search "oat milk", I get 14 sponsored snacks before the actual milk appears.',
    painPoint: 'No dietary or in-stock quick filters; sponsored items bury exact-match staples.',
    insight: 'Pin exact-match staples and surface one-tap dietary/stock chips under search.',
  },
  {
    id: 'u3',
    participant: 'Priya S.',
    role: 'Graduate student, orders 2x/week',
    frequency: '2x / week',
    stage: 'checkout',
    quote: 'The delivery fee and tip jumped my total by $9 on the final screen, so I abandoned the cart.',
    painPoint: 'Hidden handling fees and forced tip selector appear only on the final payment sheet.',
    insight: 'Show an itemized live fee preview in the sticky cart bar before checkout.',
  },
  {
    id: 'u4',
    participant: 'Liam T.',
    role: 'Remote engineer, orders 5x/week',
    frequency: 'Daily',
    stage: 'search',
    quote: 'I buy the exact same 6 items every Monday, yet Search forgets my past basket.',
    painPoint: 'Zero repeat-purchase shortcuts inside the search overlay.',
    insight: 'Add a "Buy Again" horizontal strip directly inside the empty search state.',
  },
  {
    id: 'u5',
    participant: 'Elena M.',
    role: 'Nurse on rotating shifts',
    frequency: '4x / week',
    stage: 'checkout',
    quote: 'Selecting a delivery window resets my payment method every single time.',
    painPoint: 'Slot picker triggers a full form reload, clearing saved Apple Pay selection.',
    insight: 'Keep payment state persistent and default to the fastest available 15-min slot.',
  },
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 'onboarding',
    stepNumber: '01',
    title: 'Onboarding',
    userAction: 'Opens FreshCart to check item availability and delivery ETA.',
    friction: 'Blocked by mandatory account creation + full street address form before seeing any products.',
    dropOffRate: '38% drop-off',
    emotionLabel: 'Frustrated',
    linkedFixId: 'fix-2',
  },
  {
    id: 'search',
    stepNumber: '02',
    title: 'Search',
    userAction: 'Searches for daily staples ("oat milk", "sourdough") and filters by stock.',
    friction: 'Sponsored tiles push exact matches below the fold; no "Buy Again" or stock-only toggle.',
    dropOffRate: '27% reformulate',
    emotionLabel: 'Impatient',
    linkedFixId: 'fix-1',
  },
  {
    id: 'checkout',
    stepNumber: '03',
    title: 'Checkout',
    userAction: 'Reviews basket, picks 15-minute slot, and confirms payment.',
    friction: 'Surprise service fees appear late and changing delivery window wipes saved payment.',
    dropOffRate: '31% cart abandon',
    emotionLabel: 'Skeptical',
    linkedFixId: 'fix-3',
  },
];

// Baseline RICE formula: Math.round((Reach * Impact * Confidence) / Effort)
// Fix 1: (420 * 2 * 0.9) / 9 = 84
// Fix 2: (305 * 2 * 0.8) / 8 = 61
// Fix 3: (296 * 1.5 * 0.75) / 9 = 37
export const BASELINE_FIXES: RiceFix[] = [
  {
    id: 'fix-1',
    label: 'Fix 1',
    title: 'Exact-Match Search + "Buy Again" Bar',
    stage: 'search',
    reach: 420,
    impact: 2,
    confidence: 0.9,
    effort: 9,
    baselineScore: 84,
    rationale: 'Hits 100% of active shoppers every session; removes sponsored clutter and surfaces repeat staples in 1 tap.',
    beforeSummary: 'Sponsored snacks fill top 4 slots; zero repeat-item shortcuts.',
    afterSummary: 'Exact match pinned #1 + horizontal "Buy Again" chips + In-Stock filter.',
  },
  {
    id: 'fix-2',
    label: 'Fix 2',
    title: 'Zip-First Guest Browse (Defer Sign-Up)',
    stage: 'onboarding',
    reach: 305,
    impact: 2,
    confidence: 0.8,
    effort: 8,
    baselineScore: 61,
    rationale: 'Eliminates the #1 first-session abandonment wall reported by 4 of 5 interviewees.',
    beforeSummary: '4-step phone + full address gate before catalog.',
    afterSummary: 'Instant 5-digit zip check -> immediate catalog access.',
  },
  {
    id: 'fix-3',
    label: 'Fix 3',
    title: 'Upfront Fee Preview & Persistent Pay',
    stage: 'checkout',
    reach: 296,
    impact: 1.5,
    confidence: 0.75,
    effort: 9,
    baselineScore: 37,
    rationale: 'Prevents late-stage sticker shock and preserves Apple Pay state when switching delivery windows.',
    beforeSummary: 'Hidden $9 fees revealed at final tap; slot change resets card.',
    afterSummary: 'Transparent itemized total + locked 1-tap Apple Pay.',
  },
];

export const VALIDATION_METRICS: ValidationMetric[] = [
  {
    label: 'Time to first item in cart',
    before: '2m 18s',
    after: '34s',
    delta: '-75%',
  },
  {
    label: 'Onboarding → Search completion',
    before: '62%',
    after: '94%',
    delta: '+32 pts',
  },
  {
    label: 'Checkout task success (5 users)',
    before: '3 / 5',
    after: '5 / 5',
    delta: '100%',
  },
];

export const VALIDATION_LEARNINGS = [
  '5/5 test participants completed the Onboarding → Search → Checkout flow without hesitation once zip-only browsing was introduced.',
  'Pinning "Buy Again" chips inside Search cut repeat-basket assembly from 9 taps to 2 taps.',
  'Next iteration: surface substitution preferences inline on out-of-stock items before checkout.',
];
