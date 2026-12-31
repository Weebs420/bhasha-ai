import React, { useEffect, useRef, useState } from 'react';
import {
  Send,
  Loader2,
  ThumbsUp,
  ThumbsDown,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import {
  AppTab,
  RecurringError,
  TutorMessage,
  TutorPersona,
  TutorPracticePrefill,
} from '../types';
import {
  BUILT_IN_TUTOR_PERSONAS,
  TUTOR_SPONSOR_ADS,
  TUTOR_STARTER_PROMPTS,
} from '../data/tutorData';
import { COACHING_LANGUAGE_TRACKS } from '../data/coaching';

type TutorSubTab = 'chat' | 'personas' | 'errors' | 'profile';

interface AiTutorScreenProps {
  messages: TutorMessage[];
  customPersonas: TutorPersona[];
  recurringErrors: RecurringError[];
  savedWordsCount: number;
  completedScenariosCount: number;
  prefill: TutorPracticePrefill | null;
  onClearPrefill: () => void;
  onAddMessage: (msg: TutorMessage) => void;
  onUpdateMessageFeedback: (id: string, fb: 'up' | 'down') => void;
  onClearChat: () => void;
  onSavePersona: (persona: TutorPersona) => void;
  onDeletePersona: (id: string) => void;
  onRecordError: (pattern: string, example: string, explanation: string) => void;
  onToggleErrorResolved: (id: string) => void;
  onNavigateCoach: (subTab: 'plans' | 'mentors') => void;
  onNavigate: (tab: AppTab) => void;
  onRecordActivity: () => void;
}

const SKILLS = ['Speaking', 'Grammar', 'Listening', 'Writing', 'Pronunciation'];
const TEACHING_MODES = ['Guided Coach', 'Strict Editor', 'Free Conversation', 'Exam Prep'];
const INTENSITIES = ['Light', 'Balanced', 'Detailed'];

export function AiTutorScreen({
  messages,
  customPersonas,
  recurringErrors,
  savedWordsCount,
  completedScenariosCount,
  prefill,
  onClearPrefill,
  onAddMessage,
  onUpdateMessageFeedback,
  onClearChat,
  onSavePersona,
  onDeletePersona,
  onRecordError,
  onToggleErrorResolved,
  onNavigateCoach,
  onRecordActivity,
}: AiTutorScreenProps) {
  const [subTab, setSubTab] = useState<TutorSubTab>('chat');
  const [targetLanguage, setTargetLanguage] = useState('English');
  const [skillFocus, setSkillFocus] = useState('Speaking');
  const [teachingMode, setTeachingMode] = useState('Guided Coach');
  const [correctionIntensity, setCorrectionIntensity] = useState('Balanced');
  const [contextLabel, setContextLabel] = useState('Everyday & Workplace');
  const [selectedPersonaId, setSelectedPersonaId] = useState(BUILT_IN_TUTOR_PERSONAS[0].id);
  const [draft, setDraft] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  // Persona creation form
  const [personaName, setPersonaName] = useState('');
  const [personaRole, setPersonaRole] = useState('');
  const [personaStyle, setPersonaStyle] = useState('');

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const allPersonas = [...BUILT_IN_TUTOR_PERSONAS, ...customPersonas];
  const activePersona =
    allPersonas.find((p) => p.id === selectedPersonaId) ?? BUILT_IN_TUTOR_PERSONAS[0];

  useEffect(() => {
    if (!prefill) return;
    setSubTab('chat');
    setTargetLanguage(prefill.targetLanguageLabel.includes('Bangla') ? 'Bangla' : prefill.targetLanguageLabel);
    setDraft(
      `Help me practice using “${prefill.translatedText}” (from “${prefill.sourceText}”) in a ${prefill.tone} conversation.`
    );
    onClearPrefill();
  }, [prefill, onClearPrefill]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, isSending]);

  const sendMessage = async (textToSend: string) => {
    const clean = textToSend.trim();
    if (!clean || isSending) return;
    setErrorBanner(null);

    const userMsg: TutorMessage = {
      id: `tm_${Date.now()}_u`,
      role: 'user',
      text: clean,
      timestamp: Date.now(),
      personaId: activePersona.id,
      languageLabel: targetLanguage,
    };
    onAddMessage(userMsg);
    setDraft('');
    setIsSending(true);

    try {
      const historyPayload = [...messages, userMsg].slice(-12).map((m) => ({
        role: m.role,
        text: m.text,
      }));
      const res = await fetch('/api/tutor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: historyPayload,
          personaName: activePersona.name,
          personaStyle: activePersona.teachingStyle,
          targetLanguage,
          skillFocus,
          teachingMode,
          correctionIntensity,
          contextLabel,
          recurringErrors: recurringErrors.filter((e) => !e.resolved).map((e) => e.pattern),
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || typeof data.text !== 'string') {
        const msg =
          data?.error?.code === 'GEMINI_NOT_CONFIGURED'
            ? 'AI Tutor is offline because GEMINI_API_KEY is not configured on the server. Add the key in Settings > Secrets to enable live coaching.'
            : data?.error?.message || 'AI Tutor request failed. Please try again.';
        setErrorBanner(msg);
        setIsSending(false);
        return;
      }

      const corrections = Array.isArray(data.corrections) ? data.corrections : [];
      corrections.forEach((c: { pattern?: string; learnerExample?: string; explanation?: string }) => {
        if (c.pattern) {
          onRecordError(c.pattern, c.learnerExample || clean, c.explanation || '');
        }
      });

      onAddMessage({
        id: `tm_${Date.now()}_a`,
        role: 'assistant',
        text: data.text,
        timestamp: Date.now(),
        personaId: activePersona.id,
        languageLabel: targetLanguage,
        corrections,
        blocks: Array.isArray(data.blocks) ? data.blocks : [],
      });
      onRecordActivity();
    } catch {
      setErrorBanner('Could not reach /api/tutor/chat. Check your connection and server configuration.');
    } finally {
      setIsSending(false);
    }
  };

  const handleCreatePersona = (e: React.FormEvent) => {
    e.preventDefault();
    if (!personaName.trim() || !personaStyle.trim()) return;
    const created: TutorPersona = {
      id: `custom_${Date.now()}`,
      name: personaName.trim(),
      roleDescription: personaRole.trim() || 'Custom Coach Persona',
      teachingStyle: personaStyle.trim(),
      isCustom: true,
    };
    onSavePersona(created);
    setSelectedPersonaId(created.id);
    setPersonaName('');
    setPersonaRole('');
    setPersonaStyle('');
  };

  const starters = TUTOR_STARTER_PROMPTS(targetLanguage, skillFocus);
  const sponsor = TUTOR_SPONSOR_ADS[messages.length % TUTOR_SPONSOR_ADS.length];

  return (
    <div className="space-y-6">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-ink-light dark:text-ink-dark">
            AI Language Tutor
          </h1>
          <p className="text-sm text-muted-light dark:text-muted-dark">
            Bangla-first coaching · {activePersona.name} · {targetLanguage} · {skillFocus} · AI is a learning aid and can make mistakes.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'chat', label: 'Chat' },
              { id: 'personas', label: 'Personas' },
              { id: 'errors', label: `Errors (${recurringErrors.filter((e) => !e.resolved).length})` },
              { id: 'profile', label: 'Profile' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                subTab === t.id
                  ? 'bg-bhasha-primary text-white'
                  : 'text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </section>

      {/* ---------------- Chat ---------------- */}
      {subTab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Session Setup Sidebar */}
          <aside className="lg:col-span-4 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-light dark:text-muted-dark">
              Session Setup
            </h2>

            <div className="space-y-3 text-sm">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-muted-light dark:text-muted-dark">Language</span>
                <select
                  value={targetLanguage}
                  onChange={(e) => setTargetLanguage(e.target.value)}
                  className="w-full h-10 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark px-3 text-sm"
                >
                  {COACHING_LANGUAGE_TRACKS.map((l) => (
                    <option key={l.id} value={l.name}>
                      {l.flag} {l.name}
                    </option>
                  ))}
                  <option value="Bangla">🇧🇩 Bangla</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-medium text-muted-light dark:text-muted-dark">Persona</span>
                <select
                  value={activePersona.id}
                  onChange={(e) => setSelectedPersonaId(e.target.value)}
                  className="w-full h-10 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark px-3 text-sm"
                >
                  {allPersonas.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid grid-cols-2 gap-2.5">
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-muted-light dark:text-muted-dark">Skill</span>
                  <select
                    value={skillFocus}
                    onChange={(e) => setSkillFocus(e.target.value)}
                    className="w-full h-10 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark px-2.5 text-xs"
                  >
                    {SKILLS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-medium text-muted-light dark:text-muted-dark">Corrections</span>
                  <select
                    value={correctionIntensity}
                    onChange={(e) => setCorrectionIntensity(e.target.value)}
                    className="w-full h-10 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark px-2.5 text-xs"
                  >
                    {INTENSITIES.map((i) => (
                      <option key={i} value={i}>{i}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-medium text-muted-light dark:text-muted-dark">Mode</span>
                <select
                  value={teachingMode}
                  onChange={(e) => setTeachingMode(e.target.value)}
                  className="w-full h-10 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark px-3 text-sm"
                >
                  {TEACHING_MODES.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-medium text-muted-light dark:text-muted-dark">Context</span>
                <input
                  type="text"
                  value={contextLabel}
                  onChange={(e) => setContextLabel(e.target.value)}
                  className="w-full h-10 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark px-3 text-sm"
                />
              </label>
            </div>

            {/* Clear Separation: Free AI Practice vs Paid Human Coaching */}
            <div className="pt-4 border-t border-border-light dark:border-border-dark space-y-2">
              <p className="text-[11px] font-semibold text-ink-light dark:text-ink-dark">
                Free, sponsor-supported AI practice
              </p>
              <p className="text-[11px] text-muted-light dark:text-muted-dark">
                Paid 1:1 human coaching is completely separate — upgrade only when you want live mentor review.
              </p>
              <p className="text-[11px] uppercase tracking-wider text-muted-light dark:text-muted-dark pt-1">
                Sponsored · {sponsor.sponsorName}
              </p>
              <p className="text-xs font-semibold text-ink-light dark:text-ink-dark">
                {sponsor.headline}
              </p>
              <p className="text-xs text-muted-light dark:text-muted-dark">
                {sponsor.body}
              </p>
              <button
                type="button"
                onClick={() => onNavigateCoach(sponsor.target)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-bhasha-primary dark:text-bhasha-light hover:underline cursor-pointer"
              >
                <span>{sponsor.ctaLabel}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </aside>

          {/* Chat Thread */}
          <div className="lg:col-span-8 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark flex flex-col min-h-[520px] max-h-[72vh]">
            <div className="px-5 py-3 border-b border-border-light dark:border-border-dark flex items-center justify-between">
              <span className="text-xs font-medium text-muted-light dark:text-muted-dark">
                {messages.length} message{messages.length === 1 ? '' : 's'}
              </span>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={onClearChat}
                  className="inline-flex items-center gap-1 text-xs font-medium text-muted-light dark:text-muted-dark hover:text-red-600 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.length === 0 && (
                <div className="space-y-4 py-6">
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
                      Start practicing with {activePersona.name}
                    </h3>
                    <p className="text-sm text-muted-light dark:text-muted-dark">
                      {activePersona.roleDescription}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {starters.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="text-left p-3.5 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark/50 text-xs text-ink-light dark:text-ink-dark hover:border-bhasha-primary transition-colors cursor-pointer"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl p-4 space-y-3 ${
                      msg.role === 'user'
                        ? 'bg-bhasha-primary text-white'
                        : 'bg-canvas-light/80 dark:bg-canvas-dark/70 border border-border-light dark:border-border-dark text-ink-light dark:text-ink-dark'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.text}</p>

                    {msg.blocks && msg.blocks.length > 0 && (
                      <div className="space-y-2 pt-1">
                        {msg.blocks.map((block, i) => (
                          <div
                            key={i}
                            className="rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark p-3 text-xs space-y-1"
                          >
                            <p className="font-semibold text-bhasha-primary dark:text-bhasha-light uppercase tracking-wider">
                              {block.type} · {block.title}
                            </p>
                            <p className="text-ink-light dark:text-ink-dark leading-relaxed">
                              {block.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {msg.role === 'assistant' && (() => {
                      const hasStructuredBlocks = Boolean(msg.blocks && msg.blocks.length > 0);
                      const qualityCaution = !hasStructuredBlocks && msg.text.length < 40;
                      return (
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onUpdateMessageFeedback(msg.id, 'up')}
                              aria-label="Helpful reply"
                              className={`p-1 rounded cursor-pointer ${
                                msg.feedback === 'up'
                                  ? 'text-emerald-600'
                                  : 'text-muted-light dark:text-muted-dark hover:text-ink-light'
                              }`}
                            >
                              <ThumbsUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onUpdateMessageFeedback(msg.id, 'down')}
                              aria-label="Needs improvement"
                              className={`p-1 rounded cursor-pointer ${
                                msg.feedback === 'down'
                                  ? 'text-red-500'
                                  : 'text-muted-light dark:text-muted-dark hover:text-ink-light'
                              }`}
                            >
                              <ThumbsDown className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className={`text-[10px] font-medium ${qualityCaution ? 'text-amber-700 dark:text-amber-400' : 'text-muted-light dark:text-muted-dark'}`}>
                            {qualityCaution ? 'Caution: brief reply — verify phrasing' : hasStructuredBlocks ? 'Quality checked · structured note' : 'Quality checked'}
                          </span>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              ))}

              {isSending && (
                <div className="flex items-center gap-2 text-xs text-muted-light dark:text-muted-dark">
                  <Loader2 className="w-4 h-4 animate-spin text-bhasha-primary" />
                  <span>Thinking…</span>
                </div>
              )}

              {errorBanner && (
                <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-3.5 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorBanner}</span>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(draft);
              }}
              className="p-3.5 border-t border-border-light dark:border-border-dark flex items-center gap-2"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={`Write a message in ${targetLanguage} or Bangla...`}
                className="flex-1 h-11 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark px-4 text-sm focus:outline-none focus:ring-2 focus:ring-bhasha-primary/40"
              />
              <button
                type="submit"
                disabled={!draft.trim() || isSending}
                className="h-11 px-4 rounded-xl bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark disabled:opacity-50 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ---------------- Personas Manager ---------------- */}
      {subTab === 'personas' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {allPersonas.map((persona) => {
              const selected = persona.id === selectedPersonaId;
              return (
                <article
                  key={persona.id}
                  className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 bg-surface-light dark:bg-surface-dark ${
                    selected
                      ? 'border-bhasha-primary'
                      : 'border-border-light dark:border-border-dark'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display font-bold text-base text-ink-light dark:text-ink-dark">
                        {persona.name}
                      </h3>
                      {persona.isCustom && (
                        <button
                          type="button"
                          onClick={() => onDeletePersona(persona.id)}
                          aria-label="Delete custom persona"
                          className="text-muted-light hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <p className="text-xs font-medium text-bhasha-primary dark:text-bhasha-light">
                      {persona.roleDescription}
                    </p>
                    <p className="text-xs text-muted-light dark:text-muted-dark leading-relaxed">
                      {persona.teachingStyle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPersonaId(persona.id);
                      setSubTab('chat');
                    }}
                    className={`w-full py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                      selected
                        ? 'bg-bhasha-primary text-white'
                        : 'border border-border-light dark:border-border-dark text-ink-light dark:text-ink-dark hover:border-bhasha-primary'
                    }`}
                  >
                    {selected ? 'Active Coach' : 'Use Persona'}
                  </button>
                </article>
              );
            })}
          </div>

          <form
            onSubmit={handleCreatePersona}
            className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-6 space-y-4 max-w-2xl"
          >
            <h2 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark inline-flex items-center gap-2">
              <Plus className="w-4 h-4 text-bhasha-primary" />
              <span>Create Custom Tutor Persona</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={personaName}
                onChange={(e) => setPersonaName(e.target.value)}
                placeholder="Persona name (e.g. Dhaka Tech Lead)"
                required
                className="h-10 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark px-3 text-sm"
              />
              <input
                type="text"
                value={personaRole}
                onChange={(e) => setPersonaRole(e.target.value)}
                placeholder="Role description"
                className="h-10 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark px-3 text-sm"
              />
            </div>
            <textarea
              value={personaStyle}
              onChange={(e) => setPersonaStyle(e.target.value)}
              rows={2}
              required
              placeholder="Teaching style instructions (e.g. Give blunt, concise feedback on standup updates)..."
              className="w-full rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark cursor-pointer"
            >
              Save Persona
            </button>
          </form>
        </div>
      )}

      {/* ---------------- Recurring Errors ---------------- */}
      {subTab === 'errors' && (
        <div className="space-y-3 max-w-3xl">
          <p className="text-xs text-muted-light dark:text-muted-dark">
            Coarse error categories are stored locally in this browser — no raw private transcripts are logged or exported.
          </p>
          {recurringErrors.length === 0 ? (
            <div className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-10 text-center text-sm text-muted-light dark:text-muted-dark">
              Slips flagged by the AI Tutor during live sessions will be tracked here so you can resolve them over time.
            </div>
          ) : (
            recurringErrors.map((err) => (
              <div
                key={err.id}
                className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className={`font-display font-bold text-base ${err.resolved ? 'line-through opacity-60' : ''}`}>
                    {err.pattern}
                  </p>
                  <p className="text-xs text-muted-light dark:text-muted-dark">
                    Example: “{err.learnerExample}” · Seen {err.occurrences}x
                  </p>
                  {err.explanation && (
                    <p className="text-sm text-ink-light/90 dark:text-ink-dark/90 pt-1">
                      {err.explanation}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onToggleErrorResolved(err.id)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 cursor-pointer ${
                    err.resolved
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                      : 'border border-border-light dark:border-border-dark text-muted-light dark:text-muted-dark hover:text-ink-light'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{err.resolved ? 'Resolved' : 'Mark Fixed'}</span>
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {/* ---------------- Learner Profile ---------------- */}
      {subTab === 'profile' && (
        <div className="max-w-3xl rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-6 space-y-5">
          <div className="space-y-1">
            <h2 className="font-display font-bold text-xl text-ink-light dark:text-ink-dark">
              Your Learning Snapshot
            </h2>
            <p className="text-sm text-muted-light dark:text-muted-dark">
              Computed directly from your saved activity in this browser.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-xl bg-canvas-light/70 dark:bg-canvas-dark/60">
              <p className="text-xs text-muted-light dark:text-muted-dark">Saved Words</p>
              <p className="text-2xl font-bold font-mono tabular-nums">{savedWordsCount}</p>
            </div>
            <div className="p-4 rounded-xl bg-canvas-light/70 dark:bg-canvas-dark/60">
              <p className="text-xs text-muted-light dark:text-muted-dark">Roleplays Done</p>
              <p className="text-2xl font-bold font-mono tabular-nums">{completedScenariosCount}</p>
            </div>
            <div className="p-4 rounded-xl bg-canvas-light/70 dark:bg-canvas-dark/60">
              <p className="text-xs text-muted-light dark:text-muted-dark">Open Error Flags</p>
              <p className="text-2xl font-bold font-mono tabular-nums">
                {recurringErrors.filter((e) => !e.resolved).length}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-canvas-light/70 dark:bg-canvas-dark/60">
              <p className="text-xs text-muted-light dark:text-muted-dark">Tutor Turns</p>
              <p className="text-2xl font-bold font-mono tabular-nums">{messages.length}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
