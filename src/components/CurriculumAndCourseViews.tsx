import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  Flag,
  MessageSquareText,
} from 'lucide-react';
import { ALL_LANGUAGE_CURRICULA } from '../data/curriculaFull';
import { FULL_COURSE_WEEKS } from '../data/coursePlanFull';

interface CurriculaViewProps {
  completedTopicIds: string[];
  onToggleTopic: (id: string) => void;
  onPracticePrompt: (prompt: string) => void;
}

export function CurriculaView({
  completedTopicIds,
  onToggleTopic,
  onPracticePrompt,
}: CurriculaViewProps) {
  const [selectedLangId, setSelectedLangId] = useState(ALL_LANGUAGE_CURRICULA[0]?.id ?? 'english');
  const [levelFilter, setLevelFilter] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');

  const active =
    ALL_LANGUAGE_CURRICULA.find((c) => c.id === selectedLangId) ?? ALL_LANGUAGE_CURRICULA[0];
  if (!active) return null;

  const filteredTopics = active.topics.filter(
    (t) => levelFilter === 'all' || t.level === levelFilter
  );
  const doneInLang = active.topics.filter((t) => completedTopicIds.includes(t.id)).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-1.5">
        {ALL_LANGUAGE_CURRICULA.map((curr) => (
          <button
            key={curr.id}
            type="button"
            onClick={() => setSelectedLangId(curr.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              curr.id === active.id
                ? 'bg-bhasha-dark text-white'
                : 'border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
            }`}
          >
            {curr.flag} {curr.name} ({curr.topics.length})
          </button>
        ))}
      </div>

      <section className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-bhasha-primary dark:text-bhasha-light">
            {active.badge} · {doneInLang} / {active.topics.length} completed
          </p>
          <h2 className="font-display font-bold text-xl text-ink-light dark:text-ink-dark">
            {active.flag} {active.name} Curriculum
          </h2>
          <p className="text-xs text-muted-light dark:text-muted-dark max-w-2xl">
            {active.intro}
          </p>
        </div>
        <a
          href={active.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border-light dark:border-border-dark text-xs font-semibold text-bhasha-primary dark:text-bhasha-light hover:border-bhasha-primary whitespace-nowrap shrink-0"
        >
          <span>{active.externalLabel}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </section>

      <div className="flex flex-wrap gap-1.5">
        {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => setLevelFilter(lvl)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
              levelFilter === lvl
                ? 'bg-bhasha-primary text-white'
                : 'border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-muted-light dark:text-muted-dark'
            }`}
          >
            {lvl === 'all' ? 'All Levels' : lvl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTopics.map((topic) => {
          const done = completedTopicIds.includes(topic.id);
          return (
            <article
              key={topic.id}
              className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-bhasha-primary dark:text-bhasha-light">
                      {topic.level} · {topic.coreTheme}
                    </p>
                    <h3 className="font-display font-bold text-base text-ink-light dark:text-ink-dark">
                      {topic.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleTopic(topic.id)}
                    aria-label={done ? 'Mark incomplete' : 'Mark complete'}
                    className="cursor-pointer text-muted-light hover:text-emerald-600 shrink-0"
                  >
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-muted-light dark:text-muted-dark leading-relaxed">
                  {topic.subtopics}
                </p>
              </div>
              <div className="pt-2 border-t border-border-light dark:border-border-dark flex items-center justify-between gap-2">
                <p className="text-[11px] italic text-muted-light dark:text-muted-dark line-clamp-1">
                  “{topic.samplePrompt}”
                </p>
                <button
                  type="button"
                  onClick={() => onPracticePrompt(topic.samplePrompt)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-bhasha-primary dark:text-bhasha-light whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <MessageSquareText className="w-3.5 h-3.5" />
                  <span>Practice</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

interface CoursePlanViewProps {
  completedWeeks: number[];
  onToggleWeek: (week: number) => void;
}

export function CoursePlanView({ completedWeeks, onToggleWeek }: CoursePlanViewProps) {
  const [stage, setStage] = useState<'all' | 'month_1' | 'b2' | 'c1' | 'c2_final'>('all');
  const filtered = FULL_COURSE_WEEKS.filter((w) => stage === 'all' || w.stageFilter === stage);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: `All (${FULL_COURSE_WEEKS.length})` },
              { id: 'month_1', label: 'Month 1' },
              { id: 'b2', label: 'B2' },
              { id: 'c1', label: 'C1' },
              { id: 'c2_final', label: 'C2 & Final' },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStage(s.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                stage === s.id
                  ? 'bg-bhasha-primary text-white'
                  : 'border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-muted-light dark:text-muted-dark'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <span className="text-xs font-medium text-muted-light dark:text-muted-dark tabular-nums">
          {completedWeeks.length} / {FULL_COURSE_WEEKS.length} weeks complete
        </span>
      </div>

      <div className="space-y-2.5">
        {filtered.map((item) => {
          const done = completedWeeks.includes(item.week);
          return (
            <div
              key={item.week}
              className="rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 flex items-start justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-bold text-bhasha-primary dark:text-bhasha-light tabular-nums">
                    Week {item.week}
                  </span>
                  <span className="text-muted-light dark:text-muted-dark">· {item.stage}</span>
                  {(item.isSelectionMock || item.examGateLabel) && (
                    <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-semibold">
                      <Flag className="w-3 h-3" />
                      {item.examGateLabel || 'Checkpoint Mock'}
                    </span>
                  )}
                </div>
                <p className="text-sm text-ink-light dark:text-ink-dark">{item.milestone}</p>
              </div>
              <button
                type="button"
                onClick={() => onToggleWeek(item.week)}
                aria-label={done ? 'Unmark week' : 'Complete week'}
                className="cursor-pointer text-muted-light hover:text-emerald-600 shrink-0 mt-0.5"
              >
                {done ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                ) : (
                  <Circle className="w-5 h-5" />
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
