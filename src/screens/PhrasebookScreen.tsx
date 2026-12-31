import React, { useMemo, useState } from 'react';
import {
  Search,
  Volume2,
  Copy,
  Check,
  ArrowRight,
  MessageSquareText,
} from 'lucide-react';
import {
  PHRASEBOOK_ENTRIES,
  PHRASEBOOK_GROUPS,
  TONE_STORY_VIGNETTES,
} from '../data/phrasebook';
import { TargetLanguageCode, ToneId } from '../types';
import { copyToClipboard, speakText } from '../utils/storage';

interface PhrasebookScreenProps {
  onSendToTranslator: (text: string, sourceLang: TargetLanguageCode, targetLang: TargetLanguageCode) => void;
  onPracticePhrase: (phrase: string, sourcePhrase: string) => void;
}

export function PhrasebookScreen({
  onSendToTranslator,
  onPracticePhrase,
}: PhrasebookScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [vignetteTone, setVignetteTone] = useState<ToneId>('casual');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PHRASEBOOK_ENTRIES.filter((entry) => {
      const catMatch = selectedCategory === 'all' || entry.category === selectedCategory;
      const textMatch =
        !q ||
        entry.bangla.toLowerCase().includes(q) ||
        entry.english.toLowerCase().includes(q) ||
        (entry.note?.toLowerCase().includes(q) ?? false);
      return catMatch && textMatch;
    });
  }, [selectedCategory, searchQuery]);

  const handleCopy = async (id: number, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    }
  };

  const vignette = TONE_STORY_VIGNETTES[vignetteTone];

  return (
    <div className="space-y-6">
      {/* Tone Story Vignette Banner */}
      <section className="rounded-2xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-bhasha-primary dark:text-bhasha-light">
              Tone in Real Life
            </p>
            <h2 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
              {vignette.title}
            </h2>
            <p className="text-xs text-muted-light dark:text-muted-dark">
              {vignette.setting}
            </p>
          </div>
          <div className="inline-flex p-1 rounded-xl bg-canvas-light dark:bg-canvas-dark border border-border-light dark:border-border-dark">
            {(['casual', 'neutral', 'formal'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setVignetteTone(t)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize cursor-pointer transition-colors ${
                  vignetteTone === t
                    ? 'bg-bhasha-primary text-white'
                    : 'text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-bhasha-soft/60 dark:bg-canvas-dark/60 p-4 space-y-1">
          <p className="text-lg font-bold text-ink-light dark:text-ink-dark">
            {vignette.phrase}
          </p>
          <p className="text-sm text-ink-light/90 dark:text-ink-dark/90">
            {vignette.meaning}
          </p>
          <p className="text-xs text-muted-light dark:text-muted-dark pt-1">
            {vignette.takeaway}
          </p>
        </div>
      </section>

      {/* Search & Category Groups */}
      <section className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-muted-light dark:text-muted-dark absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Dhaka slang, idioms, Banglish, or English meaning..."
            className="w-full h-11 pl-10 pr-4 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-sm focus:outline-none focus:ring-2 focus:ring-bhasha-primary/40"
          />
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          {PHRASEBOOK_GROUPS.map((group) => (
            <div key={group.title} className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-light dark:text-muted-dark mr-1">
                {group.title}
              </span>
              {group.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedCategory(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    selectedCategory === item.id
                      ? 'bg-bhasha-primary text-white'
                      : 'border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Results Count */}
      <p className="text-xs font-medium text-muted-light dark:text-muted-dark tabular-nums">
        Showing {filtered.length} of {PHRASEBOOK_ENTRIES.length} expressions
      </p>

      {/* Entry Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-10 text-center text-sm text-muted-light dark:text-muted-dark">
          No phrasebook entries match your filter. Try clearing the search or selecting All.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((entry) => (
            <article
              key={entry.id}
              className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs text-muted-light dark:text-muted-dark">
                  <span className="capitalize font-semibold text-bhasha-primary dark:text-bhasha-light">
                    {entry.category}
                  </span>
                  {entry.category === 'uncensored' && (
                    <span className="text-amber-700 dark:text-amber-400 font-medium">
                      Street / Raw
                    </span>
                  )}
                </div>
                <p className="text-xl font-bold text-ink-light dark:text-ink-dark leading-snug">
                  {entry.bangla}
                </p>
                <p className="text-sm font-medium text-ink-light/90 dark:text-ink-dark/90">
                  {entry.english}
                </p>
                {entry.example && (
                  <p className="text-xs text-muted-light dark:text-muted-dark pt-1">
                    “{entry.example}”
                  </p>
                )}
                {entry.note && (
                  <p className="text-xs text-muted-light dark:text-muted-dark">
                    {entry.note}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border-light dark:border-border-dark">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => speakText(entry.bangla, 'bn-BD', 0.95)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark hover:bg-canvas-light dark:hover:bg-canvas-dark cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Speak</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy(entry.id, entry.bangla)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark hover:bg-canvas-light dark:hover:bg-canvas-dark cursor-pointer"
                  >
                    {copiedId === entry.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedId === entry.id ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onSendToTranslator(entry.bangla, 'bn', 'en-US')}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-bhasha-soft dark:bg-bhasha-primary/20 text-bhasha-primary dark:text-bhasha-light text-xs font-semibold cursor-pointer"
                  >
                    <span>Translate</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onPracticePhrase(entry.english, entry.bangla)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border-light dark:border-border-dark text-xs font-semibold text-ink-light dark:text-ink-dark hover:border-bhasha-primary cursor-pointer"
                  >
                    <MessageSquareText className="w-3 h-3" />
                    <span>Practice</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
