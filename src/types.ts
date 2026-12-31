export type AppTab = 'translate' | 'practice' | 'vocab' | 'tutor' | 'coach' | 'guide';

export type ToneId = 'casual' | 'neutral' | 'formal';

export interface ToneOption {
  id: ToneId;
  label: string;
  hint: string;
}

export const TONE_OPTIONS: ToneOption[] = [
  { id: 'casual', label: 'Casual', hint: 'Friend mode' },
  { id: 'neutral', label: 'Neutral', hint: 'Everyday' },
  { id: 'formal', label: 'Formal', hint: 'Polished' },
];

export type TargetLanguageCode =
  | 'auto'
  | 'bn'
  | 'en-US'
  | 'en-GB'
  | 'es'
  | 'ar'
  | 'hi'
  | 'fr'
  | 'de'
  | 'ja'
  | 'ur'
  | 'zh'
  | 'ko'
  | 'pt'
  | 'it'
  | 'tr'
  | 'ru';

export interface LanguageOption {
  code: TargetLanguageCode;
  enumName: string;
  displayName: string;
  localizedName: string;
  flag: string;
  speechLocale: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'auto', enumName: 'AUTO_DETECT', displayName: 'Auto-Detect', localizedName: 'Detect language', flag: '🌐', speechLocale: 'en-US' },
  { code: 'bn', enumName: 'BANGLA', displayName: 'Bangla', localizedName: 'বাংলা', flag: '🇧🇩', speechLocale: 'bn-BD' },
  { code: 'en-US', enumName: 'ENGLISH_US', displayName: 'English (US)', localizedName: 'American English', flag: '🇺🇸', speechLocale: 'en-US' },
  { code: 'en-GB', enumName: 'ENGLISH_UK', displayName: 'English (UK)', localizedName: 'British English', flag: '🇬🇧', speechLocale: 'en-GB' },
  { code: 'es', enumName: 'SPANISH', displayName: 'Spanish', localizedName: 'Español', flag: '🇪🇸', speechLocale: 'es-ES' },
  { code: 'ar', enumName: 'ARABIC', displayName: 'Arabic', localizedName: 'العربية', flag: '🇸🇦', speechLocale: 'ar-SA' },
  { code: 'hi', enumName: 'HINDI', displayName: 'Hindi', localizedName: 'हिन्दी', flag: '🇮🇳', speechLocale: 'hi-IN' },
  { code: 'fr', enumName: 'FRENCH', displayName: 'French', localizedName: 'Français', flag: '🇫🇷', speechLocale: 'fr-FR' },
  { code: 'de', enumName: 'GERMAN', displayName: 'German', localizedName: 'Deutsch', flag: '🇩🇪', speechLocale: 'de-DE' },
  { code: 'ja', enumName: 'JAPANESE', displayName: 'Japanese', localizedName: '日本語', flag: '🇯🇵', speechLocale: 'ja-JP' },
  { code: 'ur', enumName: 'URDU', displayName: 'Urdu', localizedName: 'اردو', flag: '🇵🇰', speechLocale: 'ur-PK' },
  { code: 'zh', enumName: 'CHINESE', displayName: 'Chinese', localizedName: '中文', flag: '🇨🇳', speechLocale: 'zh-CN' },
  { code: 'ko', enumName: 'KOREAN', displayName: 'Korean', localizedName: '한국어', flag: '🇰🇷', speechLocale: 'ko-KR' },
  { code: 'pt', enumName: 'PORTUGUESE', displayName: 'Portuguese', localizedName: 'Português', flag: '🇧🇷', speechLocale: 'pt-BR' },
  { code: 'it', enumName: 'ITALIAN', displayName: 'Italian', localizedName: 'Italiano', flag: '🇮🇹', speechLocale: 'it-IT' },
  { code: 'tr', enumName: 'TURKISH', displayName: 'Turkish', localizedName: 'Türkçe', flag: '🇹🇷', speechLocale: 'tr-TR' },
  { code: 'ru', enumName: 'RUSSIAN', displayName: 'Russian', localizedName: 'Русский', flag: '🇷🇺', speechLocale: 'ru-RU' },
];

