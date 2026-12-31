import React, { useEffect, useState, useRef } from 'react';
import {
  ArrowLeftRight,
  Mic,
  MicOff,
  Volume2,
  Copy,
  Check,
  BookmarkPlus,
  BookmarkCheck,
  Sparkles,
  History,
  WifiOff,
  AlertTriangle,
  Compass,
  Users,
  Settings2,
  ChevronDown,
  ChevronUp,
  ClipboardPaste,
  Trash2,
  Bot,
  MessageSquareText,
  Loader2,
  Flame,
  Info,
  FileText,
  Maximize2,
  ShieldCheck,
  BookOpen,
  RotateCw,
  Target,
} from 'lucide-react';
import {
  AppTab,
  LANGUAGES,
  TARGET_LANGUAGES,
  TONE_OPTIONS,
  TargetLanguageCode,
  ToneId,
  TranslationHistoryItem,
  TranslationResult,
  TranslatorPrefill,
  FeedbackEntry,
} from '../types';
import {
  SAMPLE_PHRASE_CATEGORIES,
  detectLanguageCode,
  translateLocally,
} from '../data/translationEngine';
import {
  copyToClipboard,
  getSpeechLocale,
  speakText,
  startDictation,
  supportsDictation,
} from '../utils/storage';
import {
  HelpFeedbackModal,
  HistoryModal,
  OfflinePacksModal,
  StarterKitsModal,
  UrgentSosModal,
  UserPersonasModal,
} from '../components/TranslatorModals';
import {
  DocumentStudioModal,
  DualMicConversationModal,
  PocketQuickCardModal,
  PrivacyCenterModal,
} from '../components/PracticeToolsModals';
import { OnboardingModal } from '../components/OnboardingModal';
import {
  LearnerOnboardingState,
  VISION_JOURNEY_STEPS,
} from '../data/productBlueprint';

const CONTEXT_PRESETS = [
  { id: 'auto', label: 'Auto context' },
  { id: 'everyday', label: 'Everyday chat' },
  { id: 'workplace', label: 'Workplace / Slack' },
  { id: 'travel', label: 'Transit & Travel' },
  { id: 'family', label: 'Family & Elders' },
  { id: 'interview', label: 'Job Interview' },
];

interface TranslatorScreenProps {
  history: TranslationHistoryItem[];
  savedWords: string[];
  streakCount: number;
  installedPacks: string[];
  theme: 'light' | 'dark';
  density: 'relaxed' | 'compact';
  feedbackEntries: FeedbackEntry[];
  prefill: TranslatorPrefill | null;
  onClearPrefill: () => void;
  onAddHistory: (item: TranslationHistoryItem) => void;
  onDeleteHistory: (id: string) => void;
  onClearHistory: () => void;
  onSaveWord: (englishWord: string, banglaMeaning: string, exampleSentence?: string) => void;
  onTogglePack: (code: string) => void;
  onToggleTheme: () => void;
  onToggleDensity: () => void;
  onAddFeedback: (category: FeedbackEntry['category'], message: string) => void;
  onSendToTutor: (sourceText: string, translatedText: string, targetLabel: string, tone: ToneId) => void;
  onSendToPractice: (phrase: string, sourcePhrase: string) => void;
  onOpenReviewFlashcards: () => void;
  onboarding: LearnerOnboardingState | null;
  onSaveOnboarding: (state: LearnerOnboardingState) => void;
  onNavigate: (tab: AppTab) => void;
  onRecordActivity: () => void;
}

type ActiveModal =
  | null
  | 'history'
  | 'offline'
  | 'sos'
  | 'kits'
  | 'personas'
  | 'help'
  | 'dualmic'
  | 'docstudio'
  | 'pocket'
  | 'privacy'
  | 'onboarding';

