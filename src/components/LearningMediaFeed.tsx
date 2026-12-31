import React, { useMemo, useState } from 'react';
import {
  Volume2,
  Square,
  BookmarkPlus,
  BookmarkCheck,
  CheckCircle2,
  MessageSquareText,
  Sparkles,
  X,
  Eye,
  EyeOff,
  RotateCcw,
} from 'lucide-react';
import {
  MICRO_LESSONS,
  MicroLesson,
  rankMicroLessons,
} from '../data/integratedArchitecture';
import { LearnerOnboardingState } from '../data/productBlueprint';
import { RecurringError, ScenarioProgressRecord } from '../types';
import { speakText, stopSpeaking } from '../utils/storage';

const DAILY_FOCUS_CAP = 3;

interface LearningMediaFeedProps {
  onboarding: LearnerOnboardingState | null;
  recurringErrors: RecurringError[];
  scenarioProgress: Record<string, ScenarioProgressRecord>;
  savedWordSet: Set<string>;
  completedLessonIds: string[];
  skippedLessonIds: string[];
  onToggleCompleteLesson: (lessonId: string) => void;
  onSkipLesson: (lessonId: string) => void;
  onResetSkipped: () => void;
  onSavePhrase: (phrase: string, banglaMeaning: string, example: string) => void;
  onPracticeLesson: (lesson: MicroLesson) => void;
}

