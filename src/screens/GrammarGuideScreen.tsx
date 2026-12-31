import React, { useMemo, useState } from 'react';
import {
  Search,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  MessageSquareText,
  Volume2,
} from 'lucide-react';
import { GRAMMAR_TOPICS } from '../data/grammar';
import { copyToClipboard, speakText } from '../utils/storage';
import {
  CoursePlanView,
  CurriculaView,
} from '../components/CurriculumAndCourseViews';
import { StrategyLibraryView } from '../components/StrategyLibraryView';

type GuideSubTab = 'bangla' | 'curricula' | 'course_plan' | 'library';

interface GrammarGuideScreenProps {
  completedCurriculumTopics: string[];
  completedCourseWeeks: number[];
  onToggleCurriculumTopic: (id: string) => void;
  onToggleCourseWeek: (week: number) => void;
  onPracticeRule: (title: string) => void;
}

export function GrammarGuideScreen({
  completedCurriculumTopics,
  completedCourseWeeks,
  onToggleCurriculumTopic,
  onToggleCourseWeek,
  onPracticeRule,
}: GrammarGuideScreenProps) {
  const [subTab, setSubTab] = useState<GuideSubTab>('bangla');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedId, setExpandedId] = useState<string>(GRAMMAR_TOPICS[0]?.id ?? '');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(GRAMMAR_TOPICS.map((t) => t.categoryKey)))],
    []
  );

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GRAMMAR_TOPICS.filter((topic) => {
      const catMatch = selectedCategory === 'all' || topic.categoryKey === selectedCategory;
      const textMatch =
        !q ||
        topic.title.toLowerCase().includes(q) ||
        topic.subtitle.toLowerCase().includes(q) ||
        topic.description.toLowerCase().includes(q) ||
        topic.comparisons.some(
          (c) =>
            c.category.toLowerCase().includes(q) ||
            c.item1Value.toLowerCase().includes(q) ||
            c.item2Value.toLowerCase().includes(q)
        );
      return catMatch && textMatch;
    });
  }, [searchQuery, selectedCategory]);

  const handleCopy = async (key: string, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1500);
    }
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-ink-light dark:text-ink-dark">
            Guide & Full Library
          </h1>
          <p className="text-sm text-muted-light dark:text-muted-dark">
            Spoken Bangla grammar, all 7 language curricula (84 topics), 26-week course roadmap, and 23 strategy PDFs.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'bangla', label: 'Spoken Bangla' },
              { id: 'curricula', label: '7 Curricula (84)' },
              { id: 'course_plan', label: '26-Week Plan' },
              { id: 'library', label: 'Strategy & PDFs' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                subTab === tab.id
                  ? 'bg-bhasha-primary text-white'
                  : 'text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {subTab === 'bangla' && (
        <div className="space-y-5 max-w-4xl">
          <section className="space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-muted-light dark:text-muted-dark absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search grammar rules, pronouns, Dhaka vs Kolkata..."
                className="w-full h-11 pl-10 pr-4 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-sm focus:outline-none focus:ring-2 focus:ring-bhasha-primary/40"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer transition-colors ${
                    selectedCategory === cat
                      ? 'bg-bhasha-primary text-white'
                      : 'border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
                  }`}
                >
                  {cat === 'all' ? 'All Topics' : cat}
                </button>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            {filteredTopics.map((topic) => {
              const isOpen = expandedId === topic.id;
              return (
                <article
                  key={topic.id}
                  className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : topic.id)}
                    className="w-full px-5 py-4 flex items-start justify-between gap-4 text-left hover:bg-canvas-light/50 dark:hover:bg-canvas-dark/40 cursor-pointer transition-colors"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-bhasha-primary dark:text-bhasha-light">
                        {topic.categoryKey}
                      </p>
                      <h2 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
                        {topic.title}
                      </h2>
                      <p className="text-xs text-muted-light dark:text-muted-dark">
                        {topic.subtitle}
                      </p>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-muted-light shrink-0 mt-1" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-light shrink-0 mt-1" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 border-t border-border-light dark:border-border-dark space-y-4">
                      <p className="text-sm text-ink-light/90 dark:text-ink-dark/90 leading-relaxed">
                        {topic.description}
                      </p>

                      <div className="overflow-x-auto rounded-xl border border-border-light dark:border-border-dark">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-canvas-light dark:bg-canvas-dark text-muted-light dark:text-muted-dark">
                            <tr>
                              <th className="px-3.5 py-2.5 font-semibold">Context</th>
                              <th className="px-3.5 py-2.5 font-semibold">Form A</th>
                              <th className="px-3.5 py-2.5 font-semibold">Form B</th>
                              <th className="px-3.5 py-2.5 font-semibold">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border-light dark:divide-border-dark">
                            {topic.comparisons.map((row, idx) => {
                              const rowKey = `${topic.id}_${idx}`;
                              return (
                                <tr key={rowKey}>
                                  <td className="px-3.5 py-3 font-medium text-ink-light dark:text-ink-dark">
                                    <p>{row.category}</p>
                                    {row.note && (
                                      <p className="text-[11px] font-normal text-muted-light dark:text-muted-dark mt-0.5">
                                        {row.note}
                                      </p>
                                    )}
                                  </td>
                                  <td className="px-3.5 py-3">
                                    <p className="text-[10px] uppercase tracking-wider text-muted-light dark:text-muted-dark">
                                      {row.item1Label}
                                    </p>
                                    <p className="font-semibold text-sm text-ink-light dark:text-ink-dark">
                                      {row.item1Value}
                                    </p>
                                  </td>
                                  <td className="px-3.5 py-3">
                                    <p className="text-[10px] uppercase tracking-wider text-muted-light dark:text-muted-dark">
                                      {row.item2Label}
                                    </p>
                                    <p className="font-semibold text-sm text-ink-light dark:text-ink-dark">
                                      {row.item2Value}
                                    </p>
                                  </td>
                                  <td className="px-3.5 py-3 whitespace-nowrap">
                                    <div className="flex items-center gap-1">
                                      <button
                                        type="button"
                                        onClick={() => speakText(row.item1Value, 'bn-BD', 0.9)}
                                        aria-label="Speak example"
                                        className="p-1.5 rounded hover:bg-canvas-light dark:hover:bg-canvas-dark text-muted-light hover:text-ink-light cursor-pointer"
                                      >
                                        <Volume2 className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleCopy(rowKey, `${row.item1Value} / ${row.item2Value}`)}
                                        aria-label="Copy example"
                                        className="p-1.5 rounded hover:bg-canvas-light dark:hover:bg-canvas-dark text-muted-light hover:text-ink-light cursor-pointer"
                                      >
                                        {copiedKey === rowKey ? (
                                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                                        ) : (
                                          <Copy className="w-3.5 h-3.5" />
                                        )}
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                      {topic.tips.length > 0 && (
                        <ul className="space-y-1.5 text-xs text-muted-light dark:text-muted-dark">
                          {topic.tips.map((tip, i) => (
                            <li key={i} className="leading-relaxed">
                              • {tip}
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="flex justify-end pt-2">
                        <button
                          type="button"
                          onClick={() => onPracticeRule(topic.title)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-bhasha-soft dark:bg-bhasha-primary/20 text-bhasha-primary dark:text-bhasha-light text-xs font-semibold hover:bg-bhasha-primary hover:text-white cursor-pointer transition-colors"
                        >
                          <MessageSquareText className="w-3.5 h-3.5" />
                          <span>Practice this rule</span>
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </section>
        </div>
      )}

      {subTab === 'curricula' && (
        <CurriculaView
          completedTopicIds={completedCurriculumTopics}
          onToggleTopic={onToggleCurriculumTopic}
          onPracticePrompt={onPracticeRule}
        />
      )}

      {subTab === 'course_plan' && (
        <CoursePlanView
          completedWeeks={completedCourseWeeks}
          onToggleWeek={onToggleCourseWeek}
        />
      )}

      {subTab === 'library' && <StrategyLibraryView />}
    </div>
  );
}
