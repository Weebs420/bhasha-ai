export interface ProductPillar {
  id: string;
  title: string;
  summary: string;
}

export const PRODUCT_PILLARS: ProductPillar[] = [
  { id: 'understand', title: 'Understand', summary: 'Context-aware translation and Bangla-first explanations.' },
  { id: 'learn', title: 'Learn', summary: 'Vocabulary, grammar, collocations, register, and 7-language curricula.' },
  { id: 'practice', title: 'Practice', summary: 'Real-world communication simulations, active listening, and question building.' },
  { id: 'improve', title: 'Improve', summary: 'AI diagnostics, response quality checks, structured corrections, and weekly reports.' },
  { id: 'demonstrate', title: 'Demonstrate', summary: 'Independent communication assessments and longitudinal progress evidence.' },
];

export const VISION_JOURNEY_STEPS = [
  'Translate',
  'Understand',
  'Listen',
  'Practice',
  'Speak',
  'Remember',
] as const;

export interface StrategicDecision {
  id: number;
  title: string;
  status: 'Built' | 'Local Only' | 'Pending External';
  note: string;
}

export const STRATEGIC_DECISIONS: StrategicDecision[] = [
  { id: 1, title: 'Bangla-first communication coaching (not word-for-word translation)', status: 'Built', note: 'Core Translate, Tutor, Phrasebook, and Guide flows.' },
  { id: 2, title: 'North Star: Weekly Independent Communication Demonstrations', status: 'Built', note: 'Separates unassisted turns from hinted/guided turns.' },
  { id: 3, title: 'Always-free core translation, offline packs, and basic SM-2 review', status: 'Built', note: 'No paywall blocking the first complete learning loop.' },
  { id: 4, title: '7 structured target languages explained through Bangla', status: 'Built', note: 'English, Spanish, Portuguese, French, German, Chinese, Japanese (84 topics).' },
  { id: 5, title: 'No arbitrary single overall fluency number on scorecards', status: 'Built', note: '5 separate skill axes tracked longitudinally.' },
  { id: 6, title: 'Local-first privacy & zero raw transcript logging', status: 'Built', note: 'Browser localStorage; server Gemini uses store: false.' },
  { id: 7, title: 'Default-OFF consent for AI-to-Human coaching metadata bridge', status: 'Built', note: 'Shares only coarse skill/error categories when opted in.' },
  { id: 8, title: 'Willingness-to-pay pricing hypotheses (৳199 / ৳249 / ৳299)', status: 'Local Only', note: 'Marked research-only; no live billing connected.' },
  { id: 9, title: 'Live production App Check & secrets deployment', status: 'Pending External', note: 'Configure GEMINI_API_KEY and prod security outside preview.' },
  { id: 10, title: '30–50 student campus closed beta & live mentor verification', status: 'Pending External', note: 'Requires manual coach vetting and field cohort study.' },
];

export const WTP_RESEARCH_OFFERS = [
  { id: 'wtp_199', price: '৳199', period: '/ month', label: 'Student Hypothesis A', summary: 'Core Bangla-first Plus access + extended AI tutor allowance & 7-language roadmap.' },
  { id: 'wtp_249', price: '৳249', period: '/ month', label: 'Baseline Hypothesis B', summary: 'Plus access + advanced diagnostics, roleplay packs, and longitudinal skill reports.' },
  { id: 'wtp_299', price: '৳299', period: '/ month', label: 'Max Hypothesis C', summary: 'Higher monthly AI tutor caps + priority mentor prep briefs and course checkpoints.' },
];

export const ROADMAP_PHASES = [
  { phase: 'Phase 1', window: 'W1–W2', title: 'Core Translation & Bangla-First UX', status: 'Complete' },
  { phase: 'Phase 2', window: 'W3–W4', title: 'Vocabulary, SM-2 & Expression Library', status: 'Complete' },
  { phase: 'Phase 3', window: 'W5–W6', title: 'Roleplay, Listening Lab & Question Builder', status: 'Complete' },
  { phase: 'Phase 4', window: 'W7–W8', title: 'AI Tutor, Quality Engine & Recurring Errors', status: 'Complete' },
  { phase: 'Phase 5', window: 'W9–W10', title: 'Scorecard, Weekly Report & Coaching Bridge', status: 'Complete' },
  { phase: 'Phase 6', window: 'W11–W12', title: 'Launch Gates, Live Billing & Campus Beta (30–50)', status: 'Pending External' },
];

export const OUTCOME_KPIS = [
  'Weekly Independent Communication Demonstrations',
  'First-Loop Completion Rate (Translate → Practice → Review)',
  'D7 / D30 Learner Retention',
  'SM-2 Flashcard Recall Rate',
  'Hinted-to-Independent Turn Conversion',
  'Recurring Error Resolution Rate',
  'Active Listening Comprehension Accuracy',
  'AI Response Quality Caution Rate',
  'AI Cost per Active Learner',
  'Opt-in Mentor Bridge Conversion',
  'Willingness-to-Pay Selection (৳199 / ৳249 / ৳299)',
];

