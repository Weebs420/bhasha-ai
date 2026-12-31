import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  DAY_MS,
  computeFlashcardProgress,
  previewNextIntervalLabel,
} from '../src/utils/storage';
import {
  STORAGE_KEYS,
  createDefaultLearnerState,
  getAllStorageKeyValues,
  loadLearnerState,
  saveLearnerField,
  type StorageAdapter,
} from '../src/utils/learnerStore';
import {
  detectLanguageCode,
  translateLocally,
} from '../src/data/translationEngine';
import {
  COMMUNICATION_SCENARIOS,
  evaluateReplyLocally,
} from '../src/data/communication';
import {
  MICRO_LESSONS,
  rankMicroLessons,
} from '../src/data/integratedArchitecture';

function createMemoryAdapter(): StorageAdapter {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
  };
}

describe('SM-2 flashcard scheduler', () => {
  const now = 1_700_000_000_000;

  it('schedules AGAIN for 10 minutes and lowers ease factor safely', () => {
    const next = computeFlashcardProgress(undefined, 42, 'AGAIN', now);
    assert.equal(next.repetitions, 0);
    assert.equal(next.intervalDays, 0);
    assert.equal(next.nextReviewEpochMs, now + 10 * 60 * 1000);
    assert.equal(next.easeFactor, 2.3);
    assert.equal(previewNextIntervalLabel(undefined, 'AGAIN'), '10m');
  });

  it('progresses GOOD reviews from 1d -> 6d -> ease-scaled interval', () => {
    const first = computeFlashcardProgress(undefined, 7, 'GOOD', now);
    assert.equal(first.intervalDays, 1);
    assert.equal(first.repetitions, 1);
    assert.equal(first.nextReviewEpochMs, now + DAY_MS);

    const second = computeFlashcardProgress(first, 7, 'GOOD', now);
    assert.equal(second.intervalDays, 6);
    assert.equal(second.repetitions, 2);

    const third = computeFlashcardProgress(second, 7, 'GOOD', now);
    assert.ok(third.intervalDays > second.intervalDays);
    assert.equal(third.repetitions, 3);
  });

  it('clamps ease factor between 1.3 and 3.0', () => {
    let state = computeFlashcardProgress(undefined, 1, 'AGAIN', now);
    for (let i = 0; i < 10; i++) {
      state = computeFlashcardProgress(state, 1, 'AGAIN', now);
    }
    assert.equal(state.easeFactor, 1.3);

    for (let i = 0; i < 15; i++) {
      state = computeFlashcardProgress(state, 1, 'EASY', now);
    }
    assert.equal(state.easeFactor, 3.0);
  });
});

describe('Local translation engine & language detection', () => {
  it('detects Bangla script and English Latin text', () => {
    assert.equal(detectLanguageCode('আমি ভালো আছি'), 'bn');
    assert.equal(detectLanguageCode('Hello, how are you?'), 'en-US');
  });

  it('returns an offline match for verified phrases and handles unknown text honestly', () => {
    const slangMatch = translateLocally('প্যারা নাই, চিল!', 'bn', 'en-US', 'casual');
    assert.ok(slangMatch, 'Expected verified local match for Dhaka slang seed');
    assert.equal(slangMatch?.isGeminiPowered, false);
    assert.ok(slangMatch?.translation.length);

    const missing = translateLocally('zxqvkjhgf random gibberish 987654', 'en-US', 'bn', 'neutral');
    assert.equal(missing, null);
  });
});

describe('Roleplay evaluator', () => {
  it('separates INDEPENDENT evidence from GUIDED practice when a hint is used', () => {
    const scenario = COMMUNICATION_SCENARIOS[0];
    const turn = scenario.turns[0];
    const reply = 'I completely understand how frustrating that feels. Would you like to talk through what happened or take a short break first?';

    const independent = evaluateReplyLocally(scenario, turn, reply, false);
    assert.equal(independent.evidence, 'INDEPENDENT');
    assert.equal(independent.evaluations.length, 8);

    const hinted = evaluateReplyLocally(scenario, turn, reply, true);
    assert.equal(hinted.evidence, 'HINTED');
  });
});

describe('Personalized micro-lesson ranker', () => {
  it('prioritizes target language, open recurring errors, and hides skipped lessons', () => {
    const ranked = rankMicroLessons(MICRO_LESSONS, {
      onboarding: {
        completed: true,
        targetLanguage: 'German',
        goal: 'Workplace',
        dailyMinutes: 15,
        comfortLevel: 'B1',
        placementScore: 2,
      },
      recurringErrors: [],
      scenarioProgress: {},
      completedLessonIds: [],
      skippedLessonIds: ['ml_pt_warm_reply'],
    });

    assert.equal(ranked[0].lesson.language, 'German');
    assert.ok(ranked[0].reasons[0].includes('German'));
    assert.equal(
      ranked.some((r) => r.lesson.id === 'ml_pt_warm_reply'),
      false
    );
  });

  it('de-prioritizes already completed lessons compared to unseen matches', () => {
    const withUnseen = rankMicroLessons(MICRO_LESSONS, {
      onboarding: null,
      recurringErrors: [
        {
          id: 'e1',
          pattern: 'missing article a/an/the',
          learnerExample: 'I am student',
          explanation: 'Use a before singular countable noun',
          occurrences: 2,
          lastSeenAt: Date.now(),
        },
      ],
      scenarioProgress: {},
      completedLessonIds: [],
      skippedLessonIds: [],
    });
    assert.equal(withUnseen[0].lesson.id, 'ml_en_articles_fix');

    const afterDone = rankMicroLessons(MICRO_LESSONS, {
      onboarding: null,
      recurringErrors: [],
      scenarioProgress: {},
      completedLessonIds: ['ml_en_articles_fix'],
      skippedLessonIds: [],
    });
    const doneEntry = afterDone.find((r) => r.lesson.id === 'ml_en_articles_fix');
    assert.ok(doneEntry);
    assert.ok(doneEntry.reasons.some((r) => r.toLowerCase().includes('completed')));
  });
});

describe('Unified learner store repository', () => {
  it('keeps all 25 storage keys unique and prefixed with bhasha_ for privacy export/reset', () => {
    const keys = getAllStorageKeyValues();
    assert.equal(keys.length, 25);
    assert.equal(new Set(keys).size, 25);
    for (const key of keys) {
      assert.ok(key.startsWith('bhasha_'), `Storage key ${key} must start with bhasha_`);
    }
    assert.equal(Object.keys(STORAGE_KEYS).length, 25);
  });

  it('defaults mentor metadata sharing consent to OFF and round-trips state safely', () => {
    const defaults = createDefaultLearnerState();
    assert.equal(defaults.mentorConsent, false);

    const adapter = createMemoryAdapter();
    saveLearnerField('savedWords', ['Walk me through that'], adapter);
    saveLearnerField('mentorConsent', true, adapter);
    const loaded = loadLearnerState(adapter);
    assert.deepEqual(loaded.savedWords, ['Walk me through that']);
    assert.equal(loaded.mentorConsent, true);
    assert.deepEqual(loaded.offlinePacks, ['bn', 'en-US']);
  });
});
