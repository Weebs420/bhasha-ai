import { LearnerOnboardingState } from './productBlueprint';
import { RecurringError, ScenarioProgressRecord } from '../types';

export type ArchitectureStatus = 'Live Local' | 'API Ready' | 'Planned External';

export interface MicroLessonLine {
  speaker: string;
  text: string;
  banglaCue: string;
}

export interface MicroLesson {
  id: string;
  language: string;
  speechLocale: string;
  pillar: 'Understand' | 'Learn' | 'Practice' | 'Improve' | 'Demonstrate';
  category: 'Workplace' | 'Interview' | 'Listening' | 'Everyday' | 'Slang & Culture' | 'Grammar';
  durationSec: number;
  title: string;
  banglaTitle: string;
  register: string;
  lines: MicroLessonLine[];
  keyPhrase: string;
  banglaExplanation: string;
  takeaway: string;
  scenarioId?: string;
  errorKeywords: string[];
  goalKeywords: string[];
}

export interface RankedMicroLesson {
  lesson: MicroLesson;
  score: number;
  reasons: string[];
}

export const MICRO_LESSONS: MicroLesson[] = [
  {
    id: 'ml_en_walkthrough',
    language: 'English',
    speechLocale: 'en-US',
    pillar: 'Understand',
    category: 'Workplace',
    durationSec: 45,
    title: 'Asking for clarity without sounding blunt',
    banglaTitle: 'রুক্ষ না শুনিয়ে সহজভাবে বুঝে নেওয়া',
    register: 'Polite Workplace',
    lines: [
      { speaker: 'Lead', text: 'Let us ship the revised API spec before standup.', banglaCue: 'স্ট্যান্ডআপের আগে আপডেট স্পেক পাঠাতে বলছে।' },
      { speaker: 'You', text: 'Could you walk me through the two new fields quickly?', banglaCue: 'দুটো নতুন ফিল্ড একটু ধাপে ধাপে বুঝিয়ে দিতে বলুন।' },
      { speaker: 'Lead', text: 'Sure — I added locale and tone tags for Bangla-first routing.', banglaCue: 'সহজভাবে তথ্য পরিষ্কার হলো।' },
    ],
    keyPhrase: 'Could you walk me through that quickly?',
    banglaExplanation: '"Explain again" বলার চেয়ে "walk me through" অনেক বেশি ভদ্র ও পেশাদার।',
    takeaway: 'Soften workplace requests with "Could you..." + a short scope ("quickly", "the two fields").',
    scenarioId: 'workplace_deadline',
    errorKeywords: ['tone', 'polite', 'blunt', 'modal', 'request'],
    goalKeywords: ['workplace', 'remote', 'tech', 'office'],
  },
  {
    id: 'ml_en_star_interview',
    language: 'English',
    speechLocale: 'en-US',
    pillar: 'Demonstrate',
    category: 'Interview',
    durationSec: 55,
    title: 'Opening a STAR interview answer calmly',
    banglaTitle: 'ইন্টারভিউ উত্তর শান্ত ও গুছিয়ে শুরু করা',
    register: 'Formal Interview',
    lines: [
      { speaker: 'Interviewer', text: 'Tell me about a tough deadline you handled.', banglaCue: 'কঠিন সময়সীমা সামলানোর অভিজ্ঞতা জানতে চাইছে।' },
      { speaker: 'You', text: 'Sure. When our checkout crashed before launch, I split the debugging with QA and shipped a clean fix in four hours.', banglaCue: 'পরিস্থিতি → নিজের কাজ → ফলাফল।' },
    ],
    keyPhrase: 'When that happened, I focused on… and delivered…',
    banglaExplanation: 'লম্বা ভূমিকা না দিয়ে এক বাক্যে পরিস্থিতি, নিজের পদক্ষেপ ও ফলাফল বলুন।',
    takeaway: 'Lead with Situation + Action + Result in under 20 seconds so listeners stay engaged.',
    scenarioId: 'interview_gap',
    errorKeywords: ['tense', 'past', 'structure', 'filler', 'clarity'],
    goalKeywords: ['university', 'ielts', 'interview', 'workplace', 'career'],
  },
  {
    id: 'ml_en_deadline_push',
    language: 'English',
    speechLocale: 'en-US',
    pillar: 'Practice',
    category: 'Workplace',
    durationSec: 40,
    title: 'Delaying a deadline while keeping trust',
    banglaTitle: 'বিশ্বাস বজায় রেখে ডেডলাইন বাড়ানো',
    register: 'Professional Neutral',
    lines: [
      { speaker: 'You', text: 'I noticed one edge case in testing. To ship cleanly, could we push Thursday’s review to Friday morning?', banglaCue: 'কারণ + নতুন নির্দিষ্ট সময় দিন।' },
      { speaker: 'Manager', text: 'Thanks for flagging early — Friday morning works.', banglaCue: 'আগে জানালে আস্থা বাড়ে।' },
    ],
    keyPhrase: 'To ship cleanly, could we push this to Friday morning?',
    banglaExplanation: 'শুধু "I am late" না বলে সমাধান ও নতুন সময় একসাথে বললে পেশাদারিত্ব প্রকাশ পায়।',
    takeaway: 'Always pair a delay notice with (1) the reason and (2) a realistic new time.',
    scenarioId: 'workplace_deadline',
    errorKeywords: ['tone', 'preposition', 'modal', 'hesitation'],
    goalKeywords: ['workplace', 'remote', 'tech'],
  },
  {
    id: 'ml_bn_dhaka_slang',
    language: 'English',
    speechLocale: 'en-US',
    pillar: 'Learn',
    category: 'Slang & Culture',
    durationSec: 35,
    title: 'Translating Dhaka "প্যারা নাই, চিল!" naturally',
    banglaTitle: 'ঢাকার স্ল্যাং "প্যারা নাই, চিল!" এর স্বাভাবিক ইংরেজি',
    register: 'Casual Peer',
    lines: [
      { speaker: 'Friend', text: 'প্যারা নাই, চিল! আমি স্লাইডটা দেখে নিচ্ছি।', banglaCue: 'বন্ধুদের আড্ডায় চাপ কমানোর কথা।' },
      { speaker: 'Natural EN', text: 'No worries, take it easy — I’ve got the slides covered.', banglaCue: 'অক্ষরে অক্ষরে অনুবাদ না করে ভাব প্রকাশ।' },
    ],
    keyPhrase: 'No worries, I’ve got it covered.',
    banglaExplanation: 'অক্ষরে অক্ষরে "No trouble, chill" না বলে স্বাভাবিক কথ্য ইংরেজিতে "No worries, I’ve got it covered" বলুন।',
    takeaway: 'Save slang for friends; in class or office switch to "Don’t worry, I’ll handle this part."',
    errorKeywords: ['literal', 'register', 'slang', 'idiom'],
    goalKeywords: ['daily', 'confidence', 'campus', 'travel'],
  },
  {
    id: 'ml_en_active_listening',
    language: 'English',
    speechLocale: 'en-US',
    pillar: 'Improve',
    category: 'Listening',
    durationSec: 50,
    title: 'Paraphrasing back to avoid misunderstandings',
    banglaTitle: 'ভুল বোঝাবুঝি এড়াতে শুনে নিজের ভাষায় বলা',
    register: 'Neutral Collaborative',
    lines: [
      { speaker: 'Teammate', text: 'So we’re keeping the free tier offline, and syncing only when opted in.', banglaCue: 'মূল সিদ্ধান্তটা মনোযোগ দিয়ে শুনুন।' },
      { speaker: 'You', text: 'Just to make sure I heard you right — core packs stay offline, and sync is opt-in only, correct?', banglaCue: 'সংক্ষেপে ফিরিয়ে বললে নিশ্চিত হওয়া যায়।' },
    ],
    keyPhrase: 'Just to make sure I heard you right…',
    banglaExplanation: 'বড় কথা শেষে "Just to make sure..." দিয়ে সারাংশ বললে ইংরেজি শোনা ও বলা দুটোই শক্তিশালী হয়।',
    takeaway: 'Paraphrasing buys thinking time and proves active listening.',
    errorKeywords: ['listening', 'comprehension', 'question', 'paraphrase'],
    goalKeywords: ['university', 'workplace', 'daily', 'ielts'],
  },
  {
    id: 'ml_en_articles_fix',
    language: 'English',
    speechLocale: 'en-US',
    pillar: 'Improve',
    category: 'Grammar',
    durationSec: 40,
    title: 'Fixing missing a / an / the for Bangla speakers',
    banglaTitle: 'বাংলাভাষীদের সাধারণ আর্টিকেল (a/an/the) ভুল ঠিক করা',
    register: 'Grammar Focus',
    lines: [
      { speaker: 'Common slip', text: 'I am university student looking for job.', banglaCue: 'বাংলায় আর্টিকেল নেই বলে ইংরেজিতে বাদ পড়ে যায়।' },
      { speaker: 'Natural fix', text: 'I am a university student looking for a job.', banglaCue: 'একবচন গণনাযোগ্য শব্দের আগে a/an বসবে।' },
    ],
    keyPhrase: 'a university student · a job · the report',
    banglaExplanation: 'বাংলায় "আমি ছাত্র" বলতে আর্টিকেল লাগে না, কিন্তু ইংরেজিতে একবচন noun-এর আগে প্রায়ই a/an/the দরকার।',
    takeaway: 'Pause before singular countable nouns and ask: specific ("the") or any one ("a/an")?',
    errorKeywords: ['article', 'grammar', 'a/an', 'the', 'noun'],
    goalKeywords: ['university', 'ielts', 'workplace', 'daily'],
  },
  {
    id: 'ml_es_polite_ask',
    language: 'Spanish',
    speechLocale: 'es-ES',
    pillar: 'Understand',
    category: 'Everyday',
    durationSec: 38,
    title: 'Polite everyday requests in Spanish',
    banglaTitle: 'স্প্যানিশে ভদ্রভাবে কিছু চাওয়ার সহজ নিয়ম',
    register: 'Polite Everyday',
    lines: [
      { speaker: 'Spanish', text: '¿Me podría repetir eso más despacio, por favor?', banglaCue: 'উচ্চারণ: মে পোদ্রিয়া রেপেতির এসো মাস দেস্পাসিও, পোর ফাভোর?' },
      { speaker: 'Bangla', text: 'দয়া করে এটা আরেকটু ধীরে বলবেন?', banglaCue: 'নতুন ভাষা শেখার সময় সেরা রক্ষাকবচ।' },
    ],
    keyPhrase: '¿Me podría repetir eso más despacio?',
    banglaExplanation: 'ধীরে বলতে অনুরোধ করতে "más despacio" (আরও ধীরে) খুবই কাজের শব্দগুচ্ছ।',
    takeaway: 'Memorize speed-control phrases first so real conversations never overwhelm you.',
    errorKeywords: ['speed', 'polite', 'listening'],
    goalKeywords: ['travel', 'daily'],
  },
  {
    id: 'ml_de_meeting_intro',
    language: 'German',
    speechLocale: 'de-DE',
    pillar: 'Learn',
    category: 'Workplace',
    durationSec: 42,
    title: 'Joining a German call politely (Sie form)',
    banglaTitle: 'জার্মান মিটিংয়ে ভদ্রভাবে (Sie) পরিচিত হওয়া',
    register: 'Formal (Sie)',
    lines: [
      { speaker: 'German', text: 'Guten Tag! Ich bin Tariq. Freut mich, Sie kennenzulernen.', banglaCue: 'বাংলায় "আপনি" বোঝাতে জার্মানে Sie ব্যবহার হয়।' },
      { speaker: 'Bangla', text: 'শুভ দিন! আমি তারিক। আপনার সাথে পরিচিত হয়ে ভালো লাগলো।', banglaCue: 'অফিসে বা অপরিচিতদের সাথে Sie বাধ্যতামূলক।' },
    ],
    keyPhrase: 'Freut mich, Sie kennenzulernen.',
    banglaExplanation: 'বাংলায় "তুমি" আর "আপনি"র মতোই জার্মানে "du" এবং ভদ্র "Sie" আলাদা রাখা জরুরি।',
    takeaway: 'When unsure in Germany, start with "Sie" until the other person invites "du".',
    errorKeywords: ['register', 'formal', 'pronoun'],
    goalKeywords: ['workplace', 'university', 'travel'],
  },
  {
    id: 'ml_ja_soft_thanks',
    language: 'Japanese',
    speechLocale: 'ja-JP',
    pillar: 'Understand',
    category: 'Everyday',
    durationSec: 36,
    title: 'Natural apologies vs thanks in Japanese',
    banglaTitle: 'জাপানিতে "Sumimasen" কখন ধন্যবাদ আর কখন ক্ষমা',
    register: 'Polite Desu/Masu',
    lines: [
      { speaker: 'Japanese', text: 'すみません、道を教えていただけますか？ (Sumimasen, michi o oshiete itadakemasu ka?)', banglaCue: 'উচ্চারণ: সুমিমাসেন, মিচি ও ওশিয়েতে ইতাদাকেমাস কা?' },
      { speaker: 'Bangla', text: 'একটু শুনবেন, রাস্তাটা কি দেখিয়ে দিতে পারবেন?', banglaCue: 'শুরুতে Sumimasen বলা মানেই বিনয়।' },
    ],
    keyPhrase: 'すみません (Sumimasen)',
    banglaExplanation: 'বাংলায় যেমন "ভাই, একটু শুনবেন" বলি, জাপানিতে কাউকে ডাকতে বা কৃতজ্ঞতা জানাতে Sumimasen ব্যবহৃত হয়।',
    takeaway: 'Think of Sumimasen as a polite attention-opener, not only "I am sorry".',
    errorKeywords: ['register', 'polite', 'culture'],
    goalKeywords: ['travel', 'daily'],
  },
  {
    id: 'ml_fr_coffee_order',
    language: 'French',
    speechLocale: 'fr-FR',
    pillar: 'Practice',
    category: 'Everyday',
    durationSec: 35,
    title: 'Why French greetings always come first',
    banglaTitle: 'ফ্রেঞ্চ কথোপকথনে শুরুতে "Bonjour" বলা কেন জরুরি',
    register: 'Polite Everyday',
    lines: [
      { speaker: 'French', text: 'Bonjour, je voudrais un café, s’il vous plaît.', banglaCue: 'উচ্চারণ: বোঁজুর, জ্য ভুদ্রে আঁ কাফে, সিল ভু প্লে।' },
      { speaker: 'Bangla', text: 'নমস্কার/আসসালামু আলাইকুম, আমি এক কাপ কফি নিতে চাই, দয়া করে।', banglaCue: 'শুরুতে Bonjour বাদ দিলে অভদ্র মনে হয়।' },
    ],
    keyPhrase: 'Bonjour, je voudrais… s’il vous plaît.',
    banglaExplanation: 'ফ্রান্সে যেকোনো দোকানে প্রশ্ন করার আগে "Bonjour" বলা বাধ্যতামূলক সৌজন্য।',
    takeaway: 'Always open with Bonjour + soften your request with "je voudrais" (I would like).',
    errorKeywords: ['polite', 'greeting', 'register'],
    goalKeywords: ['travel', 'daily'],
  },
  {
    id: 'ml_zh_tone_intro',
    language: 'Chinese',
    speechLocale: 'zh-CN',
    pillar: 'Learn',
    category: 'Listening',
    durationSec: 40,
    title: 'Slow down Chinese tones with one key phrase',
    banglaTitle: 'চীনা ভাষায় দ্রুত কথা হলে ধীরে বলার অনুরোধ',
    register: 'Polite Everyday',
    lines: [
      { speaker: 'Chinese', text: '请说慢一点，谢谢。(Qǐng shuō màn yīdiǎn, xièxie.)', banglaCue: 'উচ্চারণ: ছিং শুও মান ইদিয়ান, শিয়ে-শিয়ে।' },
      { speaker: 'Bangla', text: 'দয়া করে একটু ধীরে বলুন, ধন্যবাদ।', banglaCue: 'সুর (tone) ধরার জন্য সময় নিন।' },
    ],
    keyPhrase: '请说慢一点 (Qǐng shuō màn yīdiǎn)',
    banglaExplanation: 'ম্যান্ডারিনে সুর বদলালে অর্থ বদলে যায়, তাই শুরুতে ধীরে শোনা সবচেয়ে বড় কৌশল।',
    takeaway: 'Practice tone pairs slowly before speeding up your speaking pace.',
    errorKeywords: ['listening', 'pronunciation', 'speed'],
    goalKeywords: ['travel', 'university', 'workplace'],
  },
  {
    id: 'ml_pt_warm_reply',
    language: 'Portuguese',
    speechLocale: 'pt-BR',
    pillar: 'Practice',
    category: 'Everyday',
    durationSec: 34,
    title: 'Warm everyday greeting in Portuguese',
    banglaTitle: 'পর্তুগিজে আন্তরিক কুশল বিনিময়',
    register: 'Warm Everyday',
    lines: [
      { speaker: 'Portuguese', text: 'Tudo bem? Obrigado pela sua ajuda!', banglaCue: 'উচ্চারণ: তুদু বেং? ওব্রিগাদু পেলা সুয়া আজুদা!' },
      { speaker: 'Bangla', text: 'সব ভালো? আপনার সাহায্যের জন্য ধন্যবাদ!', banglaCue: 'ব্রাজিল ও পর্তুগাল দুই জায়গাতেই দারুণ প্রচলিত।' },
    ],
    keyPhrase: 'Tudo bem? / Obrigado(a) pela ajuda!',
    banglaExplanation: 'পুরুষেরা "Obrigado", নারীরা "Obrigada" বলেন — ছোট এই পার্থক্যটা লক্ষ্য রাখুন।',
    takeaway: 'Match -o / -a endings to the speaker when thanking in Portuguese.',
    errorKeywords: ['grammar', 'greeting', 'gender'],
    goalKeywords: ['travel', 'daily'],
  },
];