export const LAUNCH_GATE_ITEMS = [
  { id: 'gate_env', label: 'Production Gemini API key configured in server secrets (never client)' },
  { id: 'gate_appcheck', label: 'App Check / Play Integrity token enforcement enabled on live endpoints' },
  { id: 'gate_billing', label: 'Verified billing receipt validation connected to entitlements' },
  { id: 'gate_qa', label: 'Manual credential verification completed for paid human coaches' },
  { id: 'gate_privacy', label: 'Privacy Center disclosures verified (default-OFF mentor sharing, no raw logs)' },
  { id: 'gate_beta', label: '30–50 student campus closed beta completed with retention & WTP readout' },
];

export const QA_THREE_LAYERS = [
  { layer: 'Layer 1', title: 'Automated Checks', detail: 'AI response quality & caution rules, register checks, and privacy filters.' },
  { layer: 'Layer 2', title: 'Peer & Mentor Rubric', detail: 'Standardized rubric grading clarity, listening, tone, and actionable feedback.' },
  { layer: 'Layer 3', title: 'Manual Verification & Escalation', detail: 'Credential checks and transcript-free complaint review workflow.' },
];

export const COACH_QUALITY_STANDARDS = [
  'Explains nuances using Bangla-first clarity without shaming slips.',
  'Separates independent learner evidence from guided/hinted practice.',
  'Corrects high-impact patterns before minor stylistic details.',
  'Matches tone and register (casual, neutral, formal) to real context.',
  'Never fabricates CEFR certifications or personality claims.',
  'Ends every session with one concrete next speaking/writing loop.',
  'Respects privacy — never requests or exports raw private transcripts.',
];

export interface SimulatorDomain {
  id: string;
  title: string;
  banglaCue: string;
  starterPrompt: string;
  scenarioId?: string;
}

export const SIMULATOR_DOMAINS: SimulatorDomain[] = [
  {
    id: 'interviews',
    title: 'Interviews',
    banglaCue: 'নিজের শক্তি ও অভিজ্ঞতা আত্মবিশ্বাসের সাথে তুলে ধরুন।',
    starterPrompt: 'Tell me about a time you solved a difficult problem on a team.',
    scenarioId: 'interview_gap',
  },
  {
    id: 'presentations',
    title: 'University Presentations',
    banglaCue: 'মূল বক্তব্য সহজভাবে শুরু করে যুক্তি দিয়ে এগিয়ে যান।',
    starterPrompt: 'In this slide, I want to walk you through our three main findings.',
  },
  {
    id: 'workplace',
    title: 'Workplace Conversations',
    banglaCue: 'সহকর্মীদের সাথে ভদ্রভাবে সময়সীমা ও মতামত আলোচনা করুন।',
    starterPrompt: 'Could we push Thursday’s review back slightly so QA can wrap up?',
    scenarioId: 'workplace_deadline',
  },
  {
    id: 'customer_service',
    title: 'Customer Service',
    banglaCue: 'সমস্যা শুনে সহমর্মিতার সাথে সমাধানের ধাপ বলুন।',
    starterPrompt: 'I hear how frustrating that delay was — let me check your order right now.',
  },
  {
    id: 'travel',
    title: 'Travel Situations',
    banglaCue: 'দিকনির্দেশনা, ভাড়া বা জরুরি সাহায্য স্পষ্টভাবে জিজ্ঞাসা করুন।',
    starterPrompt: 'Excuse me, could you tell me the quickest way to the airport terminal?',
    scenarioId: 'daily_neighbor',
  },
];

export interface PlacementQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
}

export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  {
    id: 'pq1',
    prompt: 'Which reply sounds most natural to a colleague when you need a quick explanation?',
    options: [
      'Give me your explanation now.',
      'Could you walk me through that quickly?',
      'Please transmit your knowledge immediately.',
    ],
    correctIndex: 1,
  },
  {
    id: 'pq2',
    prompt: 'Which Bangla pronoun matches respectful communication with elders or leadership?',
    options: ['তুই', 'তুমি', 'আপনি'],
    correctIndex: 2,
  },
  {
    id: 'pq3',
    prompt: 'What does Dhaka Gen Z slang “প্যারা নাই, চিল!” mean naturally?',
    options: ['No stress, just chill!', 'I lost my notebook.', 'Please close the door.'],
    correctIndex: 0,
  },
];

export interface LearnerOnboardingState {
  completed: boolean;
  targetLanguage: string;
  goal: string;
  dailyMinutes: number;
  comfortLevel: string;
  placementScore: number;
}