export function TranslatorScreen({
  history,
  savedWords,
  streakCount,
  installedPacks,
  theme,
  density,
  feedbackEntries,
  prefill,
  onClearPrefill,
  onAddHistory,
  onDeleteHistory,
  onClearHistory,
  onSaveWord,
  onTogglePack,
  onToggleTheme,
  onToggleDensity,
  onAddFeedback,
  onSendToTutor,
  onSendToPractice,
  onOpenReviewFlashcards,
  onboarding,
  onSaveOnboarding,
  onNavigate,
  onRecordActivity,
}: TranslatorScreenProps) {
  const [sourceLang, setSourceLang] = useState<TargetLanguageCode>('auto');
  const [targetLang, setTargetLang] = useState<TargetLanguageCode>('en-US');
  const [tone, setTone] = useState<ToneId>('neutral');
  const [contextPreset, setContextPreset] = useState<string>('auto');
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [notice, setNotice] = useState<{ kind: 'info' | 'warning' | 'error'; text: string } | null>(null);
  const [showSamples, setShowSamples] = useState(false);
  const [showFocusHub, setShowFocusHub] = useState(false);
  const [highlightUnderstand, setHighlightUnderstand] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const stopDictationRef = useRef<(() => void) | null>(null);
  const understandRef = useRef<HTMLElement | null>(null);

  const canDictate = supportsDictation();

  const runTranslation = async (
    rawText: string,
    srcCode: TargetLanguageCode = sourceLang,
    tgtCode: TargetLanguageCode = targetLang,
    selectedTone: ToneId = tone,
    preset: string = contextPreset
  ) => {
    const clean = rawText.trim();
    if (!clean) {
      setNotice({ kind: 'info', text: 'Enter or paste a phrase to translate.' });
      return;
    }

    setIsLoading(true);
    setNotice(null);

    const srcObj = LANGUAGES.find((l) => l.code === srcCode);
    const tgtObj = LANGUAGES.find((l) => l.code === tgtCode);

    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: clean,
          sourceLanguage: srcObj?.enumName ?? 'AUTO_DETECT',
          targetLanguage: tgtObj?.enumName ?? 'ENGLISH_US',
          tone: selectedTone,
          contextPreset: preset,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && typeof data.translation === 'string' && data.translation.trim()) {
        const resolvedSource =
          srcCode === 'auto' ? detectLanguageCode(clean) : srcCode;
        const nextResult: TranslationResult = {
          originalText: clean,
          translation: data.translation.trim(),
          literal: typeof data.literal === 'string' ? data.literal : '',
          sourceLanguage: resolvedSource,
          targetLanguage: tgtCode,
          tone: selectedTone,
          pronunciation: data.pronunciation,
          notes: Array.isArray(data.notes) ? data.notes : [],
          isGeminiPowered: true,
          detectedDialect: data.detectedDialect,
          detectedSourceLanguage: data.detectedLanguage ?? undefined,
          engineVersion: data.engineVersion ?? 'Gemini Helium',
        };
        setResult(nextResult);
        onAddHistory({
          id: `tr_${Date.now()}`,
          timestamp: Date.now(),
          sourceText: clean,
          translatedText: nextResult.translation,
          sourceLanguage: nextResult.sourceLanguage,
          targetLanguage: nextResult.targetLanguage,
          tone: selectedTone,
          literal: nextResult.literal,
          pronunciation: nextResult.pronunciation,
          detectedDialect: nextResult.detectedDialect,
          detectedSourceLanguage: nextResult.detectedSourceLanguage,
          notes: nextResult.notes,
          isGeminiPowered: true,
          engineVersion: nextResult.engineVersion,
        });
        onRecordActivity();
        setIsLoading(false);
        return;
      }

      // Honest fallback to verified local phrase pack if available
      const localMatch = translateLocally(clean, srcCode, tgtCode, selectedTone);
      const serverErrMsg =
        data?.error?.code === 'GEMINI_NOT_CONFIGURED'
          ? 'Live AI translation is unavailable because GEMINI_API_KEY is not configured on the server.'
          : data?.error?.message || 'Live translation service returned an error.';

      if (localMatch) {
        setResult(localMatch);
        onAddHistory({
          id: `tr_${Date.now()}`,
          timestamp: Date.now(),
          sourceText: clean,
          translatedText: localMatch.translation,
          sourceLanguage: localMatch.sourceLanguage,
          targetLanguage: localMatch.targetLanguage,
          tone: selectedTone,
          literal: localMatch.literal,
          pronunciation: localMatch.pronunciation,
          detectedDialect: localMatch.detectedDialect,
          detectedSourceLanguage: localMatch.detectedSourceLanguage,
          notes: localMatch.notes,
          isGeminiPowered: false,
          engineVersion: localMatch.engineVersion,
        });
        setNotice({
          kind: 'warning',
          text: `${serverErrMsg} Showing verified match from Offline Pack v2.4.`,
        });
        onRecordActivity();
      } else {
        setResult(null);
        setNotice({
          kind: 'error',
          text: `${serverErrMsg} No exact match found in Offline Pack v2.4 — try a sample phrase or configure GEMINI_API_KEY in Settings.`,
        });
      }
    } catch {
      const localMatch = translateLocally(clean, srcCode, tgtCode, selectedTone);
      if (localMatch) {
        setResult(localMatch);
        setNotice({
          kind: 'warning',
          text: 'Network unreachable. Showing verified match from Offline Pack v2.4.',
        });
      } else {
        setNotice({
          kind: 'error',
          text: 'Could not reach the translation server, and no offline phrase match was found.',
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!prefill) return;
    setSourceLang(prefill.sourceLanguage);
    setTargetLang(prefill.targetLanguage);
    setInputText(prefill.text);
    onClearPrefill();
    void runTranslation(prefill.text, prefill.sourceLanguage, prefill.targetLanguage, tone, contextPreset);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefill?.id]);

  const handleSwap = () => {
    const nextSource: TargetLanguageCode = targetLang;
    const nextTarget: TargetLanguageCode = sourceLang === 'auto' ? 'bn' : sourceLang;
    setSourceLang(nextSource);
    setTargetLang(nextTarget);
    if (result) {
      setInputText(result.translation);
      void runTranslation(result.translation, nextSource, nextTarget, tone, contextPreset);
    }
  };

  const handleToneChange = (nextTone: ToneId) => {
    setTone(nextTone);
    if (inputText.trim() && result) {
      void runTranslation(inputText, sourceLang, targetLang, nextTone, contextPreset);
    }
  };

  const handleCopy = async (key: string, value: string) => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    }
  };

  const handlePaste = async () => {
    try {
      const txt = await navigator.clipboard.readText();
      if (txt) setInputText(txt);
    } catch {
      setNotice({ kind: 'info', text: 'Clipboard access blocked by browser — paste directly into the box.' });
    }
  };

  const handleToggleDictation = () => {
    if (isListening) {
      stopDictationRef.current?.();
      setIsListening(false);
      return;
    }
    const locale = sourceLang === 'auto' ? 'bn-BD' : getSpeechLocale(sourceLang);
    const stop = startDictation(
      locale,
      (transcript) => {
        setInputText((prev) => (prev ? `${prev} ${transcript}` : transcript));
      },
      () => setIsListening(false)
    );
    if (stop) {
      stopDictationRef.current = stop;
      setIsListening(true);
    }
  };

  const isSaved = result
    ? savedWords.some(
        (w) =>
          w.toLowerCase() === result.translation.toLowerCase() ||
          w.toLowerCase() === result.originalText.toLowerCase()
      )
    : false;

  const handleSaveResult = () => {
    if (!result) return;
    if (result.targetLanguage === 'en-US' || result.targetLanguage === 'en-GB') {
      onSaveWord(result.translation, result.originalText, result.literal || undefined);
    } else {
      onSaveWord(result.originalText, result.translation, result.literal || undefined);
    }
    setNotice({ kind: 'info', text: 'Saved to your Vocabulary deck for SM-2 review.' });
  };

  const targetLangLabel =
    LANGUAGES.find((l) => l.code === targetLang)?.displayName ?? 'English (US)';

  const padClass = density === 'compact' ? 'p-4' : 'p-5 sm:p-6';

  return (
    <div className="space-y-6">
      {/* Compact Hero Header Band */}
      <section className="rounded-2xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-8 p-5 sm:p-7 space-y-3">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-muted-light dark:text-muted-dark">
              <span className="text-bhasha-primary dark:text-bhasha-light font-semibold">
                Your Personal AI Communication Coach
              </span>
              <span aria-hidden="true">·</span>
              <span>Bangla, Banglish & 16 Languages</span>
              {streakCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-semibold tabular-nums">
                    <Flame className="w-3.5 h-3.5" />
                    {streakCount}-day streak
                  </span>
                </>
              )}
            </div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-ink-light dark:text-ink-dark">
              Understand languages. Express yourself naturally.
            </h1>
            <p className="text-sm sm:text-base text-muted-light dark:text-muted-dark max-w-2xl">
              Understand languages. Express yourself naturally. Communicate confidently — with Bangla-first explanations, tone control, offline packs, and direct handoffs to practice.
            </p>
            {/* Vision Journey Strip */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold text-bhasha-primary dark:text-bhasha-light pt-0.5">
              {VISION_JOURNEY_STEPS.map((step, i) => (
                <React.Fragment key={step}>
                  <span>{step}</span>
                  {i < VISION_JOURNEY_STEPS.length - 1 && (
                    <span className="text-muted-light dark:text-muted-dark" aria-hidden="true">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
            {/* Compact Primary Controls + Collapsible Home Focus Summary */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveModal('onboarding')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-bhasha-primary/40 bg-bhasha-soft/60 dark:bg-bhasha-primary/15 text-xs font-semibold text-bhasha-primary dark:text-bhasha-light hover:bg-bhasha-primary hover:text-white cursor-pointer transition-colors"
              >
                <Target className="w-3.5 h-3.5" />
                <span>{onboarding?.completed ? `${onboarding.targetLanguage} · ${onboarding.dailyMinutes}m/day` : 'Onboarding & Check'}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('privacy')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark text-xs font-semibold text-ink-light dark:text-ink-dark hover:border-bhasha-primary cursor-pointer transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Privacy Center</span>
              </button>
              <button
                type="button"
                onClick={() => setShowFocusHub((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark text-xs font-semibold text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark hover:border-bhasha-primary cursor-pointer transition-colors"
              >
                <span>{showFocusHub ? 'Hide Focus Summary' : 'Home Focus Summary'}</span>
                {showFocusHub ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>
            {showFocusHub && (
              <div className="pt-2 flex flex-wrap items-center gap-2 border-t border-border-light/70 dark:border-border-dark/70 mt-2">
                <button
                  type="button"
                  onClick={() => setActiveModal('history')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark text-xs font-semibold text-ink-light dark:text-ink-dark hover:border-bhasha-primary cursor-pointer transition-colors"
                >
                  <History className="w-3.5 h-3.5" />
                  <span>History</span>
                  <span className="text-muted-light dark:text-muted-dark tabular-nums">({history.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal('offline')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark text-xs font-semibold text-ink-light dark:text-ink-dark hover:border-bhasha-primary cursor-pointer transition-colors"
                >
                  <WifiOff className="w-3.5 h-3.5" />
                  <span>Offline Packs</span>
                  <span className="text-muted-light dark:text-muted-dark tabular-nums">({installedPacks.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal('sos')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-300/80 dark:border-amber-700/70 bg-amber-50/70 dark:bg-amber-950/30 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/40 cursor-pointer transition-colors"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>SOS Phrases</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal('kits')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark text-xs font-semibold text-ink-light dark:text-ink-dark hover:border-bhasha-primary cursor-pointer transition-colors"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Starter Kits</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal('personas')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark text-xs font-semibold text-ink-light dark:text-ink-dark hover:border-bhasha-primary cursor-pointer transition-colors"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Learners</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal('dualmic')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-bhasha-primary/40 bg-bhasha-soft/60 dark:bg-bhasha-primary/15 text-xs font-semibold text-bhasha-primary dark:text-bhasha-light hover:bg-bhasha-primary hover:text-white cursor-pointer transition-colors"
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>Dual-Mic</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal('docstudio')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark text-xs font-semibold text-ink-light dark:text-ink-dark hover:border-bhasha-primary cursor-pointer transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Document Studio</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal('help')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark text-xs font-semibold text-ink-light dark:text-ink-dark hover:border-bhasha-primary cursor-pointer transition-colors"
                >
                  <Settings2 className="w-3.5 h-3.5" />
                  <span>Display & Help</span>
                </button>
              </div>
            )}
          </div>
          <div className="hidden lg:block lg:col-span-4 h-full min-h-[190px] relative overflow-hidden">
            <img
              src="/assets/images/hero_bhasha_vision.jpg"
              alt="Bhasha AI communication vision"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-surface-light/80 dark:to-surface-dark/90" />
          </div>
        </div>
      </section>

      {/* Language Selector & Tone Control Bar */}
      <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          <select
            aria-label="Source language"
            value={sourceLang}
            onChange={(e) => setSourceLang(e.target.value as TargetLanguageCode)}
            className="flex-1 sm:flex-none sm:min-w-[180px] h-11 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-bhasha-primary/40"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.flag} {lang.displayName}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleSwap}
            aria-label="Swap languages"
            className="h-11 w-11 shrink-0 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark flex items-center justify-center text-bhasha-primary dark:text-bhasha-light hover:bg-bhasha-soft dark:hover:bg-bhasha-primary/20 transition-colors cursor-pointer"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>

          <select
            aria-label="Target language"
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value as TargetLanguageCode)}
            className="flex-1 sm:flex-none sm:min-w-[180px] h-11 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-bhasha-primary/40"
          >
            {TARGET_LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.flag} {lang.displayName}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Tone Segmented Control */}
          <div className="inline-flex p-1 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark">
            {TONE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleToneChange(opt.id)}
                title={opt.hint}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  tone === opt.id
                    ? 'bg-bhasha-primary text-white'
                    : 'text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <select
            aria-label="Context preset"
            value={contextPreset}
            onChange={(e) => setContextPreset(e.target.value)}
            className="h-10 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-3 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-bhasha-primary/40"
          >
            {CONTEXT_PRESETS.map((ctx) => (
              <option key={ctx.id} value={ctx.id}>
                {ctx.label}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Main Two-Column Translation Workbench */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        {/* Source Panel */}
        <div className={`rounded-2xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark flex flex-col justify-between gap-4 ${padClass}`}>
          <div className="space-y-3 flex-1 flex flex-col">
            <div className="flex items-center justify-between text-xs font-medium text-muted-light dark:text-muted-dark">
              <span>Source Text</span>
              <span className="tabular-nums">{inputText.length} / 5000</span>
            </div>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value.slice(0, 5000))}
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                  e.preventDefault();
                  void runTranslation(inputText);
                }
              }}
              rows={6}
              placeholder="Type Bangla, Banglish, slang, or any global language..."
              className="w-full flex-1 resize-none bg-transparent text-base sm:text-lg leading-relaxed text-ink-light dark:text-ink-dark placeholder:text-muted-light/60 dark:placeholder:text-muted-dark/60 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border-light dark:border-border-dark">
            <div className="flex items-center gap-1">
              {canDictate && (
                <button
                  type="button"
                  onClick={handleToggleDictation}
                  aria-label={isListening ? 'Stop dictation' : 'Voice input'}
                  className={`p-2 rounded-lg transition-colors cursor-pointer ${
                    isListening
                      ? 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300'
                      : 'text-muted-light dark:text-muted-dark hover:bg-canvas-light dark:hover:bg-canvas-dark'
                  }`}
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>
              )}
              <button
                type="button"
                onClick={handlePaste}
                aria-label="Paste from clipboard"
                className="p-2 rounded-lg text-muted-light dark:text-muted-dark hover:bg-canvas-light dark:hover:bg-canvas-dark transition-colors cursor-pointer"
              >
                <ClipboardPaste className="w-4 h-4" />
              </button>
              {inputText && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      speakText(
                        inputText,
                        sourceLang === 'auto'
                          ? getSpeechLocale(detectLanguageCode(inputText))
                          : getSpeechLocale(sourceLang)
                      )
                    }
                    aria-label="Listen to source text"
                    className="p-2 rounded-lg text-muted-light dark:text-muted-dark hover:bg-canvas-light dark:hover:bg-canvas-dark transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setInputText('');
                      setResult(null);
                      setNotice(null);
                    }}
                    aria-label="Clear input"
                    className="p-2 rounded-lg text-muted-light dark:text-muted-dark hover:text-red-600 dark:hover:text-red-400 hover:bg-canvas-light dark:hover:bg-canvas-dark transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => void runTranslation(inputText)}
              disabled={isLoading || !inputText.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark disabled:opacity-50 cursor-pointer transition-colors"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Translating…</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Translate</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Translation Output Panel */}
        <div className={`rounded-2xl bg-bhasha-soft/55 dark:bg-surface-dark border border-border-light dark:border-border-dark flex flex-col justify-between gap-4 ${padClass}`}>
          <div className="space-y-3 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-muted-light dark:text-muted-dark">
              <span>
                {targetLangLabel} · {tone.charAt(0).toUpperCase() + tone.slice(1)}
              </span>
              {result && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal('pocket')}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-bhasha-primary dark:text-bhasha-light hover:underline cursor-pointer"
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span>Pocket Card</span>
                  </button>
                  <span className="font-mono text-[11px]">
                    {result.isGeminiPowered ? result.engineVersion : `${result.engineVersion} (Local)`}
                  </span>
                </div>
              )}
            </div>

            {notice && (
              <div
                className={`p-3 rounded-xl text-xs flex items-start gap-2 ${
                  notice.kind === 'error'
                    ? 'bg-red-50 text-red-800 border border-red-200 dark:bg-red-950/40 dark:text-red-200 dark:border-red-900'
                    : notice.kind === 'warning'
                    ? 'bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-900'
                    : 'bg-surface-light text-ink-light border border-border-light dark:bg-canvas-dark dark:text-ink-dark dark:border-border-dark'
                }`}
              >
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{notice.text}</span>
              </div>
            )}

            {result ? (
              <div className="space-y-3">
                <p className="text-xl sm:text-2xl font-display font-bold leading-snug text-ink-light dark:text-ink-dark">
                  {result.translation}
                </p>
                {result.pronunciation && (
                  <p className="text-sm font-mono text-bhasha-primary dark:text-bhasha-light">
                    {result.pronunciation}
                  </p>
                )}
                {(result.detectedDialect || result.detectedSourceLanguage) && (
                  <p className="text-xs text-muted-light dark:text-muted-dark">
                    {[result.detectedSourceLanguage, result.detectedDialect]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                )}
              </div>
            ) : (
              <div className="py-10 text-muted-light dark:text-muted-dark space-y-2">
                <p className="text-sm">
                  Your natural translation, literal breakdown, and cultural register notes will appear here.
                </p>
                <p className="text-xs opacity-80">
                  Tip: press Ctrl/⌘ + Enter to translate quickly, or try a sample phrase below.
                </p>
              </div>
            )}
          </div>

          {result && (
            <div className="space-y-2.5 pt-3 border-t border-border-light dark:border-border-dark">
              {/* Five Contextual Next Actions: Save, Listen, Understand, Practice, Review */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleSaveResult}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-canvas-dark text-xs font-semibold text-ink-light dark:text-ink-dark hover:border-bhasha-primary cursor-pointer"
                >
                  {isSaved ? <BookmarkCheck className="w-3.5 h-3.5 text-bhasha-primary" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => speakText(result.translation, getSpeechLocale(result.targetLanguage))}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-canvas-dark text-xs font-semibold text-ink-light dark:text-ink-dark hover:border-bhasha-primary cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Listen</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (result.literal || result.notes.length > 0) {
                      setHighlightUnderstand(true);
                      understandRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      setTimeout(() => setHighlightUnderstand(false), 1800);
                    } else {
                      onSendToTutor(result.originalText, result.translation, targetLangLabel, result.tone);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-canvas-dark text-xs font-semibold text-bhasha-primary dark:text-bhasha-light hover:border-bhasha-primary cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Understand</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSendToPractice(result.translation, result.originalText)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-canvas-dark text-xs font-semibold text-ink-light dark:text-ink-dark hover:border-bhasha-primary cursor-pointer"
                >
                  <MessageSquareText className="w-3.5 h-3.5" />
                  <span>Practice</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenReviewFlashcards}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-canvas-dark text-xs font-semibold text-ink-light dark:text-ink-dark hover:border-bhasha-primary cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Review</span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 text-[11px] text-muted-light dark:text-muted-dark">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleCopy('result', result.translation)}
                    className="inline-flex items-center gap-1 hover:text-ink-light dark:hover:text-ink-dark cursor-pointer"
                  >
                    {copiedKey === 'result' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedKey === 'result' ? 'Copied' : 'Copy'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSendToTutor(result.originalText, result.translation, targetLangLabel, result.tone)
                    }
                    className="inline-flex items-center gap-1 text-bhasha-primary dark:text-bhasha-light hover:underline cursor-pointer"
                  >
                    <Bot className="w-3 h-3" />
                    <span>Ask Tutor</span>
                  </button>
                </div>
                <span>AI is a learning aid and can make mistakes.</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Literal Meaning & Cultural Nuance Breakdown */}
      {result && (result.literal || result.notes.length > 0) && (
        <section
          ref={understandRef}
          className={`rounded-2xl bg-surface-light dark:bg-surface-dark border p-5 grid grid-cols-1 md:grid-cols-2 gap-5 transition-colors ${
            highlightUnderstand
              ? 'border-bhasha-primary ring-2 ring-bhasha-primary/25'
              : 'border-border-light dark:border-border-dark'
          }`}
        >
          {result.literal && (
            <div className="space-y-1.5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-light dark:text-muted-dark">
                Literal Meaning
              </h2>
              <p className="text-sm text-ink-light dark:text-ink-dark leading-relaxed">
                {result.literal}
              </p>
            </div>
          )}
          {result.notes.length > 0 && (
            <div className="space-y-1.5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-light dark:text-muted-dark">
                Cultural & Register Notes
              </h2>
              <ul className="space-y-1.5 text-sm text-ink-light dark:text-ink-dark">
                {result.notes.map((note, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Expandable Sample Phrase Drawer */}
      <section className="rounded-2xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark overflow-hidden">
        <button
          type="button"
          onClick={() => setShowSamples((v) => !v)}
          className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-canvas-light/60 dark:hover:bg-canvas-dark/40 transition-colors cursor-pointer"
        >
          <div>
            <span className="font-display font-semibold text-sm text-ink-light dark:text-ink-dark">
              Try Sample Phrases
            </span>
            <span className="ml-2 text-xs text-muted-light dark:text-muted-dark">
              Multilingual · Dhaka Slang · Banglish
            </span>
          </div>
          {showSamples ? (
            <ChevronUp className="w-4 h-4 text-muted-light dark:text-muted-dark" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-light dark:text-muted-dark" />
          )}
        </button>

        {showSamples && (
          <div className="px-5 pb-5 pt-2 border-t border-border-light dark:border-border-dark grid grid-cols-1 md:grid-cols-3 gap-4">
            {SAMPLE_PHRASE_CATEGORIES.map((category) => (
              <div key={category.title} className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-light dark:text-muted-dark">
                  {category.title}
                </h3>
                <div className="space-y-1.5">
                  {category.entries.map((entry) => (
                    <button
                      key={entry.phrase}
                      type="button"
                      onClick={() => {
                        setSourceLang(entry.lang);
                        const nextTarget = entry.lang === 'en-US' ? 'bn' : 'en-US';
                        setTargetLang(nextTarget);
                        setInputText(entry.phrase);
                        setShowSamples(false);
                        void runTranslation(entry.phrase, entry.lang, nextTarget, tone, contextPreset);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg border border-border-light dark:border-border-dark bg-canvas-light/50 dark:bg-canvas-dark/50 text-xs text-ink-light dark:text-ink-dark hover:border-bhasha-primary transition-colors cursor-pointer"
                    >
                      {entry.phrase}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Modals */}
      {activeModal === 'history' && (
        <HistoryModal
          history={history}
          onRestore={(item) => {
            setSourceLang(item.sourceLanguage);
            setTargetLang(item.targetLanguage);
            setTone(item.tone);
            setInputText(item.sourceText);
            setResult({
              originalText: item.sourceText,
              translation: item.translatedText,
              literal: item.literal,
              sourceLanguage: item.sourceLanguage,
              targetLanguage: item.targetLanguage,
              tone: item.tone,
              pronunciation: item.pronunciation,
              notes: item.notes,
              isGeminiPowered: item.isGeminiPowered,
              detectedDialect: item.detectedDialect,
              detectedSourceLanguage: item.detectedSourceLanguage,
              engineVersion: item.engineVersion,
            });
          }}
          onDelete={onDeleteHistory}
          onClearAll={onClearHistory}
          onClose={() => setActiveModal(null)}
        />
      )}
      {activeModal === 'offline' && (
        <OfflinePacksModal
          installedCodes={installedPacks}
          onTogglePack={onTogglePack}
          onClose={() => setActiveModal(null)}
        />
      )}
      {activeModal === 'sos' && (
        <UrgentSosModal onClose={() => setActiveModal(null)} />
      )}
      {activeModal === 'kits' && (
        <StarterKitsModal
          onLoadKit={(text, src, tgt) => {
            setSourceLang(src);
            setTargetLang(tgt);
            setInputText(text);
            void runTranslation(text, src, tgt, tone, contextPreset);
          }}
          onNavigate={onNavigate}
          onClose={() => setActiveModal(null)}
        />
      )}
      {activeModal === 'personas' && (
        <UserPersonasModal
          onSelectTab={onNavigate}
          onClose={() => setActiveModal(null)}
        />
      )}
      {activeModal === 'help' && (
        <HelpFeedbackModal
          theme={theme}
          density={density}
          feedbackEntries={feedbackEntries}
          onToggleTheme={onToggleTheme}
          onToggleDensity={onToggleDensity}
          onAddFeedback={onAddFeedback}
          onClose={() => setActiveModal(null)}
        />
      )}
      {activeModal === 'dualmic' && (
        <DualMicConversationModal
          defaultTarget={targetLang}
          onClose={() => setActiveModal(null)}
        />
      )}
      {activeModal === 'docstudio' && (
        <DocumentStudioModal onClose={() => setActiveModal(null)} />
      )}
      {activeModal === 'pocket' && result && (
        <PocketQuickCardModal
          primaryText={result.translation}
          secondaryText={result.originalText}
          languageCode={result.targetLanguage}
          onClose={() => setActiveModal(null)}
        />
      )}
      {activeModal === 'privacy' && (
        <PrivacyCenterModal
          onClose={() => setActiveModal(null)}
          onDataReset={() => window.location.reload()}
        />
      )}
      {activeModal === 'onboarding' && (
        <OnboardingModal
          initial={onboarding}
          onSave={onSaveOnboarding}
          onClose={() => setActiveModal(null)}
        />
      )}
      <p className="text-center text-[11px] text-muted-light dark:text-muted-dark">
        AI is a learning aid and can make mistakes. Offline Pack v2.4 stays free and private in your browser.
      </p>
    </div>
  );
}