export const TARGET_LANGUAGES = LANGUAGES.filter((l) => l.code !== 'auto');

export interface TranslationResult {
  originalText: string;
  translation: string;
  literal: string;
  sourceLanguage: TargetLanguageCode;
  targetLanguage: TargetLanguageCode;
  tone: ToneId;
  pronunciation?: string;
  notes: string[];
  isGeminiPowered: boolean;
  detectedDialect?: string;
  detectedSourceLanguage?: string;
  engineVersion: string;
}

export interface TranslationHistoryItem {
  id: string;
  timestamp: number;
  sourceText: string;
  translatedText: string;
  sourceLanguage: TargetLanguageCode;
  targetLanguage: TargetLanguageCode;
  tone: ToneId;
  literal: string;
  pronunciation?: string;
  detectedDialect?: string;
  detectedSourceLanguage?: string;
  notes: string[];
  isGeminiPowered: boolean;
  engineVersion: string;
}

export interface PhrasebookEntry {
  id: number;
  bangla: string;
  english: string;
  category: 'genz' | 'slang' | 'idiom' | 'banglish' | 'regional' | 'filler' | 'interjection' | 'uncensored';
  example?: string;
  note?: string;
}

export interface VocabularyEntry {
  id: number;
  word: string;
  pos: string;
  cefr: string;
  inOxford3000: boolean;
  inOxford5000: boolean;
  banglaMeaning: string;
  exampleUs?: string;
  audioUs?: string;
}

export type FlashcardRating = 'AGAIN' | 'HARD' | 'GOOD' | 'EASY';

export interface FlashcardProgress {
  wordId: number;
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  nextReviewEpochMs: number;
  lastReviewedEpochMs: number;
  lastRating?: FlashcardRating;
}

export interface GrammarComparison {
  category: string;
  item1Label: string;
  item1Value: string;
  item2Label: string;
  item2Value: string;
  note?: string;
}

export interface GrammarTopic {
  id: string;
  categoryKey: string;
  title: string;
  subtitle: string;
  description: string;
  comparisons: GrammarComparison[];
  tips: string[];
}

export interface NewsItem {
  id: number;
  sourceUrl: string;
  sourceName: string;
  titleBn: string;
  titleEn: string;
  summaryBn: string;
  summaryEn: string;
  publishedTimeAgo: string;
}

export type CommunicationCategory = 'ALL' | 'EMPATHY' | 'WORKPLACE' | 'INTERVIEW' | 'DAILY';

export interface CommunicationTurnPrompt {
  turnNumber: number;
  speakerName: string;
  speakerLine: string;
  goalHint: string;
  guidedHintText: string;
  sampleStrongResponse: string;
  reflectionCheckQuestion: string;
  followUpProbe: string;
  expectedKeywords: string[];
  acknowledgementKeywords: string[];
  actionKeywords: string[];
}

export interface KeyPhraseTakeaway {
  phrase: string;
  banglaMeaning: string;
  exampleUsage: string;
}

export interface CommunicationScenario {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<CommunicationCategory, 'ALL'>;
  tone: ToneId;
  skillFocus: string;
  frameworkLevelLabel: string;
  estimatedMinutes: number;
  turns: CommunicationTurnPrompt[];
  keyPhrases: KeyPhraseTakeaway[];
}

export interface DimensionEvaluation {
  dimension: string;
  score: number;
  status: 'STRONG' | 'DEVELOPING' | 'NEEDS_FOCUS';
  note: string;
}

export interface CommunicationFeedback {
  verdictTitle: string;
  verdictSummary: string;
  whyItWorks: string;
  suggestedResponse: string;
  followUpProbe: string;
  evaluations: DimensionEvaluation[];
  evidence: 'INDEPENDENT' | 'HINTED';
}

export interface ScenarioProgressRecord {
  scenarioId: string;
  state: 'NOT_ASSESSED' | 'PRACTISING' | 'PROVISIONALLY_DEMONSTRATED';
  completedSessions: number;
  independentTurns: number;
  guidedTurns: number;
  lastCompletedAtEpochMs: number;
}

