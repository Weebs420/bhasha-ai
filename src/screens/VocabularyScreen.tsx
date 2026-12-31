import React, { useMemo, useState, useEffect } from 'react';
import {
  Search,
  Volume2,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  RotateCw,
  Plus,
  CheckCircle2,
  ArrowRight,
  MessageSquareText,
  Layers,
  BookmarkPlus,
} from 'lucide-react';
import {
  CEFR_META,
  CONTEXTUAL_EXPRESSIONS,
} from '../data/vocabulary';
import {
  FlashcardProgress,
  FlashcardRating,
  TargetLanguageCode,
  VocabularyEntry,
} from '../types';
import {
  previewNextIntervalLabel,
  speakText,
} from '../utils/storage';
import { PhrasebookScreen } from './PhrasebookScreen';

type VocabSubTab = 'words' | 'flashcards' | 'bundles' | 'phrasebook';
type ListFilter = 'ALL' | 'SAVED' | 'OXFORD_3000' | 'OXFORD_5000';

interface VocabularyScreenProps {
  allEntries: VocabularyEntry[];
  savedWordSet: Set<string>;
  flashcardProgress: Record<number, FlashcardProgress>;
  openInFlashcardsSignal: number;
  onConsumeFlashcardsSignal: () => void;
  onToggleSaveWord: (entry: VocabularyEntry) => void;
  onAddCustomWord: (word: string, banglaMeaning: string, example?: string) => void;
  onRateFlashcard: (wordId: number, rating: FlashcardRating) => void;
  onSendToTranslator: (text: string, sourceLang: TargetLanguageCode, targetLang: TargetLanguageCode) => void;
  onPracticePhrase: (phrase: string, sourcePhrase: string) => void;
}