export function LearningMediaFeed({
  onboarding,
  recurringErrors,
  scenarioProgress,
  savedWordSet,
  completedLessonIds,
  skippedLessonIds,
  onToggleCompleteLesson,
  onSkipLesson,
  onResetSkipped,
  onSavePhrase,
  onPracticeLesson,
}: LearningMediaFeedProps) {
  const [mode, setMode] = useState<'for_you' | 'all'>('for_you');
  const [langFilter, setLangFilter] = useState<string>('All');
  const [playbackRate, setPlaybackRate] = useState<number>(1.0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [showBanglaCues, setShowBanglaCues] = useState<boolean>(true);
  const [expandedAll, setExpandedAll] = useState<boolean>(false);

  const languages = useMemo(
    () => ['All', ...Array.from(new Set(MICRO_LESSONS.map((l) => l.language)))],
    []
  );

  const ranked = useMemo(
    () =>
      rankMicroLessons(MICRO_LESSONS, {
        onboarding,
        recurringErrors,
        scenarioProgress,
        completedLessonIds,
        skippedLessonIds,
      }),
    [onboarding, recurringErrors, scenarioProgress, completedLessonIds, skippedLessonIds]
  );

  const visibleItems = useMemo(() => {
    const base =
      mode === 'for_you'
        ? ranked
        : MICRO_LESSONS.map((lesson) => ({
            lesson,
            score: 0,
            reasons: [`${lesson.language} · ${lesson.category} micro-lesson`],
          }));
    const filtered = base.filter(
      (item) => langFilter === 'All' || item.lesson.language === langFilter
    );
    return mode === 'for_you' && !expandedAll ? filtered.slice(0, 4) : filtered;
  }, [mode, ranked, langFilter, expandedAll]);

  const completedCount = completedLessonIds.length;

  const handleTogglePlay = (lesson: MicroLesson) => {
    if (playingId === lesson.id) {
      stopSpeaking();
      setPlayingId(null);
      return;
    }
    const text = lesson.lines.map((ln) => ln.text).join('. ');
    setPlayingId(lesson.id);
    speakText(text, lesson.speechLocale, playbackRate, () => setPlayingId(null));
  };

  return (
    <div className="space-y-5">
      {/* Anti-doomscroll Mindful Feed Header */}
      <section className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-bhasha-primary dark:text-bhasha-light">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Personalized Learning Feed · Audio-Backed Micro-Lessons</span>
          </div>
          <p className="text-xs text-muted-light dark:text-muted-dark max-w-2xl">
            Short, structured lessons ranked transparently from your local goal and error signals — designed for focused practice, not endless scrolling.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs shrink-0">
          <div className="px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark/60 font-mono tabular-nums">
            Focus Goal: <strong>{Math.min(completedCount, DAILY_FOCUS_CAP)}/{DAILY_FOCUS_CAP}</strong> lessons
            {completedCount >= DAILY_FOCUS_CAP && (
              <span className="ml-1.5 text-emerald-700 dark:text-emerald-400">· Goal met</span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setShowBanglaCues((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark font-semibold hover:border-bhasha-primary cursor-pointer"
          >
            {showBanglaCues ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>Bangla Cues {showBanglaCues ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </section>

      {/* Mode, Language Filter & Playback Speed */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-1 rounded-lg bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-xs">
            <button
              type="button"
              onClick={() => setMode('for_you')}
              className={`px-3 py-1 rounded-md font-semibold cursor-pointer ${
                mode === 'for_you' ? 'bg-bhasha-primary text-white' : 'text-muted-light dark:text-muted-dark'
              }`}
            >
              For You (Ranked)
            </button>
            <button
              type="button"
              onClick={() => setMode('all')}
              className={`px-3 py-1 rounded-md font-semibold cursor-pointer ${
                mode === 'all' ? 'bg-bhasha-primary text-white' : 'text-muted-light dark:text-muted-dark'
              }`}
            >
              All ({MICRO_LESSONS.length})
            </button>
          </div>

          <select
            aria-label="Filter micro-lessons by language"
            value={langFilter}
            onChange={(e) => setLangFilter(e.target.value)}
            className="h-9 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-2.5 text-xs font-medium"
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang === 'All' ? 'All Languages' : lang}
              </option>
            ))}
          </select>

          {skippedLessonIds.length > 0 && (
            <button
              type="button"
              onClick={onResetSkipped}
              className="inline-flex items-center gap-1 text-xs font-semibold text-muted-light dark:text-muted-dark hover:text-bhasha-primary cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restore {skippedLessonIds.length} skipped</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-1 text-xs">
          <span className="text-muted-light dark:text-muted-dark mr-1">Speed:</span>
          {[0.85, 1.0, 1.25].map((rate) => (
            <button
              key={rate}
              type="button"
              onClick={() => setPlaybackRate(rate)}
              className={`px-2 py-1 rounded-md font-mono font-semibold cursor-pointer ${
                playbackRate === rate
                  ? 'bg-bhasha-soft dark:bg-bhasha-primary/20 text-bhasha-primary dark:text-bhasha-light'
                  : 'text-muted-light dark:text-muted-dark hover:bg-surface-light dark:hover:bg-surface-dark'
              }`}
            >
              {rate}x
            </button>
          ))}
        </div>
      </div>

      {/* Micro-Lesson Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {visibleItems.map(({ lesson, reasons }) => {
          const isCompleted = completedLessonIds.includes(lesson.id);
          const isPlaying = playingId === lesson.id;
          const isSaved = savedWordSet.has(lesson.keyPhrase.toLowerCase());

          return (
            <article
              key={lesson.id}
              className={`rounded-2xl border bg-surface-light dark:bg-surface-dark p-5 flex flex-col justify-between gap-4 ${
                isCompleted
                  ? 'border-emerald-300 dark:border-emerald-800/80'
                  : 'border-border-light dark:border-border-dark'
              }`}
            >
              <div className="space-y-3">
                {/* Metadata & Skip */}
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-semibold text-bhasha-primary dark:text-bhasha-light">
                      {lesson.language} · {lesson.pillar} · {lesson.register} · {lesson.durationSec}s
                    </p>
                    <h3 className="font-display font-bold text-base text-ink-light dark:text-ink-dark">
                      {lesson.title}
                    </h3>
                    <p className="text-xs text-muted-light dark:text-muted-dark">
                      {lesson.banglaTitle}
                    </p>
                  </div>
                  {mode === 'for_you' && (
                    <button
                      type="button"
                      onClick={() => onSkipLesson(lesson.id)}
                      aria-label="Skip lesson from feed"
                      title="Hide from For You feed"
                      className="p-1 rounded-lg text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Transparent Personalization Explanation */}
                <p className="text-[11px] text-muted-light dark:text-muted-dark border-l-2 border-bhasha-primary/50 pl-2.5">
                  <strong>Why recommended:</strong> {reasons[0]}
                </p>

                {/* Script / Subtitles */}
                <div className="rounded-xl bg-canvas-light/70 dark:bg-canvas-dark/60 p-3.5 space-y-2 text-xs">
                  {lesson.lines.map((ln, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <p className="text-ink-light dark:text-ink-dark">
                        <strong className="text-bhasha-primary dark:text-bhasha-light">{ln.speaker}:</strong>{' '}
                        {ln.text}
                      </p>
                      {showBanglaCues && (
                        <p className="text-[11px] text-muted-light dark:text-muted-dark pl-2">
                          {ln.banglaCue}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Key Phrase + Bangla Explanation */}
                <div className="space-y-1 text-xs">
                  <p className="font-semibold text-ink-light dark:text-ink-dark">
                    Key phrase: “{lesson.keyPhrase}”
                  </p>
                  <p className="text-muted-light dark:text-muted-dark">{lesson.banglaExplanation}</p>
                  <p className="text-[11px] text-ink-light/85 dark:text-ink-dark/85 pt-0.5">
                    <strong>Takeaway:</strong> {lesson.takeaway}
                  </p>
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border-light dark:border-border-dark">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleTogglePlay(lesson)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bhasha-primary text-white text-xs font-semibold hover:bg-bhasha-dark cursor-pointer"
                  >
                    {isPlaying ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    <span>{isPlaying ? 'Stop' : 'Play'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSavePhrase(lesson.keyPhrase, lesson.banglaExplanation, lesson.takeaway)
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border-light dark:border-border-dark text-xs font-semibold text-ink-light dark:text-ink-dark hover:border-bhasha-primary cursor-pointer"
                  >
                    {isSaved ? (
                      <BookmarkCheck className="w-3.5 h-3.5 text-bhasha-primary" />
                    ) : (
                      <BookmarkPlus className="w-3.5 h-3.5" />
                    )}
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleCompleteLesson(lesson.id)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                      isCompleted
                        ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300'
                        : 'border-border-light dark:border-border-dark text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isCompleted ? 'Done' : 'Mark Done'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onPracticeLesson(lesson)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-bhasha-primary dark:text-bhasha-light hover:underline cursor-pointer"
                >
                  <MessageSquareText className="w-3.5 h-3.5" />
                  <span>Practice</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {mode === 'for_you' && ranked.length > 4 && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setExpandedAll((v) => !v)}
            className="px-4 py-2 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs font-semibold text-ink-light dark:text-ink-dark hover:border-bhasha-primary cursor-pointer"
          >
            {expandedAll ? 'Show focused top 4' : `Show remaining ${ranked.length - 4} ranked micro-lessons`}
          </button>
        </div>
      )}

      <p className="text-[11px] text-center text-muted-light dark:text-muted-dark">
        Cloud video streaming/transcoding is planned for production; this preview plays structured audio micro-lessons directly in your browser.
      </p>
    </div>
  );
}
