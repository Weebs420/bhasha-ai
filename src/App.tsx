import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AppTab,
  FlashcardRating,
  PracticePrefill,
  TargetLanguageCode,
  ToneId,
  TranslatorPrefill,
  TutorPracticePrefill,
  VocabularyEntry,
} from './types';
import { VOCABULARY_ENTRIES } from './data/vocabulary';
import { computeFlashcardProgress } from './utils/storage';
import {
  LearnerStateSnapshot,
  loadLearnerState,
  saveLearnerField,
} from './utils/learnerStore';
import { ShellChrome } from './components/ShellChrome';
import { TranslatorScreen } from './screens/TranslatorScreen';
import { VocabularyScreen } from './screens/VocabularyScreen';
import { PracticeHubScreen } from './screens/PracticeHubScreen';
import { AiTutorScreen } from './screens/AiTutorScreen';
import { CoachingScreen } from './screens/CoachingScreen';
import { GrammarGuideScreen } from './screens/GrammarGuideScreen';

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('translate');
  const [coachInitialSubTab, setCoachInitialSubTab] = useState<'plans' | 'mentors'>('plans');

  // Unified local repository state (all 25 bhasha_* keys managed via learnerStore.ts)
  const [store, setStore] = useState<LearnerStateSnapshot>(() => loadLearnerState());

  // Cross-tab handoffs
  const [translatorPrefill, setTranslatorPrefill] = useState<TranslatorPrefill | null>(null);
  const [practicePrefill, setPracticePrefill] = useState<PracticePrefill | null>(null);
  const [tutorPrefill, setTutorPrefill] = useState<TutorPracticePrefill | null>(null);
  const [openVocabFlashcardsSignal, setOpenVocabFlashcardsSignal] = useState(0);

  const updateField = useCallback(
    <K extends keyof LearnerStateSnapshot>(
      key: K,
      updater: LearnerStateSnapshot[K] | ((prev: LearnerStateSnapshot[K]) => LearnerStateSnapshot[K])
    ) => {
      setStore((prev) => {
        const nextVal =
          typeof updater === 'function'
            ? (updater as (p: LearnerStateSnapshot[K]) => LearnerStateSnapshot[K])(prev[key])
            : updater;
        saveLearnerField(key, nextVal);
        return { ...prev, [key]: nextVal };
      });
    },
    []
  );

  // Apply Tailwind dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (store.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [store.theme]);

  const allVocabEntries = useMemo(
    () => [...store.customVocab, ...VOCABULARY_ENTRIES],
    [store.customVocab]
  );

  const savedWordSet = useMemo(
    () => new Set(store.savedWords.map((w) => w.toLowerCase())),
    [store.savedWords]
  );

  const completedScenariosCount = useMemo(
    () => Object.values(store.scenarioProgress).filter((p) => p.completedSessions > 0).length,
    [store.scenarioProgress]
  );

  const recordActivity = useCallback(() => {
    const now = Date.now();
    const today = new Date(now).toISOString().slice(0, 10);
    setStore((prev) => {
      const nextLog = [...prev.activityLog, now].slice(-200);
      saveLearnerField('activityLog', nextLog);
      let nextStreak = prev.streak;
      if (prev.streak.lastDate !== today) {
        const yesterday = new Date(now - 86400000).toISOString().slice(0, 10);
        nextStreak = {
          count: prev.streak.lastDate === yesterday ? prev.streak.count + 1 : 1,
          lastDate: today,
        };
        saveLearnerField('streak', nextStreak);
      }
      return { ...prev, activityLog: nextLog, streak: nextStreak };
    });
  }, []);

  const handleSaveWord = useCallback(
    (word: string, banglaMeaning: string, exampleSentence?: string) => {
      const clean = word.trim();
      if (!clean) return;
      updateField('savedWords', (prev) =>
        prev.some((w) => w.toLowerCase() === clean.toLowerCase()) ? prev : [clean, ...prev]
      );
      const existsInVocab = allVocabEntries.some(
        (v) => v.word.toLowerCase() === clean.toLowerCase()
      );
      if (!existsInVocab) {
        const entry: VocabularyEntry = {
          id: 10000 + (Date.now() % 1000000),
          word: clean,
          pos: 'phrase',
          cefr: 'B1',
          inOxford3000: false,
          inOxford5000: false,
          banglaMeaning: banglaMeaning.trim() || clean,
          exampleUs: exampleSentence,
        };
        updateField('customVocab', (prev) => [entry, ...prev]);
      }
      recordActivity();
    },
    [allVocabEntries, recordActivity, updateField]
  );

  const handleToggleSaveEntry = useCallback(
    (entry: VocabularyEntry) => {
      updateField('savedWords', (prev) => {
        const key = entry.word.toLowerCase();
        if (prev.some((w) => w.toLowerCase() === key)) {
          return prev.filter((w) => w.toLowerCase() !== key);
        }
        return [entry.word, ...prev];
      });
    },
    [updateField]
  );

  const handleRateFlashcard = useCallback(
    (wordId: number, rating: FlashcardRating) => {
      updateField('flashcards', (prev) => ({
        ...prev,
        [wordId]: computeFlashcardProgress(prev[wordId], wordId, rating),
      }));
      recordActivity();
    },
    [recordActivity, updateField]
  );

  const handleRecordScenarioTurn = useCallback(
    (scenarioId: string, hintUsed: boolean, completedScenario: boolean) => {
      updateField('scenarioProgress', (prev) => {
        const existing = prev[scenarioId] ?? {
          scenarioId,
          state: 'PRACTISING' as const,
          completedSessions: 0,
          independentTurns: 0,
          guidedTurns: 0,
          lastCompletedAtEpochMs: 0,
        };
        const nextIndependent = existing.independentTurns + (hintUsed ? 0 : 1);
        const nextGuided = existing.guidedTurns + (hintUsed ? 1 : 0);
        const nextCompleted = existing.completedSessions + (completedScenario ? 1 : 0);
        return {
          ...prev,
          [scenarioId]: {
            ...existing,
            independentTurns: nextIndependent,
            guidedTurns: nextGuided,
            completedSessions: nextCompleted,
            state: nextIndependent >= 2 && nextCompleted >= 1 ? 'PROVISIONALLY_DEMONSTRATED' : 'PRACTISING',
            lastCompletedAtEpochMs: completedScenario ? Date.now() : existing.lastCompletedAtEpochMs,
          },
        };
      });
      if (completedScenario) {
        updateField('weeklyLoops', (c) => c + 1);
      }
      recordActivity();
    },
    [recordActivity, updateField]
  );

  const handleRecordError = useCallback(
    (pattern: string, learnerExample: string, explanation: string) => {
      updateField('recurringErrors', (prev) => {
        const existing = prev.find(
          (e) => e.pattern.toLowerCase() === pattern.toLowerCase()
        );
        if (existing) {
          return prev.map((e) =>
            e.id === existing.id
              ? {
                  ...e,
                  occurrences: e.occurrences + 1,
                  lastSeenAt: Date.now(),
                  learnerExample,
                  explanation: explanation || e.explanation,
                  resolved: false,
                }
              : e
          );
        }
        return [
          {
            id: `err_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            pattern,
            learnerExample,
            explanation,
            occurrences: 1,
            lastSeenAt: Date.now(),
          },
          ...prev,
        ];
      });
    },
    [updateField]
  );

  const sendToTranslator = useCallback(
    (text: string, sourceLanguage: TargetLanguageCode, targetLanguage: TargetLanguageCode) => {
      setTranslatorPrefill({
        text,
        sourceLanguage,
        targetLanguage,
        id: Date.now(),
      });
      setActiveTab('translate');
    },
    []
  );

  const sendToPractice = useCallback((phraseToPractice: string, sourcePhrase?: string) => {
    setPracticePrefill({
      subTab: 'roleplay',
      phraseToPractice,
      sourcePhrase,
      id: Date.now(),
    });
    setActiveTab('practice');
  }, []);

  const sendToTutor = useCallback(
    (sourceText: string, translatedText: string, targetLanguageLabel: string, tone: ToneId) => {
      setTutorPrefill({
        sourceText,
        translatedText,
        targetLanguageLabel,
        tone,
        id: Date.now(),
      });
      setActiveTab('tutor');
    },
    []
  );

  return (
    <ShellChrome activeTab={activeTab} onSelectTab={setActiveTab}>
      {activeTab === 'translate' && (
        <TranslatorScreen
          history={store.history}
          savedWords={store.savedWords}
          streakCount={store.streak.count}
          installedPacks={store.offlinePacks}
          theme={store.theme}
          density={store.density}
          feedbackEntries={store.feedback}
          prefill={translatorPrefill}
          onClearPrefill={() => setTranslatorPrefill(null)}
          onAddHistory={(item) => updateField('history', (prev) => [item, ...prev].slice(0, 80))}
          onDeleteHistory={(id) => updateField('history', (prev) => prev.filter((i) => i.id !== id))}
          onClearHistory={() => updateField('history', [])}
          onSaveWord={handleSaveWord}
          onTogglePack={(code) =>
            updateField('offlinePacks', (prev) =>
              prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
            )
          }
          onToggleTheme={() => updateField('theme', (t) => (t === 'dark' ? 'light' : 'dark'))}
          onToggleDensity={() => updateField('density', (d) => (d === 'relaxed' ? 'compact' : 'relaxed'))}
          onAddFeedback={(category, message) =>
            updateField('feedback', (prev) => [
              { id: `fb_${Date.now()}`, category, message, timestamp: Date.now() },
              ...prev,
            ])
          }
          onSendToTutor={sendToTutor}
          onSendToPractice={sendToPractice}
          onOpenReviewFlashcards={() => {
            setOpenVocabFlashcardsSignal(Date.now());
            setActiveTab('vocab');
          }}
          onboarding={store.onboarding}
          onSaveOnboarding={(next) => {
            updateField('onboarding', next);
            recordActivity();
          }}
          onNavigate={setActiveTab}
          onRecordActivity={recordActivity}
        />
      )}

      {activeTab === 'vocab' && (
        <VocabularyScreen
          allEntries={allVocabEntries}
          savedWordSet={savedWordSet}
          flashcardProgress={store.flashcards}
          openInFlashcardsSignal={openVocabFlashcardsSignal}
          onConsumeFlashcardsSignal={() => setOpenVocabFlashcardsSignal(0)}
          onToggleSaveWord={handleToggleSaveEntry}
          onAddCustomWord={handleSaveWord}
          onRateFlashcard={handleRateFlashcard}
          onSendToTranslator={sendToTranslator}
          onPracticePhrase={sendToPractice}
        />
      )}

      {activeTab === 'practice' && (
        <PracticeHubScreen
          scenarioProgress={store.scenarioProgress}
          weeklyLoopCount={store.weeklyLoops}
          historyCount={store.history.length}
          savedWordsCount={store.savedWords.length}
          savedWordSet={savedWordSet}
          flashcardReviewCount={Object.keys(store.flashcards).length}
          tutorMessagesCount={store.tutorMessages.length}
          recurringErrors={store.recurringErrors}
          completedMicroLessons={store.microLessons}
          skippedMicroLessons={store.skippedMicroLessons}
          onboarding={store.onboarding}
          prefill={practicePrefill}
          onClearPrefill={() => setPracticePrefill(null)}
          onRecordScenarioTurn={handleRecordScenarioTurn}
          onRecordLoopCompletion={() => {
            updateField('weeklyLoops', (c) => c + 1);
            recordActivity();
          }}
          onToggleCompleteLesson={(lessonId) => {
            updateField('microLessons', (prev) =>
              prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
            );
            recordActivity();
          }}
          onSkipLesson={(lessonId) =>
            updateField('skippedMicroLessons', (prev) =>
              prev.includes(lessonId) ? prev : [...prev, lessonId]
            )
          }
          onResetSkippedLessons={() => updateField('skippedMicroLessons', [])}
          onSaveKeyPhrase={handleSaveWord}
        />
      )}

      {activeTab === 'tutor' && (
        <AiTutorScreen
          messages={store.tutorMessages}
          customPersonas={store.customPersonas}
          recurringErrors={store.recurringErrors}
          savedWordsCount={store.savedWords.length}
          completedScenariosCount={completedScenariosCount}
          prefill={tutorPrefill}
          onClearPrefill={() => setTutorPrefill(null)}
          onAddMessage={(msg) => updateField('tutorMessages', (prev) => [...prev, msg])}
          onUpdateMessageFeedback={(id, fb) =>
            updateField('tutorMessages', (prev) =>
              prev.map((m) => (m.id === id ? { ...m, feedback: fb } : m))
            )
          }
          onClearChat={() => updateField('tutorMessages', [])}
          onSavePersona={(p) => updateField('customPersonas', (prev) => [...prev, p])}
          onDeletePersona={(id) =>
            updateField('customPersonas', (prev) => prev.filter((p) => p.id !== id))
          }
          onRecordError={handleRecordError}
          onToggleErrorResolved={(id) =>
            updateField('recurringErrors', (prev) =>
              prev.map((e) => (e.id === id ? { ...e, resolved: !e.resolved } : e))
            )
          }
          onNavigateCoach={(sub) => {
            setCoachInitialSubTab(sub);
            setActiveTab('coach');
          }}
          onNavigate={setActiveTab}
          onRecordActivity={recordActivity}
        />
      )}

      {activeTab === 'coach' && (
        <CoachingScreen
          initialSubTab={coachInitialSubTab}
          savedWordsCount={store.savedWords.length}
          completedScenariosCount={completedScenariosCount}
          streakCount={store.streak.count}
          requestedLanguages={store.requestedLanguages}
          bookedCoachName={store.bookedCoach}
          activityLog={store.activityLog}
          scenarioProgress={store.scenarioProgress}
          recurringErrors={store.recurringErrors}
          flashcardProgress={store.flashcards}
          weeklyLoopCount={store.weeklyLoops}
          checkedLaunchGates={store.launchGates}
          mentorShareConsent={store.mentorConsent}
          qaConcernCount={store.qaConcerns.length}
          onToggleLaunchGate={(gateId) =>
            updateField('launchGates', (prev) =>
              prev.includes(gateId) ? prev.filter((id) => id !== gateId) : [...prev, gateId]
            )
          }
          onToggleMentorConsent={(val) => updateField('mentorConsent', val)}
          onSubmitQaConcern={(category, note) =>
            updateField('qaConcerns', (prev) => [
              { id: `qa_${Date.now()}`, category, note, timestamp: Date.now() },
              ...prev,
            ])
          }
          onToggleRequestedLanguage={(lang) =>
            updateField('requestedLanguages', (prev) =>
              prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
            )
          }
          onBookCoachPrep={(coachName) => updateField('bookedCoach', coachName)}
        />
      )}

      {activeTab === 'guide' && (
        <GrammarGuideScreen
          completedCurriculumTopics={store.curriculumTopics}
          completedCourseWeeks={store.courseWeeks}
          onToggleCurriculumTopic={(id) =>
            updateField('curriculumTopics', (prev) =>
              prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
            )
          }
          onToggleCourseWeek={(wk) =>
            updateField('courseWeeks', (prev) =>
              prev.includes(wk) ? prev.filter((x) => x !== wk) : [...prev, wk]
            )
          }
          onPracticeRule={(ruleTitle) => sendToPractice(ruleTitle)}
        />
      )}
    </ShellChrome>
  );
}

export default App;