export function VocabularyScreen({
  allEntries,
  savedWordSet,
  flashcardProgress,
  openInFlashcardsSignal,
  onConsumeFlashcardsSignal,
  onToggleSaveWord,
  onAddCustomWord,
  onRateFlashcard,
  onSendToTranslator,
  onPracticePhrase,
}: VocabularyScreenProps) {
  const [subTab, setSubTab] = useState<VocabSubTab>('words');
  const [searchQuery, setSearchQuery] = useState('');
  const [cefrFilter, setCefrFilter] = useState<string>('ALL');
  const [listFilter, setListFilter] = useState<ListFilter>('ALL');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newWord, setNewWord] = useState('');
  const [newMeaning, setNewMeaning] = useState('');
  const [newExample, setNewExample] = useState('');
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [expressionCategory, setExpressionCategory] = useState<string>('All');

  useEffect(() => {
    if (openInFlashcardsSignal > 0) {
      setSubTab('flashcards');
      setIsFlipped(false);
      setCardIndex(0);
      onConsumeFlashcardsSignal();
    }
  }, [openInFlashcardsSignal, onConsumeFlashcardsSignal]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allEntries.filter((entry) => {
      const matchQuery =
        !q ||
        entry.word.toLowerCase().includes(q) ||
        entry.banglaMeaning.toLowerCase().includes(q) ||
        (entry.exampleUs?.toLowerCase().includes(q) ?? false);
      const matchCefr = cefrFilter === 'ALL' || entry.cefr === cefrFilter;
      const isSaved = savedWordSet.has(entry.word.toLowerCase());
      const matchList =
        listFilter === 'ALL' ||
        (listFilter === 'SAVED' && isSaved) ||
        (listFilter === 'OXFORD_3000' && entry.inOxford3000) ||
        (listFilter === 'OXFORD_5000' && entry.inOxford5000);
      return matchQuery && matchCefr && matchList;
    });
  }, [allEntries, searchQuery, cefrFilter, listFilter, savedWordSet]);

  const dueCards = useMemo(() => {
    const now = Date.now();
    return allEntries.filter((entry) => {
      const progress = flashcardProgress[entry.id];
      return !progress || progress.nextReviewEpochMs <= now;
    });
  }, [allEntries, flashcardProgress]);

  const activeCard = dueCards.length > 0 ? dueCards[cardIndex % dueCards.length] : null;
  const activeCardProgress = activeCard ? flashcardProgress[activeCard.id] : undefined;

  const handleRate = (rating: FlashcardRating) => {
    if (!activeCard) return;
    onRateFlashcard(activeCard.id, rating);
    setReviewedCount((c) => c + 1);
    setIsFlipped(false);
    setCardIndex(0);
  };

  const handleAddWord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord.trim() || !newMeaning.trim()) return;
    onAddCustomWord(newWord.trim(), newMeaning.trim(), newExample.trim() || undefined);
    setNewWord('');
    setNewMeaning('');
    setNewExample('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header & Sub-tabs */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-ink-light dark:text-ink-dark">
            Vocabulary & Phrasebook
          </h1>
          <p className="text-sm text-muted-light dark:text-muted-dark tabular-nums">
            {allEntries.length} words · {savedWordSet.size} saved · {dueCards.length} flashcards due
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'words', label: 'Words' },
              { id: 'flashcards', label: `Flashcards (${dueCards.length})` },
              { id: 'bundles', label: 'Bundles' },
              { id: 'phrasebook', label: 'Phrasebook' },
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

      {/* Sub-tab: Words */}
      {subTab === 'words' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-muted-light dark:text-muted-dark absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search English words, Bangla meanings, or examples..."
                className="w-full h-11 pl-10 pr-4 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-sm focus:outline-none focus:ring-2 focus:ring-bhasha-primary/40"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowAddForm((v) => !v)}
              className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Word</span>
            </button>
          </div>

          {showAddForm && (
            <form
              onSubmit={handleAddWord}
              className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 grid grid-cols-1 sm:grid-cols-3 gap-3"
            >
              <input
                type="text"
                value={newWord}
                onChange={(e) => setNewWord(e.target.value)}
                placeholder="English word or phrase"
                required
                className="h-10 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark px-3 text-sm focus:outline-none focus:ring-2 focus:ring-bhasha-primary/40"
              />
              <input
                type="text"
                value={newMeaning}
                onChange={(e) => setNewMeaning(e.target.value)}
                placeholder="Bangla meaning"
                required
                className="h-10 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark px-3 text-sm focus:outline-none focus:ring-2 focus:ring-bhasha-primary/40"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newExample}
                  onChange={(e) => setNewExample(e.target.value)}
                  placeholder="Optional example"
                  className="flex-1 min-w-0 h-10 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark px-3 text-sm focus:outline-none focus:ring-2 focus:ring-bhasha-primary/40"
                />
                <button
                  type="submit"
                  className="px-4 h-10 rounded-xl bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark cursor-pointer shrink-0"
                >
                  Save
                </button>
              </div>
            </form>
          )}

          {/* Filters */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(['ALL', 'SAVED', 'OXFORD_3000', 'OXFORD_5000'] as const).map((lf) => (
                <button
                  key={lf}
                  type="button"
                  onClick={() => setListFilter(lf)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    listFilter === lf
                      ? 'bg-bhasha-primary text-white'
                      : 'border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
                  }`}
                >
                  {lf === 'ALL' ? 'All Lists' : lf === 'SAVED' ? 'Saved' : lf === 'OXFORD_3000' ? 'Oxford 3000' : 'Oxford 5000'}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {['ALL', 'A1', 'A2', 'B1', 'B2', 'C1'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setCefrFilter(lvl)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    cefrFilter === lvl
                      ? 'bg-bhasha-dark text-white'
                      : 'border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
                  }`}
                >
                  {lvl === 'ALL' ? 'Any CEFR' : lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Word Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEntries.map((entry) => {
              const saved = savedWordSet.has(entry.word.toLowerCase());
              const cefrColor = CEFR_META[entry.cefr]?.color ?? '#153CB4';
              const dictUrl = `https://www.oxfordlearnersdictionaries.com/definition/english/${encodeURIComponent(entry.word.toLowerCase())}`;
              return (
                <article
                  key={entry.id}
                  className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
                          {entry.word}
                        </h3>
                        <p className="text-xs text-muted-light dark:text-muted-dark">
                          {entry.pos} ·{' '}
                          <span style={{ color: cefrColor }} className="font-semibold">
                            {entry.cefr}
                          </span>
                          {entry.inOxford3000 ? ' · Oxford 3000' : entry.inOxford5000 ? ' · Oxford 5000' : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleSaveWord(entry)}
                        aria-label={saved ? 'Unsave word' : 'Save word'}
                        className="p-1.5 rounded-lg text-muted-light dark:text-muted-dark hover:text-bhasha-primary cursor-pointer"
                      >
                        {saved ? (
                          <BookmarkCheck className="w-5 h-5 text-bhasha-primary dark:text-bhasha-light" />
                        ) : (
                          <Bookmark className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                    <p className="text-base font-medium text-ink-light dark:text-ink-dark">
                      {entry.banglaMeaning}
                    </p>
                    {entry.exampleUs && (
                      <p className="text-xs text-muted-light dark:text-muted-dark leading-relaxed">
                        “{entry.exampleUs}”
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-border-light dark:border-border-dark text-xs">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => speakText(entry.word, 'en-US', 0.95)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-canvas-light dark:hover:bg-canvas-dark text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>US</span>
                      </button>
                      <a
                        href={dictUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-canvas-light dark:hover:bg-canvas-dark text-muted-light dark:text-muted-dark hover:text-bhasha-primary"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Dict</span>
                      </a>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onSendToTranslator(entry.word, 'en-US', 'bn')}
                        className="px-2 py-1 rounded-lg font-semibold text-bhasha-primary dark:text-bhasha-light hover:bg-bhasha-soft dark:hover:bg-bhasha-primary/20 cursor-pointer"
                      >
                        Translate
                      </button>
                      <button
                        type="button"
                        onClick={() => onPracticePhrase(entry.exampleUs || entry.word, entry.banglaMeaning)}
                        className="px-2 py-1 rounded-lg font-semibold text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark cursor-pointer"
                      >
                        Practice
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Sub-tab: SM-2 Flashcards */}
      {subTab === 'flashcards' && (
        <div className="max-w-2xl mx-auto space-y-5">
          {!activeCard ? (
            <div className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-10 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h2 className="font-display font-bold text-xl text-ink-light dark:text-ink-dark">
                All caught up for now
              </h2>
              <p className="text-sm text-muted-light dark:text-muted-dark">
                You completed {reviewedCount} review{reviewedCount === 1 ? '' : 's'} this session. Come back when your next SM-2 intervals open, or browse Words to add more phrases.
              </p>
              <button
                type="button"
                onClick={() => setSubTab('words')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-bhasha-primary text-white text-sm font-semibold cursor-pointer"
              >
                <span>Browse Words</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs font-medium text-muted-light dark:text-muted-dark tabular-nums">
                <span>{dueCards.length} due in queue</span>
                <span>{reviewedCount} reviewed this session</span>
              </div>

              <div
                onClick={() => setIsFlipped((f) => !f)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsFlipped((f) => !f);
                  }
                }}
                className="min-h-[280px] rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-8 flex flex-col items-center justify-center text-center gap-4 cursor-pointer hover:border-bhasha-primary/70 transition-colors select-none"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-bhasha-primary dark:text-bhasha-light">
                  {activeCard.pos} · {activeCard.cefr}
                </span>
                <p className="font-display font-bold text-3xl sm:text-4xl text-ink-light dark:text-ink-dark">
                  {activeCard.word}
                </p>

                {!isFlipped ? (
                  <p className="inline-flex items-center gap-1.5 text-sm text-muted-light dark:text-muted-dark pt-4">
                    <RotateCw className="w-4 h-4" />
                    <span>Tap card to reveal Bangla meaning & example</span>
                  </p>
                ) : (
                  <div className="space-y-2 pt-3 border-t border-border-light dark:border-border-dark w-full max-w-md">
                    <p className="text-xl font-bold text-bhasha-primary dark:text-bhasha-light">
                      {activeCard.banglaMeaning}
                    </p>
                    {activeCard.exampleUs && (
                      <p className="text-sm text-muted-light dark:text-muted-dark">
                        “{activeCard.exampleUs}”
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakText(activeCard.word, 'en-US', 0.9);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark text-xs font-semibold text-ink-light dark:text-ink-dark hover:bg-canvas-light dark:hover:bg-canvas-dark mt-2 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Listen</span>
                    </button>
                  </div>
                )}
              </div>

              {isFlipped ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {(
                    [
                      { rating: 'AGAIN', label: 'Again', tone: 'text-red-700 dark:text-red-300 border-red-200 dark:border-red-900 hover:bg-red-50 dark:hover:bg-red-950/40' },
                      { rating: 'HARD', label: 'Hard', tone: 'text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-900 hover:bg-amber-50 dark:hover:bg-amber-950/40' },
                      { rating: 'GOOD', label: 'Good', tone: 'text-bhasha-primary dark:text-bhasha-light border-bhasha-primary/30 hover:bg-bhasha-soft dark:hover:bg-bhasha-primary/20' },
                      { rating: 'EASY', label: 'Easy', tone: 'text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900 hover:bg-emerald-50 dark:hover:bg-emerald-950/40' },
                    ] as const
                  ).map((btn) => (
                    <button
                      key={btn.rating}
                      type="button"
                      onClick={() => handleRate(btn.rating)}
                      className={`py-3 rounded-xl border bg-surface-light dark:bg-surface-dark flex flex-col items-center gap-0.5 cursor-pointer transition-colors ${btn.tone}`}
                    >
                      <span className="text-sm font-bold">{btn.label}</span>
                      <span className="text-[11px] font-mono tabular-nums opacity-80">
                        {previewNextIntervalLabel(activeCardProgress, btn.rating)}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsFlipped(true)}
                  className="w-full py-3 rounded-xl bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark cursor-pointer transition-colors"
                >
                  Show Answer
                </button>
              )}
            </>
          )}
        </div>
      )}

      {/* Sub-tab: Contextual Expression Bundles */}
      {subTab === 'bundles' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Idioms', 'Slang', 'Collocations', 'Professional', 'Regional'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setExpressionCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  expressionCategory === cat
                    ? 'bg-bhasha-primary text-white'
                    : 'border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CONTEXTUAL_EXPRESSIONS.filter(
              (item) => expressionCategory === 'All' || item.category === expressionCategory
            ).map((item) => {
              const saved = savedWordSet.has(item.expression.toLowerCase());
              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-muted-light dark:text-muted-dark">
                      <Layers className="w-3.5 h-3.5 text-bhasha-primary dark:text-bhasha-light" />
                      <span className="font-semibold text-bhasha-primary dark:text-bhasha-light">
                        {item.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.registerLabel}</span>
                    </div>
                    <p className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
                      {item.expression}
                    </p>
                    <p className="text-sm font-medium text-ink-light/90 dark:text-ink-dark/90">
                      {item.banglaExplanation}
                    </p>
                    <p className="text-xs text-muted-light dark:text-muted-dark">
                      “{item.exampleSentence}”
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border-light dark:border-border-dark">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => speakText(item.expression, 'en-US', 0.95)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Listen</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onAddCustomWord(item.expression, item.banglaExplanation, item.exampleSentence)
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-ink-light dark:text-ink-dark hover:text-bhasha-primary cursor-pointer"
                      >
                        {saved ? (
                          <BookmarkCheck className="w-3.5 h-3.5 text-bhasha-primary" />
                        ) : (
                          <BookmarkPlus className="w-3.5 h-3.5" />
                        )}
                        <span>{saved ? 'Saved' : 'Save to Vocab'}</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onPracticePhrase(item.expression, item.banglaExplanation)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bhasha-soft dark:bg-bhasha-primary/20 text-bhasha-primary dark:text-bhasha-light text-xs font-semibold cursor-pointer"
                    >
                      <MessageSquareText className="w-3.5 h-3.5" />
                      <span>Use in Roleplay</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Sub-tab: Phrasebook */}
      {subTab === 'phrasebook' && (
        <PhrasebookScreen
          onSendToTranslator={onSendToTranslator}
          onPracticePhrase={onPracticePhrase}
        />
      )}
    </div>
  );
}