export interface RecommendationContext {
  onboarding: LearnerOnboardingState | null;
  recurringErrors: RecurringError[];
  scenarioProgress: Record<string, ScenarioProgressRecord>;
  completedLessonIds: string[];
  skippedLessonIds: string[];
}

/**
 * Transparent local recommendation engine inspired by personalized discovery systems,
 * running strictly on privacy-preserving local learner signals (no raw transcripts).
 */
export function rankMicroLessons(
  lessons: MicroLesson[],
  ctx: RecommendationContext
): RankedMicroLesson[] {
  const targetLang = ctx.onboarding?.targetLanguage?.toLowerCase() ?? 'english';
  const goal = ctx.onboarding?.goal?.toLowerCase() ?? '';
  const openErrors = ctx.recurringErrors
    .filter((e) => !e.resolved)
    .map((e) => e.pattern.toLowerCase());
  const independentTurns = Object.values(ctx.scenarioProgress).reduce(
    (sum, p) => sum + p.independentTurns,
    0
  );

  return lessons
    .filter((l) => !ctx.skippedLessonIds.includes(l.id))
    .map((lesson) => {
      let score = 10;
      const reasons: string[] = [];

      if (lesson.language.toLowerCase() === targetLang) {
        score += 35;
        reasons.push(`Matches target language (${lesson.language})`);
      }

      if (goal && lesson.goalKeywords.some((k) => goal.includes(k))) {
        score += 20;
        reasons.push(`Aligned with goal: ${ctx.onboarding?.goal}`);
      }

      const matchedError = openErrors.find((err) =>
        lesson.errorKeywords.some((k) => err.includes(k))
      );
      if (matchedError) {
        score += 30;
        reasons.push(`Targets open error pattern (${matchedError})`);
      }

      if (independentTurns < 2 && (lesson.pillar === 'Practice' || lesson.pillar === 'Demonstrate')) {
        score += 18;
        reasons.push('Builds independent demonstration confidence');
      }

      if (!ctx.completedLessonIds.includes(lesson.id)) {
        score += 12;
      } else {
        score -= 25;
        reasons.push('Already completed — shown for quick refresh');
      }

      if (reasons.length === 0) {
        reasons.push(`Core ${lesson.pillar} micro-lesson explained through Bangla`);
      }

      return { lesson, score, reasons };
    })
    .sort((a, b) => b.score - a.score);
}

