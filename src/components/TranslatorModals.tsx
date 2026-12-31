import React, { useState } from 'react';
import {
  X,
  Volume2,
  Copy,
  Check,
  Download,
  Trash2,
  RotateCcw,
  Sun,
  Moon,
  AlertTriangle,
  Compass,
  Send,
  Users,
  Clock,
  HelpCircle,
} from 'lucide-react';
import {
  AppTab,
  FeedbackEntry,
  LANGUAGES,
  TranslationHistoryItem,
} from '../types';
import {
  LEARNER_USER_PERSONAS,
  OFFLINE_PACKS,
  URGENT_SOS_PHRASES,
} from '../data/tutorData';
import { REGIONAL_DIALECT_PACKS } from '../data/offlinePacksFull';
import {
  copyToClipboard,
  formatRelativeTime,
  speakText,
} from '../utils/storage';

interface ModalFrameProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
}

export function ModalFrame({
  title,
  subtitle,
  onClose,
  children,
  maxWidthClass = 'max-w-2xl',
}: ModalFrameProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-light/45 dark:bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`w-full ${maxWidthClass} max-h-[88vh] flex flex-col rounded-2xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-2xl overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-border-light dark:border-border-dark">
          <div>
            <h2 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm text-muted-light dark:text-muted-dark mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-lg text-muted-light dark:text-muted-dark hover:bg-canvas-light dark:hover:bg-canvas-dark transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}

/* ---------------- Offline Language Packs Modal ---------------- */
interface OfflinePacksModalProps {
  installedCodes: string[];
  onTogglePack: (code: string) => void;
  onClose: () => void;
}

export function OfflinePacksModal({
  installedCodes,
  onTogglePack,
  onClose,
}: OfflinePacksModalProps) {
  return (
    <ModalFrame
      title="Offline Language Packs"
      subtitle="Simulated local phrase bundles stored in browser preferences for quick reference."
      onClose={onClose}
    >
      <div className="space-y-3">
        {OFFLINE_PACKS.map((pack) => {
          const isInstalled = installedCodes.includes(pack.code);
          return (
            <div
              key={pack.code}
              className="p-4 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xl" aria-hidden="true">{pack.flag}</span>
                  <span className="font-display font-semibold text-ink-light dark:text-ink-dark">
                    {pack.name}
                  </span>
                  <span className="text-xs text-muted-light dark:text-muted-dark font-mono tabular-nums">
                    {pack.version} · {pack.sizeLabel} · {pack.phraseCount} phrases
                  </span>
                </div>
                {pack.samplePhrases[0] && (
                  <p className="text-xs text-muted-light dark:text-muted-dark">
                    Sample: “{pack.samplePhrases[0].source}” →{' '}
                    <span className="text-ink-light dark:text-ink-dark font-medium">
                      {pack.samplePhrases[0].target}
                    </span>
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => onTogglePack(pack.code)}
                className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isInstalled
                    ? 'border border-border-light dark:border-border-dark text-ink-light dark:text-ink-dark hover:bg-red-50 hover:text-red-700 hover:border-red-200 dark:hover:bg-red-950/40 dark:hover:text-red-300'
                    : 'bg-bhasha-primary text-white hover:bg-bhasha-dark'
                }`}
              >
                {isInstalled ? (
                  <>
                    <Trash2 className="w-4 h-4" />
                    <span>Remove</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Install</span>
                  </>
                )}
              </button>
            </div>
          );
        })}

        {/* Regional Dialect Packs */}
        <div className="pt-4 mt-4 border-t border-border-light dark:border-border-dark space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-light dark:text-muted-dark">
            Regional Bangla Dialect Packs ({REGIONAL_DIALECT_PACKS.length})
          </h3>
          {REGIONAL_DIALECT_PACKS.map((rp) => (
            <div
              key={rp.id}
              className="p-4 rounded-xl border border-border-light dark:border-border-dark bg-bhasha-soft/40 dark:bg-canvas-dark/50 space-y-2"
            >
              <div className="flex items-center gap-2">
                <span className="text-lg" aria-hidden="true">{rp.flagBadge}</span>
                <span className="font-display font-semibold text-sm text-ink-light dark:text-ink-dark">
                  {rp.regionTitle}
                </span>
                <span className="text-xs text-muted-light dark:text-muted-dark font-mono">
                  {rp.version} · {rp.sizeLabel} · {rp.phrases.length} samples
                </span>
              </div>
              {rp.phrases.length > 0 && (
                <div className="space-y-1 text-xs">
                  {rp.phrases.map((p, idx) => (
                    <p key={idx} className="text-muted-light dark:text-muted-dark">
                      <span className="font-semibold text-ink-light dark:text-ink-dark">{p.phrase}</span>{' '}
                      → {p.english} <span className="opacity-75">({p.standardBangla})</span>
                    </p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </ModalFrame>
  );
}

/* ---------------- Urgent SOS Phrases Modal ---------------- */
export function UrgentSosModal({ onClose }: { onClose: () => void }) {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopy = async (idx: number, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    }
  };

  return (
    <ModalFrame
      title="Urgent SOS Phrases"
      subtitle="Essential Bangla emergency and transit phrases available immediately without network."
      onClose={onClose}
    >
      <div className="space-y-3">
        {URGENT_SOS_PHRASES.map((item, idx) => (
          <div
            key={item.bangla}
            className="p-4 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-medium text-amber-700 dark:text-amber-300 uppercase tracking-wider">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{item.category}</span>
              </div>
              <p className="text-lg font-bold text-ink-light dark:text-ink-dark">
                {item.bangla}
              </p>
              <p className="text-sm text-ink-light/90 dark:text-ink-dark/90">
                {item.english}
              </p>
              <p className="text-xs font-mono text-muted-light dark:text-muted-dark">
                {item.pronunciation}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => speakText(item.bangla, 'bn-BD', 0.9)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-light dark:border-border-dark text-sm font-medium text-ink-light dark:text-ink-dark hover:bg-surface-light dark:hover:bg-surface-dark cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>Speak</span>
              </button>
              <button
                type="button"
                onClick={() => handleCopy(idx, `${item.bangla} (${item.english})`)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-bhasha-soft dark:bg-bhasha-primary/20 text-bhasha-primary dark:text-bhasha-light text-sm font-medium cursor-pointer"
              >
                {copiedIdx === idx ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedIdx === idx ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </ModalFrame>
  );
}

/* ---------------- Starter Kits Modal ---------------- */
interface StarterKitsModalProps {
  onLoadKit: (text: string, sourceLang: 'bn' | 'en-US', targetLang: 'bn' | 'en-US') => void;
  onNavigate: (tab: AppTab) => void;
  onClose: () => void;
}

export function StarterKitsModal({
  onLoadKit,
  onNavigate,
  onClose,
}: StarterKitsModalProps) {
  return (
    <ModalFrame
      title="Starter Kits"
      subtitle="Pick a fast track for travel essentials or everyday spoken fluency."
      onClose={onClose}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark/50 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-bhasha-primary dark:text-bhasha-light font-semibold text-sm">
              <Compass className="w-4 h-4" />
              <span>Traveler Kit</span>
            </div>
            <h3 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
              Transit, Market & Safety
            </h3>
            <p className="text-sm text-muted-light dark:text-muted-dark">
              Jump straight into common Dhaka phrases with dialect nuance and pronunciation guides.
            </p>
            <div className="pt-2 space-y-2 text-sm">
              <button
                type="button"
                onClick={() => {
                  onLoadKit('দাম কত ভাই? একটু কমানো যাবে?', 'bn', 'en-US');
                  onClose();
                }}
                className="w-full text-left px-3 py-2 rounded-lg bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark hover:border-bhasha-primary transition-colors cursor-pointer"
              >
                দাম কত ভাই? একটু কমানো যাবে?
              </button>
              <button
                type="button"
                onClick={() => {
                  onLoadKit('I need to get to the airport.', 'en-US', 'bn');
                  onClose();
                }}
                className="w-full text-left px-3 py-2 rounded-lg bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark hover:border-bhasha-primary transition-colors cursor-pointer"
              >
                I need to get to the airport.
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              onNavigate('guide');
              onClose();
            }}
            className="w-full py-2.5 rounded-lg bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark cursor-pointer transition-colors"
          >
            Open Spoken Grammar Guide
          </button>
        </div>

        <div className="p-5 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark/50 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-bhasha-primary dark:text-bhasha-light font-semibold text-sm">
              <Users className="w-4 h-4" />
              <span>Fluency Learner Kit</span>
            </div>
            <h3 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
              Daily Speaking & Retention
            </h3>
            <p className="text-sm text-muted-light dark:text-muted-dark">
              Combine SM-2 Oxford flashcards, listening labs, and tone-checked roleplay conversations.
            </p>
            <div className="pt-2 space-y-2 text-sm">
              <button
                type="button"
                onClick={() => {
                  onNavigate('practice');
                  onClose();
                }}
                className="w-full text-left px-3 py-2 rounded-lg bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark hover:border-bhasha-primary transition-colors cursor-pointer"
              >
                Start a 3-minute Roleplay Scenario
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('vocab');
                  onClose();
                }}
                className="w-full text-left px-3 py-2 rounded-lg bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark hover:border-bhasha-primary transition-colors cursor-pointer"
              >
                Review Oxford 3000 & 5000 Flashcards
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              onNavigate('tutor');
              onClose();
            }}
            className="w-full py-2.5 rounded-lg bg-bhasha-soft dark:bg-bhasha-primary/20 text-bhasha-primary dark:text-bhasha-light text-sm font-semibold hover:bg-bhasha-primary hover:text-white cursor-pointer transition-colors"
          >
            Chat with AI Tutor
          </button>
        </div>
      </div>
    </ModalFrame>
  );
}

/* ---------------- Learner User Personas Modal ---------------- */
interface UserPersonasModalProps {
  onSelectTab: (tab: AppTab) => void;
  onClose: () => void;
}

export function UserPersonasModal({ onSelectTab, onClose }: UserPersonasModalProps) {
  return (
    <ModalFrame
      title="Who Bhasha AI Is Built For"
      subtitle="Core learner journeys across workplace English, exam prep, diaspora family, and travel."
      onClose={onClose}
      maxWidthClass="max-w-3xl"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {LEARNER_USER_PERSONAS.map((persona) => (
          <div
            key={persona.id}
            className="rounded-xl border border-border-light dark:border-border-dark overflow-hidden bg-canvas-light/50 dark:bg-canvas-dark/50 flex flex-col"
          >
            <div className="h-44 overflow-hidden bg-bhasha-soft dark:bg-surface-dark">
              <img
                src={persona.image}
                alt={`${persona.name} — ${persona.role}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <h3 className="font-display font-bold text-base text-ink-light dark:text-ink-dark">
                  {persona.name}
                </h3>
                <p className="text-xs font-medium text-bhasha-primary dark:text-bhasha-light">
                  {persona.role}
                </p>
                <p className="text-sm text-muted-light dark:text-muted-dark">
                  {persona.goal}
                </p>
                <blockquote className="text-xs italic text-ink-light/80 dark:text-ink-dark/80 pt-1">
                  “{persona.quote}”
                </blockquote>
              </div>
              <button
                type="button"
                onClick={() => {
                  onSelectTab(persona.recommendedTab);
                  onClose();
                }}
                className="w-full py-2 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-sm font-semibold text-ink-light dark:text-ink-dark hover:border-bhasha-primary hover:text-bhasha-primary dark:hover:text-bhasha-light cursor-pointer transition-colors"
              >
                Open {persona.recommendedTab.charAt(0).toUpperCase() + persona.recommendedTab.slice(1)}
              </button>
            </div>
          </div>
        ))}
      </div>
    </ModalFrame>
  );
}

/* ---------------- History Modal ---------------- */
interface HistoryModalProps {
  history: TranslationHistoryItem[];
  onRestore: (item: TranslationHistoryItem) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
  onClose: () => void;
}

export function HistoryModal({
  history,
  onRestore,
  onDelete,
  onClearAll,
  onClose,
}: HistoryModalProps) {
  return (
    <ModalFrame
      title="Translation History"
      subtitle={`${history.length} saved translation${history.length === 1 ? '' : 's'} in this browser`}
      onClose={onClose}
    >
      {history.length === 0 ? (
        <div className="py-12 text-center text-muted-light dark:text-muted-dark space-y-2">
          <Clock className="w-8 h-8 mx-auto opacity-50" />
          <p className="text-sm">Your recent translations will appear here automatically.</p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClearAll}
              className="text-xs font-medium text-red-600 dark:text-red-400 hover:underline cursor-pointer"
            >
              Clear all history
            </button>
          </div>
          {history.map((item) => {
            const srcName = LANGUAGES.find((l) => l.code === item.sourceLanguage)?.displayName ?? item.sourceLanguage;
            const tgtName = LANGUAGES.find((l) => l.code === item.targetLanguage)?.displayName ?? item.targetLanguage;
            return (
              <div
                key={item.id}
                className="p-4 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark/50 space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-muted-light dark:text-muted-dark">
                  <span>
                    {srcName} → {tgtName} · {item.tone} · {item.engineVersion}
                  </span>
                  <span className="tabular-nums">{formatRelativeTime(item.timestamp)}</span>
                </div>
                <p className="text-sm text-muted-light dark:text-muted-dark line-clamp-2">
                  {item.sourceText}
                </p>
                <p className="text-base font-semibold text-ink-light dark:text-ink-dark line-clamp-2">
                  {item.translatedText}
                </p>
                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onRestore(item);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bhasha-soft dark:bg-bhasha-primary/20 text-bhasha-primary dark:text-bhasha-light text-xs font-semibold cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Restore</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    aria-label="Delete history item"
                    className="p-1.5 rounded-lg text-muted-light dark:text-muted-dark hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </ModalFrame>
  );
}

/* ---------------- Help, Display Comfort & Feedback Modal ---------------- */
interface HelpFeedbackModalProps {
  theme: 'light' | 'dark';
  density: 'relaxed' | 'compact';
  feedbackEntries: FeedbackEntry[];
  onToggleTheme: () => void;
  onToggleDensity: () => void;
  onAddFeedback: (category: FeedbackEntry['category'], message: string) => void;
  onClose: () => void;
}

export function HelpFeedbackModal({
  theme,
  density,
  feedbackEntries,
  onToggleTheme,
  onToggleDensity,
  onAddFeedback,
  onClose,
}: HelpFeedbackModalProps) {
  const [category, setCategory] = useState<FeedbackEntry['category']>('accuracy');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    onAddFeedback(category, message.trim());
    setMessage('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <ModalFrame
      title="Help, Preferences & Feedback"
      subtitle="Adjust reading comfort or save translation accuracy notes locally."
      onClose={onClose}
    >
      <div className="space-y-6">
        {/* Display Preferences */}
        <section className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-light dark:text-muted-dark">
            Display Comfort
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex items-center justify-between p-3.5 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark/50 hover:border-bhasha-primary transition-colors cursor-pointer"
            >
              <span className="text-sm font-medium">Theme</span>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-bhasha-primary dark:text-bhasha-light">
                {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
              </span>
            </button>
            <button
              type="button"
              onClick={onToggleDensity}
              className="flex items-center justify-between p-3.5 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark/50 hover:border-bhasha-primary transition-colors cursor-pointer"
            >
              <span className="text-sm font-medium">Layout Spacing</span>
              <span className="text-sm font-semibold text-bhasha-primary dark:text-bhasha-light capitalize">
                {density}
              </span>
            </button>
          </div>
        </section>

        {/* Quick FAQ */}
        <section className="space-y-2.5">
          <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-light dark:text-muted-dark">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Quick Notes</span>
          </h3>
          <div className="text-sm text-muted-light dark:text-muted-dark space-y-2 rounded-xl border border-border-light dark:border-border-dark p-4 bg-canvas-light/50 dark:bg-canvas-dark/50">
            <p>
              <strong className="text-ink-light dark:text-ink-dark">Live AI Translation & Tutor:</strong>{' '}
              Powered by Gemini via server-side API routes. When the server key is not configured, Bhasha AI clearly notes offline mode and only returns verified matches from the local phrase pack.
            </p>
            <p>
              <strong className="text-ink-light dark:text-ink-dark">Audio Pronunciation:</strong>{' '}
              Uses your browser’s built-in Speech Synthesis engine with adjustable speed for Bangla and global languages.
            </p>
            <p>
              <strong className="text-ink-light dark:text-ink-dark">Progress Persistence:</strong>{' '}
              Vocabulary saves, SM-2 flashcard intervals, roleplay progress, custom personas, and history are stored locally in this browser.
            </p>
          </div>
        </section>

        {/* Feedback Form */}
        <section className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-light dark:text-muted-dark">
            Send Feedback
          </h3>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {(['accuracy', 'slang', 'voice', 'feature', 'general'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer transition-colors ${
                    category === cat
                      ? 'bg-bhasha-primary text-white'
                      : 'border border-border-light dark:border-border-dark text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              placeholder="Flag a tricky Dhaka slang phrase, dialect nuance, or feature suggestion..."
              className="w-full rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-canvas-dark px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-bhasha-primary/40"
            />
            <div className="flex items-center justify-between gap-3">
              {submitted ? (
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  Saved to your local feedback log.
                </span>
              ) : (
                <span className="text-xs text-muted-light dark:text-muted-dark">
                  {feedbackEntries.length} saved note{feedbackEntries.length === 1 ? '' : 's'}
                </span>
              )}
              <button
                type="submit"
                disabled={!message.trim()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Save Note</span>
              </button>
            </div>
          </form>
        </section>
      </div>
    </ModalFrame>
  );
}