export interface ActiveListeningExercise {
  id: string;
  title: string;
  categoryLabel: string;
  difficultyHint: string;
  dialogue: { speaker: string; line: string }[];
  mainProblemPrompt: string;
  comprehensionOptions: { id: string; text: string; isCorrect: boolean; rationale: string }[];
  paraphrasePrompt: string;
  paraphraseKeywords: string[];
  speakerIntentionHint: string;
  sampleParaphrase: string;
  keyPhrase: KeyPhraseTakeaway;
}

export interface QuestionBuilderExercise {
  id: string;
  title: string;
  situationContext: string;
  speakerLine: string;
  targetSkill: 'Open-Ended' | 'Clarification' | 'Follow-Up' | 'Reflective' | 'Polite Embedded';
  instruction: string;
  guidedHint: string;
  sampleValidQuestions: string[];
  topicKeywords: string[];
}

export interface TutorPersona {
  id: string;
  name: string;
  roleDescription: string;
  teachingStyle: string;
  isCustom?: boolean;
}

export interface TutorCorrection {
  pattern: string;
  learnerExample: string;
  explanation: string;
}

export interface TutorResponseBlock {
  type: 'CORRECTION' | 'EXPLANATION' | 'EXAMPLE' | 'PRACTICE';
  title: string;
  body: string;
}

export interface TutorMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: number;
  personaId: string;
  languageLabel: string;
  corrections?: TutorCorrection[];
  blocks?: TutorResponseBlock[];
  feedback?: 'up' | 'down';
  isLocalFallback?: boolean;
}

export interface RecurringError {
  id: string;
  pattern: string;
  learnerExample: string;
  explanation: string;
  occurrences: number;
  lastSeenAt: number;
  resolved?: boolean;
}

export interface CoachingTier {
  id: string;
  name: string;
  bdtPrice: string;
  usdPrice: string;
  compareBdt?: string;
  compareUsd?: string;
  annualBdt?: string;
  annualUsd?: string;
  annualSavingsPercent?: number;
  period: string;
  tagline: string;
  badge?: string;
  isFree?: boolean;
  isPopular?: boolean;
  supportsAnnual?: boolean;
  features: string[];
}

export interface CoachingLanguageTrack {
  id: string;
  name: string;
  nativeName: string;
  flag: string;
  frameworkBadge: string;
  scriptNote: string;
  focusSummary: string;
  difficultyScore: number;
  demandLevel: string;
  priceMultiplier: number;
  starterPhrases: {
    id: string;
    category: string;
    nativeText: string;
    pronunciation: string;
    meaning: string;
    tip: string;
  }[];
}

export interface CoachProfile {
  id: number;
  name: string;
  title: string;
  rating: number;
  reviewCount: number;
  specialty: string;
  bdtHourly: number;
  usdHourly: number;
  bio: string;
  languageId: string;
}

export interface OfflineLanguagePack {
  code: TargetLanguageCode;
  name: string;
  flag: string;
  version: string;
  sizeLabel: string;
  phraseCount: number;
  samplePhrases: { source: string; bangla: string; target: string; note: string }[];
}

export interface UserPersona {
  id: string;
  name: string;
  role: string;
  goal: string;
  quote: string;
  image: string;
  recommendedTab: AppTab;
}

export interface FeedbackEntry {
  id: string;
  category: 'accuracy' | 'slang' | 'voice' | 'feature' | 'general';
  message: string;
  timestamp: number;
}

export interface TranslatorPrefill {
  text: string;
  sourceLanguage: TargetLanguageCode;
  targetLanguage: TargetLanguageCode;
  id: number;
}

export interface PracticePrefill {
  subTab: 'roleplay' | 'listen' | 'questions' | 'loops';
  scenarioId?: string;
  phraseToPractice?: string;
  sourcePhrase?: string;
  id: number;
}

export interface TutorPracticePrefill {
  sourceText: string;
  translatedText: string;
  targetLanguageLabel: string;
  tone: ToneId;
  id: number;
}