export interface ArchitectureNode {
  name: string;
  detail: string;
  status: ArchitectureStatus;
}

export interface ArchitectureLayer {
  id: string;
  title: string;
  subtitle: string;
  tiktokPatternAdapted: string;
  nodes: ArchitectureNode[];
}

export const INTEGRATED_CAPABILITIES = [
  {
    id: 'cap_coach',
    title: 'AI Communication Coaching',
    detail: 'Contextual translation, Bangla-first explanations, and personalized correction.',
  },
  {
    id: 'cap_feed',
    title: 'Personalized Learning Feed',
    detail: 'Short educational micro-lessons, listening exercises, and capped daily sessions.',
  },
  {
    id: 'cap_structured',
    title: 'Structured Learning',
    detail: 'Seven-language curricula, SM-2 vocabulary, grammar, and communication simulations.',
  },
  {
    id: 'cap_progress',
    title: 'Progress Intelligence',
    detail: 'Five-axis skill analytics, diagnostics, and independent communication assessments.',
  },
  {
    id: 'cap_human',
    title: 'Human Coaching',
    detail: 'Verified mentors, structured session briefs, and default-OFF privacy-preserving referrals.',
  },
];

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'pillars_media',
    title: 'Learning Pillars & Learning Media',
    subtitle: 'Understand · Learn · Practice · Improve · Demonstrate + Short Micro-Lessons',
    tiktokPatternAdapted: 'Adopts short-form micro-lesson pacing and bilingual captions for focused learning — never endless entertainment scrolling.',
    nodes: [
      { name: 'UNDERSTAND', detail: 'Contextual translation, tone presets, literal breakdown, and Bangla-first notes.', status: 'Live Local' },
      { name: 'LEARN', detail: '84 curriculum topics across 7 languages, SM-2 flashcards, phrasebook, and expression library.', status: 'Live Local' },
      { name: 'PRACTICE', detail: '5-domain roleplay simulator, active listening lab, question builder, and grammar loops.', status: 'Live Local' },
      { name: 'IMPROVE', detail: 'Timed 4-skill diagnostic, tutor quality checks, recurring error tracking, and 7-day report.', status: 'Live Local' },
      { name: 'DEMONSTRATE', detail: 'Separates unassisted independent turns from hinted/guided turns.', status: 'Live Local' },
      { name: 'LEARNING MEDIA', detail: 'Capped daily micro-lesson feed with real audio playback, Bangla cues, Save, and Roleplay handoffs.', status: 'Live Local' },
    ],
  },
  {
    id: 'ai_engine',
    title: 'AI & Learning Intelligence Engine',
    subtitle: 'Personalization · Recommendation · Diagnostics · NLP · Speech AI',
    tiktokPatternAdapted: 'Adopts multi-signal ranking with full transparency: every feed recommendation shows why it appeared using local signals only.',
    nodes: [
      { name: 'Personalization', detail: 'Adapts Today’s Plan and feed order from onboarding goal, target language, and daily minutes.', status: 'Live Local' },
      { name: 'Recommendation', detail: 'Deterministic client-side scorer matching open error categories and under-practiced pillars.', status: 'Live Local' },
      { name: 'Diagnostics', detail: 'Timed 4-skill placement checks and 5-axis skill radar with no arbitrary single fluency score.', status: 'Live Local' },
      { name: 'NLP / Translation AI', detail: 'Server proxy routes (/api/translate, /api/tutor/chat) backed by Gemini when GEMINI_API_KEY is set.', status: 'API Ready' },
      { name: 'Speech AI & Audio', detail: 'Browser Web Speech synthesis/dictation today; cloud low-latency STT/TTS ready for production scale.', status: 'API Ready' },
    ],
  },
  {
    id: 'backend_infra',
    title: 'Backend & Data Infrastructure',
    subtitle: 'APIs · Databases · Event Processing · Storage · Video Pipeline',
    tiktokPatternAdapted: 'Separates stateless AI inference, event aggregation, and CDN-ready media delivery for clean future horizontal scaling.',
    nodes: [
      { name: 'Express API Layer', detail: '/api/health, /api/translate, and /api/tutor/chat with server-side secret isolation.', status: 'Live Local' },
      { name: 'Local Event Processing', detail: 'Timestamped learner activity log powering real 7-day bars and 7-step journey state.', status: 'Live Local' },
      { name: 'Browser Storage & Offline Packs', detail: 'Local persistence plus 16 offline packs and 3 Bangla regional dialect packs.', status: 'Live Local' },
      { name: 'Firebase / Cloud Sync', detail: 'Cross-device accounts, Firestore persistence, and server event ingestion for launch cohort.', status: 'Planned External' },
      { name: 'Video Transcoding & CDN', detail: 'Adaptive HLS/short-clip streaming for mentor-recorded lessons at production scale.', status: 'Planned External' },
    ],
  },
  {
    id: 'privacy_qa',
    title: 'Privacy, Security & Quality Control',
    subtitle: 'Consent · Encryption · Moderation · QA · Monitoring',
    tiktokPatternAdapted: 'Replaces opaque behavioral profiling with default-OFF consent, zero raw transcript logging, and 3-layer human QA.',
    nodes: [
      { name: 'Consent Controls', detail: 'Default-OFF opt-in switch for AI-to-Human coaching metadata bridge.', status: 'Live Local' },
      { name: 'Privacy & Data Controls', detail: 'Coarse error categories only, Gemini store: false, export/reset Privacy Center.', status: 'Live Local' },
      { name: '3-Layer Human QA', detail: 'Automated quality checks, mentor rubric standards, and transcript-free concern logging.', status: 'Live Local' },
      { name: 'Production Security & App Check', detail: 'Play Integrity / App Check enforcement, rate limits, and automated moderation pipeline.', status: 'Planned External' },
      { name: 'Monitoring & Cost Guardrails', detail: 'AI cost-per-learner telemetry, latency SLAs, and Phase 6 launch gate verification.', status: 'Planned External' },
    ],
  },
];
