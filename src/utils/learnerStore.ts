import {
  FeedbackEntry,
  FlashcardProgress,
  RecurringError,
  ScenarioProgressRecord,
  TranslationHistoryItem,
  TutorMessage,
  TutorPersona,
  VocabularyEntry,
} from '../types';
import { LearnerOnboardingState } from '../data/productBlueprint';

export interface StreakState {
  count: number;
  lastDate: string;
}

export interface QaConcernRecord {
  id: string;
  category: string;
  note: string;
  timestamp: number;
}

export interface LearnerStateSnapshot {
  theme: 'light' | 'dark';
  density: 'relaxed' | 'compact';
  history: TranslationHistoryItem[];
  savedWords: string[];
  customVocab: VocabularyEntry[];
  flashcards: Record<number, FlashcardProgress>;
  streak: StreakState;
  weeklyLoops: number;
  scenarioProgress: Record<string, ScenarioProgressRecord>;
  tutorMessages: TutorMessage[];
  customPersonas: TutorPersona[];
  recurringErrors: RecurringError[];
  offlinePacks: string[];
  requestedLanguages: string[];
  bookedCoach: string | null;
  feedback: FeedbackEntry[];
  curriculumTopics: string[];
  courseWeeks: number[];
  onboarding: LearnerOnboardingState | null;
  activityLog: number[];
  launchGates: string[];
  mentorConsent: boolean;
  qaConcerns: QaConcernRecord[];
  microLessons: string[];
  skippedMicroLessons: string[];
}

export const STORAGE_KEYS: Record<keyof LearnerStateSnapshot, string> = {
  theme: 'bhasha_theme_v1',
  density: 'bhasha_density_v1',
  history: 'bhasha_history_v1',
  savedWords: 'bhasha_saved_words_v1',
  customVocab: 'bhasha_custom_vocab_v1',
  flashcards: 'bhasha_flashcards_v1',
  streak: 'bhasha_streak_v1',
  weeklyLoops: 'bhasha_weekly_loops_v1',
  scenarioProgress: 'bhasha_scenario_progress_v1',
  tutorMessages: 'bhasha_tutor_messages_v1',
  customPersonas: 'bhasha_custom_personas_v1',
  recurringErrors: 'bhasha_recurring_errors_v1',
  offlinePacks: 'bhasha_offline_packs_v1',
  requestedLanguages: 'bhasha_requested_languages_v1',
  bookedCoach: 'bhasha_booked_coach_v1',
  feedback: 'bhasha_feedback_v1',
  curriculumTopics: 'bhasha_curriculum_topics_v1',
  courseWeeks: 'bhasha_course_weeks_v1',
  onboarding: 'bhasha_onboarding_v1',
  activityLog: 'bhasha_activity_log_v1',
  launchGates: 'bhasha_launch_gates_v1',
  mentorConsent: 'bhasha_mentor_consent_v1',
  qaConcerns: 'bhasha_qa_concerns_v1',
  microLessons: 'bhasha_micro_lessons_v1',
  skippedMicroLessons: 'bhasha_skipped_micro_lessons_v1',
};

export function createDefaultLearnerState(): LearnerStateSnapshot {
  return {
    theme: 'light',
    density: 'relaxed',
    history: [],
    savedWords: [],
    customVocab: [],
    flashcards: {},
    streak: { count: 0, lastDate: '' },
    weeklyLoops: 0,
    scenarioProgress: {},
    tutorMessages: [],
    customPersonas: [],
    recurringErrors: [],
    offlinePacks: ['bn', 'en-US'],
    requestedLanguages: [],
    bookedCoach: null,
    feedback: [],
    curriculumTopics: [],
    courseWeeks: [],
    onboarding: null,
    activityLog: [],
    launchGates: [],
    // Privacy invariant: AI-to-Human metadata sharing is ALWAYS OFF by default.
    mentorConsent: false,
    qaConcerns: [],
    microLessons: [],
    skippedMicroLessons: [],
  };
}

export interface StorageAdapter {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

function getBrowserAdapter(): StorageAdapter | null {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  return window.localStorage;
}

export function loadLearnerState(
  adapter: StorageAdapter | null = getBrowserAdapter()
): LearnerStateSnapshot {
  const defaults = createDefaultLearnerState();
  if (!adapter) return defaults;

  const result = { ...defaults } as Record<string, unknown>;
  for (const field of Object.keys(STORAGE_KEYS) as Array<keyof LearnerStateSnapshot>) {
    try {
      const raw = adapter.getItem(STORAGE_KEYS[field]);
      if (raw !== null) {
        result[field] = JSON.parse(raw);
      }
    } catch {
      result[field] = defaults[field];
    }
  }
  return result as unknown as LearnerStateSnapshot;
}

export function saveLearnerField<K extends keyof LearnerStateSnapshot>(
  field: K,
  value: LearnerStateSnapshot[K],
  adapter: StorageAdapter | null = getBrowserAdapter()
): void {
  if (!adapter) return;
  try {
    adapter.setItem(STORAGE_KEYS[field], JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function getAllStorageKeyValues(): string[] {
  return Object.values(STORAGE_KEYS);
}
