import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  Maximize2,
  Copy,
  Check,
  Clock,
  FileText,
  Download,
  Trash2,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  ArrowLeftRight,
} from 'lucide-react';
import { ModalFrame } from './TranslatorModals';
import {
  DIAGNOSTIC_QUESTIONS,
} from '../data/timedDiagnosticFull';
import {
  LANGUAGES,
  TargetLanguageCode,
} from '../types';
import {
  copyToClipboard,
  getSpeechLocale,
  speakText,
  startDictation,
  supportsDictation,
} from '../utils/storage';

/* =====================================================================
   1. Dual-Mic Face-to-Face Conversation Translator
   ===================================================================== */
interface DualMicModalProps {
  defaultTarget: TargetLanguageCode;
  onClose: () => void;
}

interface DualMicTurn {
  id: string;
  speaker: 'A' | 'B';
  sourceLang: TargetLanguageCode;
  targetLang: TargetLanguageCode;
  original: string;
  translated: string;
}

export function DualMicConversationModal({ defaultTarget, onClose }: DualMicModalProps) {
  const [langA, setLangA] = useState<TargetLanguageCode>('bn');
  const [langB, setLangB] = useState<TargetLanguageCode>(defaultTarget === 'bn' ? 'en-US' : defaultTarget);
  const [activeSide, setActiveSide] = useState<'A' | 'B' | null>(null);
  const [inputA, setInputA] = useState('');
  const [inputB, setInputB] = useState('');
  const [turns, setTurns] = useState<DualMicTurn[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const stopRef = useRef<(() => void) | null>(null);

  const canDictate = supportsDictation();

  const translateTurn = async (side: 'A' | 'B', text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setBusy(true);
    setNotice(null);
    const src = side === 'A' ? langA : langB;
    const tgt = side === 'A' ? langB : langA;
    const srcObj = LANGUAGES.find((l) => l.code === src);
    const tgtObj = LANGUAGES.find((l) => l.code === tgt);

    try {
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: clean,
          sourceLanguage: srcObj?.enumName ?? 'BANGLA',
          targetLanguage: tgtObj?.enumName ?? 'ENGLISH_US',
          tone: 'neutral',
          contextPreset: 'everyday',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && typeof data.translation === 'string') {
        setTurns((prev) => [
          {
            id: `dm_${Date.now()}`,
            speaker: side,
            sourceLang: src,
            targetLang: tgt,
            original: clean,
            translated: data.translation,
          },
          ...prev,
        ]);
        speakText(data.translation, getSpeechLocale(tgt), 0.95);
        if (side === 'A') setInputA('');
        else setInputB('');
      } else {
        setNotice(
          data?.error?.code === 'GEMINI_NOT_CONFIGURED'
            ? 'Live dual-mic translation requires GEMINI_API_KEY configured on the server.'
            : data?.error?.message || 'Translation failed.'
        );
      }
    } catch {
      setNotice('Could not reach /api/translate.');
    } finally {
      setBusy(false);
    }
  };

  const toggleMic = (side: 'A' | 'B') => {
    if (activeSide === side) {
      stopRef.current?.();
      setActiveSide(null);
      return;
    }
    const lang = side === 'A' ? langA : langB;
    const stop = startDictation(
      getSpeechLocale(lang),
      (txt) => {
        if (side === 'A') setInputA(txt);
        else setInputB(txt);
        void translateTurn(side, txt);
      },
      () => setActiveSide(null)
    );
    if (stop) {
      stopRef.current = stop;
      setActiveSide(side);
    }
  };

  return (
    <ModalFrame
      title="Dual-Mic Conversation Mode"
      subtitle="Live two-way face-to-face translator with instant speech playback."
      onClose={() => {
        stopRef.current?.();
        onClose();
      }}
      maxWidthClass="max-w-3xl"
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Speaker A */}
          <div className="p-4 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark/50 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-bhasha-primary dark:text-bhasha-light">
                Speaker A
              </span>
              <select
                value={langA}
                onChange={(e) => setLangA(e.target.value as TargetLanguageCode)}
                className="text-xs rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-2 py-1"
              >
                {LANGUAGES.filter((l) => l.code !== 'auto').map((l) => (
                  <option key={l.code} value={l.code}>{l.flag} {l.displayName}</option>
                ))}
              </select>
            </div>
            <input
              type="text"
              value={inputA}
              onChange={(e) => setInputA(e.target.value)}
              placeholder="Speak or type here..."
              className="w-full h-10 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-3 text-sm"
            />
            <div className="flex items-center gap-2">
              {canDictate && (
                <button
                  type="button"
                  onClick={() => toggleMic('A')}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                    activeSide === 'A'
                      ? 'bg-red-600 text-white'
                      : 'bg-bhasha-primary text-white hover:bg-bhasha-dark'
                  }`}
                >
                  {activeSide === 'A' ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                  <span>{activeSide === 'A' ? 'Stop' : 'Speak'}</span>
                </button>
              )}
              <button
                type="button"
                disabled={busy || !inputA.trim()}
                onClick={() => void translateTurn('A', inputA)}
                className="flex-1 py-2 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs font-semibold cursor-pointer disabled:opacity-50"
              >
                Translate
              </button>
            </div>
          </div>

          {/* Speaker B */}
          <div className="p-4 rounded-xl border border-border-light dark:border-border-dark bg-bhasha-soft/50 dark:bg-surface-dark space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-bhasha-primary dark:text-bhasha-light">
                Speaker B
              </span>
              <select
                value={langB}
                onChange={(e) => setLangB(e.target.value as TargetLanguageCode)}
                className="text-xs rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-2 py-1"
              >
                {LANGUAGES.filter((l) => l.code !== 'auto').map((l) => (
                  <option key={l.code} value={l.code}>{l.flag} {l.displayName}</option>
                ))}
              </select>
            </div>
            <input
              type="text"
              value={inputB}
              onChange={(e) => setInputB(e.target.value)}
              placeholder="Speak or type here..."
              className="w-full h-10 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-3 text-sm"
            />
            <div className="flex items-center gap-2">
              {canDictate && (
                <button
                  type="button"
                  onClick={() => toggleMic('B')}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                    activeSide === 'B'
                      ? 'bg-red-600 text-white'
                      : 'bg-bhasha-dark text-white hover:bg-bhasha-primary'
                  }`}
                >
                  {activeSide === 'B' ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                  <span>{activeSide === 'B' ? 'Stop' : 'Speak'}</span>
                </button>
              )}
              <button
                type="button"
                disabled={busy || !inputB.trim()}
                onClick={() => void translateTurn('B', inputB)}
                className="flex-1 py-2 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs font-semibold cursor-pointer disabled:opacity-50"
              >
                Translate
              </button>
            </div>
          </div>
        </div>

        {notice && (
          <p className="text-xs rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 px-3 py-2 text-amber-900 dark:text-amber-200">
            {notice}
          </p>
        )}

        <div className="flex items-center justify-between text-xs text-muted-light dark:text-muted-dark">
          <span>{turns.length} conversation turn{turns.length === 1 ? '' : 's'}</span>
          <button
            type="button"
            onClick={() => {
              setLangA(langB);
              setLangB(langA);
            }}
            className="inline-flex items-center gap-1 font-semibold text-bhasha-primary dark:text-bhasha-light cursor-pointer"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>Swap sides</span>
          </button>
        </div>

        <div className="space-y-2.5 max-h-64 overflow-y-auto">
          {turns.map((turn) => (
            <div
              key={turn.id}
              className="p-3.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-canvas-dark/60 flex items-start justify-between gap-3"
            >
              <div className="space-y-1">
                <p className="text-[11px] font-semibold text-muted-light dark:text-muted-dark">
                  Speaker {turn.speaker}
                </p>
                <p className="text-xs text-muted-light dark:text-muted-dark">{turn.original}</p>
                <p className="text-base font-bold text-ink-light dark:text-ink-dark">{turn.translated}</p>
              </div>
              <button
                type="button"
                onClick={() => speakText(turn.translated, getSpeechLocale(turn.targetLang), 0.95)}
                className="p-2 rounded-lg text-bhasha-primary hover:bg-bhasha-soft dark:hover:bg-bhasha-primary/20 cursor-pointer shrink-0"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </ModalFrame>
  );
}

/* =====================================================================
   2. Pocket Quick Card (High-Contrast Signboard Display)
   ===================================================================== */
interface PocketQuickCardModalProps {
  primaryText: string;
  secondaryText?: string;
  languageCode?: TargetLanguageCode;
  onClose: () => void;
}

export function PocketQuickCardModal({
  primaryText,
  secondaryText,
  languageCode = 'bn',
  onClose,
}: PocketQuickCardModalProps) {
  const [copied, setCopied] = useState(false);

  return (
    <ModalFrame
      title="Pocket Quick Card"
      subtitle="Full-contrast card designed to show clearly to someone in person."
      onClose={onClose}
      maxWidthClass="max-w-xl"
    >
      <div className="rounded-2xl bg-bhasha-primary text-white p-8 sm:p-10 text-center space-y-4">
        <Maximize2 className="w-5 h-5 mx-auto opacity-70" />
        <p className="font-display font-bold text-3xl sm:text-4xl leading-snug">
          {primaryText}
        </p>
        {secondaryText && (
          <p className="text-base text-white/85 pt-2 border-t border-white/20">
            {secondaryText}
          </p>
        )}
        <div className="pt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => speakText(primaryText, getSpeechLocale(languageCode), 0.85)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-bhasha-primary text-sm font-semibold cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>Speak Aloud</span>
          </button>
          <button
            type="button"
            onClick={async () => {
              const ok = await copyToClipboard(primaryText);
              if (ok) {
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/15 text-white text-sm font-semibold cursor-pointer hover:bg-white/25"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>
    </ModalFrame>
  );
}

/* =====================================================================
   3. Timed 4-Skill Placement Diagnostic
   ===================================================================== */
export function TimedDiagnosticModal({ onClose }: { onClose: () => void }) {
  const [secondsLeft, setSecondsLeft] = useState(180);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [writingSample, setWritingSample] = useState('');
  const [speakingChecks, setSpeakingChecks] = useState<boolean[]>([false, false, false]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted || secondsLeft <= 0) return;
    const id = window.setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [submitted, secondsLeft]);

  const listeningQs = DIAGNOSTIC_QUESTIONS.filter((q) => q.skill === 'listening');
  const readingQs = DIAGNOSTIC_QUESTIONS.filter((q) => q.skill === 'reading');

  const computeScore = () => {
    const lCorrect = listeningQs.filter((q) => answers[q.id] === q.correctIndex).length;
    const rCorrect = readingQs.filter((q) => answers[q.id] === q.correctIndex).length;
    const lPct = listeningQs.length ? Math.round((lCorrect / listeningQs.length) * 100) : 0;
    const rPct = readingQs.length ? Math.round((rCorrect / readingQs.length) * 100) : 0;
    const words = writingSample.trim().split(/\s+/).filter(Boolean).length;
    const wPct = Math.min(100, Math.round((words / 25) * 100));
    const sCount = speakingChecks.filter(Boolean).length;
    const sPct = Math.round((sCount / speakingChecks.length) * 100);
    const overall = Math.round((lPct + rPct + wPct + sPct) / 4);
    return { lPct, rPct, wPct, sPct, overall, lCorrect, rCorrect, words, sCount };
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const score = submitted ? computeScore() : null;

  return (
    <ModalFrame
      title="Timed 4-Skill Diagnostic"
      subtitle="3-minute deterministic self-check across Listening, Reading, Writing, and Speaking."
      onClose={onClose}
      maxWidthClass="max-w-3xl"
    >
      <div className="space-y-5">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 text-bhasha-primary dark:text-bhasha-light font-mono tabular-nums">
            <Clock className="w-4 h-4" />
            <span>{mins}:{secs} remaining</span>
          </span>
          {submitted && (
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setSecondsLeft(180);
                setAnswers({});
                setWritingSample('');
                setSpeakingChecks([false, false, false]);
              }}
              className="text-bhasha-primary dark:text-bhasha-light hover:underline cursor-pointer"
            >
              Retake Diagnostic
            </button>
          )}
        </div>

        {score && (
          <div className="rounded-xl border border-bhasha-primary/30 bg-bhasha-soft/60 dark:bg-bhasha-primary/15 p-4 space-y-2">
            <p className="font-display font-bold text-lg text-ink-light dark:text-ink-dark tabular-nums">
              Overall Mock Score: {score.overall}%
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono tabular-nums">
              <div>Listening: {score.lPct}% ({score.lCorrect}/{listeningQs.length})</div>
              <div>Reading: {score.rPct}% ({score.rCorrect}/{readingQs.length})</div>
              <div>Writing: {score.wPct}% ({score.words}w)</div>
              <div>Speaking: {score.sPct}% ({score.sCount}/3)</div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {DIAGNOSTIC_QUESTIONS.map((q) => (
            <div
              key={q.id}
              className="p-4 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/50 dark:bg-canvas-dark/50 space-y-2"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-bhasha-primary dark:text-bhasha-light">
                {q.skill}
              </p>
              {q.contextCue && (
                <p className="text-xs italic text-muted-light dark:text-muted-dark">{q.contextCue}</p>
              )}
              <p className="text-sm font-semibold text-ink-light dark:text-ink-dark">{q.prompt}</p>
              <div className="space-y-1.5">
                {q.options.map((opt, idx) => {
                  const selected = answers[q.id] === idx;
                  const statusClass = submitted
                    ? idx === q.correctIndex
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
                      : selected
                      ? 'border-red-400 bg-red-50 dark:bg-red-950/30'
                      : 'border-border-light dark:border-border-dark'
                    : selected
                    ? 'border-bhasha-primary bg-bhasha-soft dark:bg-bhasha-primary/20'
                    : 'border-border-light dark:border-border-dark';
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                      className={`w-full text-left px-3 py-2 rounded-lg border text-xs cursor-pointer transition-colors ${statusClass}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="p-4 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/50 dark:bg-canvas-dark/50 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-bhasha-primary dark:text-bhasha-light">
              Writing (Target: 25+ words)
            </p>
            <p className="text-sm font-semibold text-ink-light dark:text-ink-dark">
              Write a short message politely asking a colleague to reschedule a meeting.
            </p>
            <textarea
              value={writingSample}
              onChange={(e) => setWritingSample(e.target.value)}
              disabled={submitted}
              rows={3}
              className="w-full rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-3 py-2 text-sm"
            />
          </div>

          <div className="p-4 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/50 dark:bg-canvas-dark/50 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-bhasha-primary dark:text-bhasha-light">
              Speaking Self-Check
            </p>
            {[
              'I introduced my main point clearly within the first sentence.',
              'I matched tone (polite vs casual) to the listener.',
              'I paused briefly instead of rushing or dropping sentence endings.',
            ].map((label, idx) => (
              <label key={idx} className="flex items-center gap-2 text-xs text-ink-light dark:text-ink-dark cursor-pointer">
                <input
                  type="checkbox"
                  disabled={submitted}
                  checked={speakingChecks[idx]}
                  onChange={() =>
                    setSpeakingChecks((prev) => prev.map((v, i) => (i === idx ? !v : v)))
                  }
                  className="accent-bhasha-primary"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>

        {!submitted && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="px-5 py-2.5 rounded-xl bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark cursor-pointer"
            >
              Score Diagnostic
            </button>
          </div>
        )}
      </div>
    </ModalFrame>
  );
}

/* =====================================================================
   4. Document Studio (Long-Form Email / SOP / Academic Translation)
   ===================================================================== */
export function DocumentStudioModal({ onClose }: { onClose: () => void }) {
  const [preset, setPreset] = useState('Business Email');
  const [targetLang, setTargetLang] = useState<TargetLanguageCode>('en-US');
  const [sourceDoc, setSourceDoc] = useState('');
  const [outputDoc, setOutputDoc] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleRun = async () => {
    if (!sourceDoc.trim()) return;
    setBusy(true);
    setNotice(null);
    const tgtObj = LANGUAGES.find((l) => l.code === targetLang);
    try {
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: sourceDoc.trim(),
          sourceLanguage: 'AUTO_DETECT',
          targetLanguage: tgtObj?.enumName ?? 'ENGLISH_US',
          tone: preset === 'Academic Paper' || preset === 'SOP / Resume' ? 'formal' : 'neutral',
          contextPreset: preset,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && typeof data.translation === 'string') {
        setOutputDoc(data.translation);
      } else {
        setNotice(
          data?.error?.code === 'GEMINI_NOT_CONFIGURED'
            ? 'Document Studio requires GEMINI_API_KEY configured on the server.'
            : data?.error?.message || 'Document translation failed.'
        );
      }
    } catch {
      setNotice('Could not reach /api/translate.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <ModalFrame
      title="Document Studio"
      subtitle="Translate longer emails, academic drafts, SOPs, and meeting notes with register control."
      onClose={onClose}
      maxWidthClass="max-w-4xl"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {['Business Email', 'Academic Paper', 'SOP / Resume', 'Study Notes'].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPreset(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  preset === p
                    ? 'bg-bhasha-primary text-white'
                    : 'border border-border-light dark:border-border-dark text-muted-light dark:text-muted-dark'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <select
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value as TargetLanguageCode)}
            className="h-9 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-2.5 text-xs"
          >
            {LANGUAGES.filter((l) => l.code !== 'auto').map((l) => (
              <option key={l.code} value={l.code}>{l.flag} {l.displayName}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <textarea
            value={sourceDoc}
            onChange={(e) => setSourceDoc(e.target.value.slice(0, 5000))}
            rows={10}
            placeholder="Paste your Bangla or multilingual document here (up to 5,000 characters)..."
            className="w-full rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/50 dark:bg-canvas-dark p-3.5 text-sm leading-relaxed"
          />
          <div className="rounded-xl border border-border-light dark:border-border-dark bg-bhasha-soft/45 dark:bg-canvas-dark/60 p-3.5 flex flex-col justify-between min-h-[240px]">
            <p className="text-sm whitespace-pre-wrap leading-relaxed text-ink-light dark:text-ink-dark">
              {outputDoc || 'Translated draft will appear here.'}
            </p>
            {outputDoc && (
              <div className="flex justify-end pt-3">
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await copyToClipboard(outputDoc);
                    if (ok) {
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1500);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-bhasha-primary dark:text-bhasha-light cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Draft'}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {notice && (
          <p className="text-xs rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 px-3 py-2 text-amber-900 dark:text-amber-200">
            {notice}
          </p>
        )}

        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-light dark:text-muted-dark tabular-nums">
            <FileText className="w-3.5 h-3.5 inline mr-1" />
            {sourceDoc.length} / 5000 chars
          </span>
          <button
            type="button"
            disabled={busy || !sourceDoc.trim()}
            onClick={() => void handleRun()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark disabled:opacity-50 cursor-pointer"
          >
            {busy && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>Translate Document</span>
          </button>
        </div>
      </div>
    </ModalFrame>
  );
}

/* =====================================================================
   5. Privacy Center & Full Data Export (LearnerMetadataExporter)
   ===================================================================== */
interface PrivacyCenterModalProps {
  onClose: () => void;
  onDataReset: () => void;
}

export function PrivacyCenterModal({ onClose, onDataReset }: PrivacyCenterModalProps) {
  const [exported, setExported] = useState(false);

  const exportJson = () => {
    const payload: Record<string, unknown> = {
      exportedAt: new Date().toISOString(),
      app: 'Bhasha AI',
      storage: {},
    };
    const storageObj = payload.storage as Record<string, unknown>;
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith('bhasha_')) {
        try {
          storageObj[k] = JSON.parse(window.localStorage.getItem(k) || 'null');
        } catch {
          storageObj[k] = window.localStorage.getItem(k);
        }
      }
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bhasha-ai-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 2500);
  };

  const clearAll = () => {
    const keys: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith('bhasha_')) keys.push(k);
    }
    keys.forEach((k) => window.localStorage.removeItem(k));
    onDataReset();
    onClose();
  };

  return (
    <ModalFrame
      title="Privacy & Data Center"
      subtitle="All learning records stay in your browser. Export or delete everything anytime."
      onClose={onClose}
    >
      <div className="space-y-4">
        <div className="p-4 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark/50 space-y-2 text-sm">
          <p className="flex items-center gap-2 font-semibold text-ink-light dark:text-ink-dark">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Local-First Architecture</span>
          </p>
          <p className="text-xs text-muted-light dark:text-muted-dark leading-relaxed">
            Bhasha AI web stores your translation history, SM-2 flashcard progress, saved words, roleplay completions, custom personas, and notes exclusively in browser localStorage. Server Gemini requests run with store: false.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={exportJson}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark cursor-pointer"
          >
            {exported ? <CheckCircle2 className="w-4 h-4" /> : <Download className="w-4 h-4" />}
            <span>{exported ? 'Export Downloaded' : 'Export All Data (JSON)'}</span>
          </button>

          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 text-sm font-semibold hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Delete Local Data</span>
          </button>
        </div>
      </div>
    </ModalFrame>
  );
}
