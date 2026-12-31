import React, { useEffect, useState } from 'react';
import {
  MessageSquareText,
  Headphones,
  HelpCircle,
  Repeat,
  Volume2,
  Square,
  Lightbulb,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Newspaper,
  BookmarkPlus,
  RotateCcw,
  Clock,
  Target,
  Sparkles,
} from 'lucide-react';
import { TimedDiagnosticModal } from '../components/PracticeToolsModals';
import { LearningMediaFeed } from '../components/LearningMediaFeed';
import {
  LearnerOnboardingState,
  SIMULATOR_DOMAINS,
} from '../data/productBlueprint';
import {
  ACTIVE_LISTENING_EXERCISES,
  COMMUNICATION_SCENARIOS,
  GRAMMAR_LOOP_DRILLS,
  QUESTION_BUILDER_EXERCISES,
  evaluateReplyLocally,
} from '../data/communication';
import { NEWS_ITEMS } from '../data/grammar';
import {
  CommunicationCategory,
  CommunicationFeedback,
  CommunicationScenario,
  PracticePrefill,
  RecurringError,
  ScenarioProgressRecord,
} from '../types';
import { speakText, stopSpeaking } from '../utils/storage';

type PracticeSubTab = 'roleplay' | 'feed' | 'listen' | 'questions' | 'loops';

interface PracticeHubScreenProps {
  scenarioProgress: Record<string, ScenarioProgressRecord>;
  weeklyLoopCount: number;
  historyCount: number;
  savedWordsCount: number;
  savedWordSet: Set<string>;
  flashcardReviewCount: number;
  tutorMessagesCount: number;
  recurringErrors: RecurringError[];
  completedMicroLessons: string[];
  skippedMicroLessons: string[];
  onboarding: LearnerOnboardingState | null;
  prefill: PracticePrefill | null;
  onClearPrefill: () => void;
  onRecordScenarioTurn: (scenarioId: string, hintUsed: boolean, completedScenario: boolean) => void;
  onRecordLoopCompletion: () => void;
  onToggleCompleteLesson: (lessonId: string) => void;
  onSkipLesson: (lessonId: string) => void;
  onResetSkippedLessons: () => void;
  onSaveKeyPhrase: (phrase: string, banglaMeaning: string, example: string) => void;
}

export function PracticeHubScreen({
  scenarioProgress,
  weeklyLoopCount,
  historyCount,
  savedWordsCount,
  savedWordSet,
  flashcardReviewCount,
  tutorMessagesCount,
  recurringErrors,
  completedMicroLessons,
  skippedMicroLessons,
  onboarding,
  prefill,
  onClearPrefill,
  onRecordScenarioTurn,
  onRecordLoopCompletion,
  onToggleCompleteLesson,
  onSkipLesson,
  onResetSkippedLessons,
  onSaveKeyPhrase,
}: PracticeHubScreenProps) {
  const [subTab, setSubTab] = useState<PracticeSubTab>('roleplay');
  const [categoryFilter, setCategoryFilter] = useState<CommunicationCategory>('ALL');

  // Roleplay state
  const [activeScenario, setActiveScenario] = useState<CommunicationScenario | null>(null);
  const [turnIndex, setTurnIndex] = useState(0);
  const [replyText, setReplyText] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<CommunicationFeedback | null>(null);
  const [practiceBanner, setPracticeBanner] = useState<string | null>(null);

  // Listening state
  const [listenMode, setListenMode] = useState<'lab' | 'news'>('lab');
  const [listenIdx, setListenIdx] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1.0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [paraphraseText, setParaphraseText] = useState('');
  const [paraphraseChecked, setParaphraseChecked] = useState(false);
  const [savedPhraseAck, setSavedPhraseAck] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Question builder state
  const [questionIdx, setQuestionIdx] = useState(0);
  const [questionInput, setQuestionInput] = useState('');
  const [showQuestionHint, setShowQuestionHint] = useState(false);
  const [questionResult, setQuestionResult] = useState<{ passed: boolean; message: string } | null>(null);

  // Grammar loop state
  const [loopIdx, setLoopIdx] = useState(0);
  const [loopInput, setLoopInput] = useState('');
  const [showLoopHint, setShowLoopHint] = useState(false);
  const [loopFeedback, setLoopFeedback] = useState<{ passed: boolean; feedback: string } | null>(null);
  const [showDiagnostic, setShowDiagnostic] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setSubTab(prefill.subTab);
    if (prefill.scenarioId) {
      const found = COMMUNICATION_SCENARIOS.find((s) => s.id === prefill.scenarioId);
      if (found) {
        setActiveScenario(found);
        setTurnIndex(0);
        setFeedback(null);
        setReplyText('');
        setShowHint(false);
      }
    }
    if (prefill.phraseToPractice) {
      setPracticeBanner(
        `Practice target: “${prefill.phraseToPractice}”${prefill.sourcePhrase ? ` (${prefill.sourcePhrase})` : ''}`
      );
    }
    onClearPrefill();
  }, [prefill, onClearPrefill]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const filteredScenarios = COMMUNICATION_SCENARIOS.filter(
    (s) => categoryFilter === 'ALL' || s.category === categoryFilter
  );

  const activeTurn = activeScenario ? activeScenario.turns[turnIndex] : null;
  const activeListening = ACTIVE_LISTENING_EXERCISES[listenIdx % ACTIVE_LISTENING_EXERCISES.length];
  const activeQuestion = QUESTION_BUILDER_EXERCISES[questionIdx % QUESTION_BUILDER_EXERCISES.length];
  const activeLoop = GRAMMAR_LOOP_DRILLS[loopIdx % GRAMMAR_LOOP_DRILLS.length];

  const handleEvaluateRoleplay = () => {
    if (!activeScenario || !activeTurn || !replyText.trim()) return;
    const result = evaluateReplyLocally(activeScenario, activeTurn, replyText, showHint);
    setFeedback(result);
    const isFinal = turnIndex >= activeScenario.turns.length - 1;
    onRecordScenarioTurn(activeScenario.id, showHint, isFinal);
  };

  const handleNextTurn = () => {
    if (!activeScenario) return;
    if (turnIndex < activeScenario.turns.length - 1) {
      setTurnIndex((t) => t + 1);
      setReplyText('');
      setShowHint(false);
      setFeedback(null);
    } else {
      setActiveScenario(null);
      setTurnIndex(0);
      setReplyText('');
      setShowHint(false);
      setFeedback(null);
    }
  };

  const handlePlayDialogue = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const fullText = activeListening.dialogue.map((d) => `${d.speaker}: ${d.line}`).join('. ');
    setIsSpeaking(true);
    speakText(fullText, 'en-US', playbackRate, () => setIsSpeaking(false));
  };

  const handleCheckQuestion = () => {
    const clean = questionInput.trim();
    if (!clean) return;
    const lower = clean.toLowerCase();
    const hasQMark = clean.includes('?');
    const matchedKeywords = activeQuestion.topicKeywords.filter((k) =>
      lower.includes(k.toLowerCase())
    );
    const passed = hasQMark && matchedKeywords.length >= 1 && clean.split(/\s+/).length >= 4;
    setQuestionResult({
      passed,
      message: passed
        ? `Strong ${activeQuestion.targetSkill} question! You framed it clearly and matched the topic.`
        : !hasQMark
        ? 'End your prompt with a question mark (?) so it reads clearly as a question.'
        : 'Good start — try including a natural cue phrase from this context or check the hint.',
    });
    if (passed) onRecordLoopCompletion();
  };

  const handleCheckLoop = () => {
    if (!loopInput.trim()) return;
    const res = activeLoop.check(loopInput);
    setLoopFeedback(res);
    if (res.passed) onRecordLoopCompletion();
  };

  const completedScenariosCount = Object.values(scenarioProgress).filter(
    (p) => p.completedSessions > 0
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-ink-light dark:text-ink-dark">
            Practice Hub
          </h1>
          <p className="text-sm text-muted-light dark:text-muted-dark tabular-nums">
            {completedScenariosCount} / {COMMUNICATION_SCENARIOS.length} scenarios completed · {weeklyLoopCount} weekly drills
          </p>
          <button
            type="button"
            onClick={() => setShowDiagnostic(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-bhasha-primary/40 bg-bhasha-soft/60 dark:bg-bhasha-primary/15 text-xs font-semibold text-bhasha-primary dark:text-bhasha-light hover:bg-bhasha-primary hover:text-white cursor-pointer transition-colors"
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Timed 4-Skill Diagnostic (3 min)</span>
          </button>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'roleplay', label: 'Roleplay', icon: MessageSquareText },
              { id: 'feed', label: 'Feed', icon: Sparkles },
              { id: 'listen', label: 'Listen', icon: Headphones },
              { id: 'questions', label: 'Questions', icon: HelpCircle },
              { id: 'loops', label: 'Loops', icon: Repeat },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  subTab === tab.id
                    ? 'bg-bhasha-primary text-white'
                    : 'text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {practiceBanner && (
        <div className="rounded-xl border border-bhasha-primary/30 bg-bhasha-soft/60 dark:bg-bhasha-primary/15 px-4 py-3 flex items-center justify-between gap-3 text-sm text-ink-light dark:text-ink-dark">
          <span>{practiceBanner}</span>
          <button
            type="button"
            onClick={() => setPracticeBanner(null)}
            className="text-xs font-semibold text-bhasha-primary dark:text-bhasha-light cursor-pointer shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Today's Learning Plan & 7-Step Journey */}
      {!activeScenario && (() => {
        const independentTurnsTotal = Object.values(scenarioProgress).reduce(
          (sum, p) => sum + p.independentTurns,
          0
        );
        const totalTurns = Object.values(scenarioProgress).reduce(
          (sum, p) => sum + p.independentTurns + p.guidedTurns,
          0
        );
        const journeySteps = [
          { label: '1. Translate', done: historyCount > 0 },
          { label: '2. Save', done: savedWordsCount > 0 },
          { label: '3. Listen / Drills', done: weeklyLoopCount > 0 },
          { label: '4. Roleplay', done: totalTurns > 0 },
          { label: '5. Tutor Loop', done: tutorMessagesCount > 0 },
          { label: '6. SM-2 Review', done: flashcardReviewCount > 0 },
          { label: '7. Independent Demo', done: independentTurnsTotal > 0 },
        ];
        const doneCount = journeySteps.filter((s) => s.done).length;
        return (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-bhasha-primary dark:text-bhasha-light">
                <Target className="w-3.5 h-3.5" />
                <span>Today’s Learning Plan</span>
              </div>
              {onboarding?.completed ? (
                <>
                  <p className="text-sm font-bold text-ink-light dark:text-ink-dark">
                    {onboarding.targetLanguage} · {onboarding.dailyMinutes} min/day
                  </p>
                  <p className="text-xs text-muted-light dark:text-muted-dark">
                    Goal: {onboarding.goal} · Placement: {onboarding.placementScore}/3 · {onboarding.comfortLevel}
                  </p>
                </>
              ) : (
                <p className="text-xs text-muted-light dark:text-muted-dark">
                  Complete the 4-question Onboarding & Placement Check in Translate to personalize your daily minutes and goal.
                </p>
              )}
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-ink-light dark:text-ink-dark">
                  7-Step Learning Intelligence Journey
                </span>
                <span className="font-mono tabular-nums text-muted-light dark:text-muted-dark">
                  {doneCount}/7 reached
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {journeySteps.map((s) => (
                  <span
                    key={s.label}
                    className={`px-2 py-1 rounded-md text-[11px] font-medium border ${
                      s.done
                        ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300'
                        : 'border-border-light dark:border-border-dark text-muted-light dark:text-muted-dark'
                    }`}
                  >
                    {s.label}
                  </span>
                ))}
              </div>
            </div>
          </section>
        );
      })()}

      {/* ---------------- Personalized Learning Media Feed ---------------- */}
      {subTab === 'feed' && (
        <LearningMediaFeed
          onboarding={onboarding}
          recurringErrors={recurringErrors}
          scenarioProgress={scenarioProgress}
          savedWordSet={savedWordSet}
          completedLessonIds={completedMicroLessons}
          skippedLessonIds={skippedMicroLessons}
          onToggleCompleteLesson={onToggleCompleteLesson}
          onSkipLesson={onSkipLesson}
          onResetSkipped={onResetSkippedLessons}
          onSavePhrase={onSaveKeyPhrase}
          onPracticeLesson={(lesson) => {
            setSubTab('roleplay');
            if (lesson.scenarioId) {
              const found = COMMUNICATION_SCENARIOS.find((s) => s.id === lesson.scenarioId);
              if (found) {
                setActiveScenario(found);
                setTurnIndex(0);
                setReplyText('');
                setShowHint(false);
                setFeedback(null);
                return;
              }
            }
            setPracticeBanner(`Practice target from Feed (${lesson.language}): “${lesson.keyPhrase}”`);
          }}
        />
      )}

      {/* ---------------- Roleplay Sub-tab ---------------- */}
      {subTab === 'roleplay' && !activeScenario && (
        <div className="space-y-4">
          {/* 5-Domain Real-Life Communication Simulator */}
          <section className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-light dark:text-muted-dark">
              Real-Life Communication Simulator · 5 Domains
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {SIMULATOR_DOMAINS.map((domain) => (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => {
                    if (domain.scenarioId) {
                      const match = COMMUNICATION_SCENARIOS.find((s) => s.id === domain.scenarioId);
                      if (match) {
                        setActiveScenario(match);
                        setTurnIndex(0);
                        setReplyText('');
                        setShowHint(false);
                        setFeedback(null);
                        return;
                      }
                    }
                    setPracticeBanner(`Starter (${domain.title}): “${domain.starterPrompt}”`);
                  }}
                  className="text-left p-3.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-bhasha-primary transition-colors cursor-pointer space-y-1"
                >
                  <p className="font-display font-bold text-xs text-bhasha-primary dark:text-bhasha-light">
                    {domain.title}
                  </p>
                  <p className="text-[11px] text-ink-light/85 dark:text-ink-dark/85 line-clamp-2">
                    {domain.banglaCue}
                  </p>
                </button>
              ))}
            </div>
          </section>

          <div className="flex flex-wrap gap-1.5">
            {(['ALL', 'EMPATHY', 'WORKPLACE', 'INTERVIEW', 'DAILY'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer transition-colors ${
                  categoryFilter === cat
                    ? 'bg-bhasha-primary text-white'
                    : 'border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
                }`}
              >
                {cat === 'ALL' ? 'All Scenarios' : cat.toLowerCase()}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredScenarios.map((scenario) => {
              const prog = scenarioProgress[scenario.id];
              return (
                <article
                  key={scenario.id}
                  className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-light dark:text-muted-dark">
                      <span className="font-semibold text-bhasha-primary dark:text-bhasha-light uppercase tracking-wide">
                        {scenario.category}
                      </span>
                      <span className="tabular-nums">{scenario.estimatedMinutes} min · {scenario.tone}</span>
                    </div>
                    <h2 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
                      {scenario.title}
                    </h2>
                    <p className="text-sm text-muted-light dark:text-muted-dark">
                      {scenario.subtitle}
                    </p>
                    <p className="text-xs text-muted-light dark:text-muted-dark pt-1">
                      {scenario.frameworkLevelLabel} · {scenario.turns.length} turns
                      {prog?.completedSessions ? ` · ${prog.completedSessions} done` : ''}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveScenario(scenario);
                      setTurnIndex(0);
                      setReplyText('');
                      setShowHint(false);
                      setFeedback(null);
                    }}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark cursor-pointer transition-colors"
                  >
                    <span>{prog?.completedSessions ? 'Practice Again' : 'Start Roleplay'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Active Roleplay Session */}
      {subTab === 'roleplay' && activeScenario && activeTurn && (
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-bhasha-primary dark:text-bhasha-light uppercase tracking-wider">
                Turn {turnIndex + 1} of {activeScenario.turns.length} · {activeScenario.tone}
              </p>
              <h2 className="font-display font-bold text-xl text-ink-light dark:text-ink-dark">
                {activeScenario.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setActiveScenario(null);
                setFeedback(null);
              }}
              className="px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark text-xs font-semibold text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark cursor-pointer"
            >
              Exit
            </button>
          </div>

          <div className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-muted-light dark:text-muted-dark">
                  {activeTurn.speakerName} says:
                </p>
                <p className="text-lg font-medium text-ink-light dark:text-ink-dark leading-relaxed">
                  “{activeTurn.speakerLine}”
                </p>
              </div>
              <button
                type="button"
                onClick={() => speakText(activeTurn.speakerLine, 'en-US', 0.95)}
                aria-label="Hear speaker line"
                className="p-2 rounded-lg border border-border-light dark:border-border-dark text-muted-light dark:text-muted-dark hover:text-bhasha-primary cursor-pointer shrink-0"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-muted-light dark:text-muted-dark">
              Goal: {activeTurn.goalHint}
            </p>

            {showHint && (
              <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-3.5 text-xs text-amber-900 dark:text-amber-200">
                <strong>Guided Hint:</strong> {activeTurn.guidedHintText}
              </div>
            )}

            <textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              rows={3}
              placeholder="Write your natural spoken reply here..."
              className="w-full rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/50 dark:bg-canvas-dark px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-bhasha-primary/40"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setShowHint(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-light dark:border-border-dark text-xs font-semibold text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>{showHint ? 'Hint shown (Guided)' : 'Need a hint?'}</span>
              </button>

              <button
                type="button"
                onClick={handleEvaluateRoleplay}
                disabled={!replyText.trim()}
                className="px-5 py-2 rounded-xl bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark disabled:opacity-50 cursor-pointer"
              >
                Evaluate Reply
              </button>
            </div>
          </div>

          {feedback && (
            <div className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-6 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-bhasha-primary dark:text-bhasha-light">
                  {feedback.evidence === 'INDEPENDENT' ? 'Independent Evidence' : 'Guided Practice'}
                </p>
                <h3 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
                  {feedback.verdictTitle}
                </h3>
                <p className="text-sm text-muted-light dark:text-muted-dark">
                  {feedback.verdictSummary}
                </p>
                <p className="text-xs text-muted-light dark:text-muted-dark pt-1">
                  {feedback.whyItWorks}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {feedback.evaluations.map((ev) => (
                  <div
                    key={ev.dimension}
                    className="p-3 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark/50"
                  >
                    <p className="text-[11px] font-medium text-muted-light dark:text-muted-dark">
                      {ev.dimension}
                    </p>
                    <p className="text-base font-bold font-mono tabular-nums text-ink-light dark:text-ink-dark">
                      {ev.score}/4
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-bhasha-soft/60 dark:bg-canvas-dark/60 p-4 space-y-1.5">
                <p className="text-xs font-semibold text-bhasha-primary dark:text-bhasha-light">
                  Sample Strong Response
                </p>
                <p className="text-sm text-ink-light dark:text-ink-dark">
                  “{feedback.suggestedResponse}”
                </p>
                <p className="text-xs text-muted-light dark:text-muted-dark pt-1">
                  Follow-up probe: {feedback.followUpProbe}
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNextTurn}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark cursor-pointer"
                >
                  <span>{turnIndex < activeScenario.turns.length - 1 ? 'Next Turn' : 'Finish Scenario'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ---------------- Listen Sub-tab ---------------- */}
      {subTab === 'listen' && (
        <div className="space-y-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setListenMode('lab')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                listenMode === 'lab'
                  ? 'bg-bhasha-primary text-white'
                  : 'border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-muted-light dark:text-muted-dark'
              }`}
            >
              <Headphones className="w-3.5 h-3.5" />
              <span>Listening Lab</span>
            </button>
            <button
              type="button"
              onClick={() => setListenMode('news')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                listenMode === 'news'
                  ? 'bg-bhasha-primary text-white'
                  : 'border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-muted-light dark:text-muted-dark'
              }`}
            >
              <Newspaper className="w-3.5 h-3.5" />
              <span>Bangla News ({NEWS_ITEMS.length})</span>
            </button>
          </div>

          {listenMode === 'lab' ? (
            <div className="max-w-3xl space-y-5">
              <div className="flex flex-wrap gap-2">
                {ACTIVE_LISTENING_EXERCISES.map((ex, i) => (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => {
                      stopSpeaking();
                      setIsSpeaking(false);
                      setListenIdx(i);
                      setShowTranscript(false);
                      setSelectedOptionId(null);
                      setParaphraseText('');
                      setParaphraseChecked(false);
                      setSavedPhraseAck(false);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      listenIdx === i
                        ? 'bg-bhasha-dark text-white'
                        : 'border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-muted-light dark:text-muted-dark'
                    }`}
                  >
                    {ex.title}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-bhasha-primary dark:text-bhasha-light">
                      {activeListening.categoryLabel} · {activeListening.difficultyHint}
                    </p>
                    <h2 className="font-display font-bold text-xl text-ink-light dark:text-ink-dark">
                      {activeListening.title}
                    </h2>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {[0.75, 1.0, 1.25].map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setPlaybackRate(rate)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold cursor-pointer ${
                          playbackRate === rate
                            ? 'bg-bhasha-soft dark:bg-bhasha-primary/20 text-bhasha-primary dark:text-bhasha-light'
                            : 'text-muted-light dark:text-muted-dark hover:bg-canvas-light dark:hover:bg-canvas-dark'
                        }`}
                      >
                        {rate}x
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePlayDialogue}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark cursor-pointer"
                  >
                    {isSpeaking ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    <span>{isSpeaking ? 'Stop Audio' : 'Play Dialogue'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowTranscript((v) => !v)}
                    className="px-4 py-2.5 rounded-xl border border-border-light dark:border-border-dark text-sm font-semibold text-ink-light dark:text-ink-dark cursor-pointer"
                  >
                    {showTranscript ? 'Hide Transcript' : 'Show Transcript'}
                  </button>
                </div>

                {showTranscript && (
                  <div className="rounded-xl bg-canvas-light/70 dark:bg-canvas-dark/60 p-4 space-y-2 text-sm">
                    {activeListening.dialogue.map((line, i) => (
                      <p key={i}>
                        <strong className="text-bhasha-primary dark:text-bhasha-light">
                          {line.speaker}:
                        </strong>{' '}
                        {line.line}
                      </p>
                    ))}
                  </div>
                )}

                <div className="space-y-2.5 pt-2 border-t border-border-light dark:border-border-dark">
                  <p className="text-sm font-semibold text-ink-light dark:text-ink-dark">
                    {activeListening.mainProblemPrompt}
                  </p>
                  <div className="space-y-2">
                    {activeListening.comprehensionOptions.map((opt) => {
                      const chosen = selectedOptionId === opt.id;
                      const style = chosen
                        ? opt.isCorrect
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
                          : 'border-red-400 bg-red-50 dark:bg-red-950/30'
                        : 'border-border-light dark:border-border-dark hover:border-bhasha-primary';
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedOptionId(opt.id)}
                          className={`w-full text-left p-3.5 rounded-xl border text-sm transition-colors cursor-pointer ${style}`}
                        >
                          <p className="font-medium text-ink-light dark:text-ink-dark">{opt.text}</p>
                          {chosen && (
                            <p className="text-xs text-muted-light dark:text-muted-dark mt-1">
                              {opt.rationale}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-border-light dark:border-border-dark">
                  <p className="text-sm font-semibold text-ink-light dark:text-ink-dark">
                    {activeListening.paraphrasePrompt}
                  </p>
                  <textarea
                    value={paraphraseText}
                    onChange={(e) => {
                      setParaphraseText(e.target.value);
                      setParaphraseChecked(false);
                    }}
                    rows={2}
                    placeholder="Summarize what you heard in your own words..."
                    className="w-full rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/50 dark:bg-canvas-dark px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-bhasha-primary/40"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setParaphraseChecked(true);
                        onRecordLoopCompletion();
                      }}
                      disabled={!paraphraseText.trim()}
                      className="px-4 py-2 rounded-lg bg-bhasha-primary text-white text-xs font-semibold disabled:opacity-50 cursor-pointer"
                    >
                      Check Paraphrase
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onSaveKeyPhrase(
                          activeListening.keyPhrase.phrase,
                          activeListening.keyPhrase.banglaMeaning,
                          activeListening.keyPhrase.exampleUsage
                        );
                        setSavedPhraseAck(true);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-bhasha-primary dark:text-bhasha-light cursor-pointer"
                    >
                      <BookmarkPlus className="w-4 h-4" />
                      <span>
                        {savedPhraseAck
                          ? 'Saved to Vocab!'
                          : `Save “${activeListening.keyPhrase.phrase}”`}
                      </span>
                    </button>
                  </div>
                  {paraphraseChecked && (
                    <div className="rounded-xl bg-bhasha-soft/60 dark:bg-canvas-dark/60 p-3.5 text-xs space-y-1">
                      <p>
                        <strong>Sample paraphrase:</strong> {activeListening.sampleParaphrase}
                      </p>
                      <p className="text-muted-light dark:text-muted-dark">
                        Tip: {activeListening.speakerIntentionHint}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {NEWS_ITEMS.map((news) => (
                <article
                  key={news.id}
                  className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <p className="text-xs text-muted-light dark:text-muted-dark">
                      {news.sourceName} · {news.publishedTimeAgo}
                    </p>
                    <h3 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
                      {news.titleBn}
                    </h3>
                    <p className="text-sm font-medium text-bhasha-primary dark:text-bhasha-light">
                      {news.titleEn}
                    </p>
                    <p className="text-xs text-muted-light dark:text-muted-dark leading-relaxed">
                      {news.summaryEn}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-border-light dark:border-border-dark">
                    <button
                      type="button"
                      onClick={() => speakText(news.titleBn, 'bn-BD', 0.9)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Read Bangla</span>
                    </button>
                    <a
                      href={news.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-bhasha-primary dark:text-bhasha-light hover:underline"
                    >
                      <span>Source</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ---------------- Question Builder Sub-tab ---------------- */}
      {subTab === 'questions' && (
        <div className="max-w-3xl space-y-5">
          <div className="flex flex-wrap gap-2">
            {QUESTION_BUILDER_EXERCISES.map((ex, idx) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => {
                  setQuestionIdx(idx);
                  setQuestionInput('');
                  setShowQuestionHint(false);
                  setQuestionResult(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  questionIdx === idx
                    ? 'bg-bhasha-dark text-white'
                    : 'border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-muted-light dark:text-muted-dark'
                }`}
              >
                {ex.targetSkill}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-6 space-y-4">
            <div>
              <p className="text-xs font-semibold text-bhasha-primary dark:text-bhasha-light uppercase tracking-wider">
                {activeQuestion.targetSkill}
              </p>
              <h2 className="font-display font-bold text-xl text-ink-light dark:text-ink-dark">
                {activeQuestion.title}
              </h2>
              <p className="text-sm text-muted-light dark:text-muted-dark mt-1">
                {activeQuestion.situationContext}
              </p>
            </div>

            <div className="rounded-xl bg-canvas-light/70 dark:bg-canvas-dark/60 p-4">
              <p className="text-sm font-medium text-ink-light dark:text-ink-dark">
                “{activeQuestion.speakerLine}”
              </p>
            </div>

            <p className="text-xs text-muted-light dark:text-muted-dark">
              Task: {activeQuestion.instruction}
            </p>

            {showQuestionHint && (
              <p className="text-xs rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-3 text-amber-900 dark:text-amber-200">
                Hint: {activeQuestion.guidedHint}
              </p>
            )}

            <input
              type="text"
              value={questionInput}
              onChange={(e) => setQuestionInput(e.target.value)}
              placeholder="Write your question..."
              className="w-full h-11 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/50 dark:bg-canvas-dark px-4 text-sm focus:outline-none focus:ring-2 focus:ring-bhasha-primary/40"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setShowQuestionHint(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Show Hint</span>
              </button>
              <button
                type="button"
                onClick={handleCheckQuestion}
                disabled={!questionInput.trim()}
                className="px-5 py-2 rounded-xl bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark disabled:opacity-50 cursor-pointer"
              >
                Check Question
              </button>
            </div>

            {questionResult && (
              <div
                className={`rounded-xl p-4 text-xs space-y-2 border ${
                  questionResult.passed
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900 dark:bg-emerald-950/30 dark:border-emerald-800 dark:text-emerald-200'
                    : 'bg-amber-50 border-amber-200 text-amber-900 dark:bg-amber-950/30 dark:border-amber-800 dark:text-amber-200'
                }`}
              >
                <p className="font-semibold">{questionResult.message}</p>
                <p className="opacity-90">
                  Examples: {activeQuestion.sampleValidQuestions.join(' · ')}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ---------------- Grammar Loops Sub-tab ---------------- */}
      {subTab === 'loops' && (
        <div className="max-w-3xl space-y-5">
          <div className="flex flex-wrap gap-2">
            {GRAMMAR_LOOP_DRILLS.map((drill, idx) => (
              <button
                key={drill.id}
                type="button"
                onClick={() => {
                  setLoopIdx(idx);
                  setLoopInput('');
                  setShowLoopHint(false);
                  setLoopFeedback(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  loopIdx === idx
                    ? 'bg-bhasha-dark text-white'
                    : 'border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-muted-light dark:text-muted-dark'
                }`}
              >
                {drill.title}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-6 space-y-4">
            <div>
              <h2 className="font-display font-bold text-xl text-ink-light dark:text-ink-dark">
                {activeLoop.title}
              </h2>
              <p className="text-sm text-muted-light dark:text-muted-dark mt-1">
                {activeLoop.definition}
              </p>
            </div>
            <p className="text-sm font-medium text-ink-light dark:text-ink-dark">
              {activeLoop.prompt}
            </p>
            {showLoopHint && (
              <p className="text-xs rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-3 text-amber-900 dark:text-amber-200">
                Hint: {activeLoop.hint}
              </p>
            )}
            <input
              type="text"
              value={loopInput}
              onChange={(e) => setLoopInput(e.target.value)}
              placeholder="Write your practice sentence..."
              className="w-full h-11 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/50 dark:bg-canvas-dark px-4 text-sm focus:outline-none focus:ring-2 focus:ring-bhasha-primary/40"
            />
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setShowLoopHint(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-light dark:text-muted-dark cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Hint</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setLoopInput('');
                    setLoopFeedback(null);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-border-light dark:border-border-dark text-xs font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={handleCheckLoop}
                  disabled={!loopInput.trim()}
                  className="px-5 py-2 rounded-xl bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark disabled:opacity-50 cursor-pointer"
                >
                  Check Drill
                </button>
              </div>
            </div>
            {loopFeedback && (
              <div
                className={`rounded-xl p-4 text-xs space-y-1.5 border ${
                  loopFeedback.passed
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900 dark:bg-emerald-950/30 dark:border-emerald-800 dark:text-emerald-200'
                    : 'bg-amber-50 border-amber-200 text-amber-900 dark:bg-amber-950/30 dark:border-amber-800 dark:text-amber-200'
                }`}
              >
                <div className="flex items-center gap-1.5 font-semibold">
                  {loopFeedback.passed && <CheckCircle2 className="w-4 h-4" />}
                  <span>{loopFeedback.feedback}</span>
                </div>
                <p className="opacity-90">Example: “{activeLoop.sample}”</p>
              </div>
            )}
          </div>
        </div>
      )}
      {showDiagnostic && (
        <TimedDiagnosticModal onClose={() => setShowDiagnostic(false)} />
      )}
    </div>
  );
}
