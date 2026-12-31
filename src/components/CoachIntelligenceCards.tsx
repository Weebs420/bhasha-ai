import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ShieldCheck,
  AlertTriangle,
  Send,
  Layers,
} from 'lucide-react';
import {
  COACH_QUALITY_STANDARDS,
  LAUNCH_GATE_ITEMS,
  OUTCOME_KPIS,
  PRODUCT_PILLARS,
  QA_THREE_LAYERS,
  ROADMAP_PHASES,
  STRATEGIC_DECISIONS,
  WTP_RESEARCH_OFFERS,
} from '../data/productBlueprint';

/* =====================================================================
   1. Communication Intelligence Scorecard (5-Axis Radar — NO overall score)
   ===================================================================== */
export interface FiveSkillValues {
  speaking: number; // 0..100
  listening: number;
  grammar: number;
  vocabulary: number;
  contextual: number;
}

export function SkillRadarScorecard({ skills }: { skills: FiveSkillValues }) {
  const axes = [
    { key: 'speaking', label: 'Speaking', value: Math.max(0, Math.min(100, skills.speaking)) },
    { key: 'listening', label: 'Listening', value: Math.max(0, Math.min(100, skills.listening)) },
    { key: 'grammar', label: 'Grammar', value: Math.max(0, Math.min(100, skills.grammar)) },
    { key: 'vocabulary', label: 'Vocabulary', value: Math.max(0, Math.min(100, skills.vocabulary)) },
    { key: 'contextual', label: 'Contextual', value: Math.max(0, Math.min(100, skills.contextual)) },
  ];

  const cx = 130;
  const cy = 125;
  const maxR = 82;

  const pt = (i: number, ratio: number) => {
    const angle = (-Math.PI / 2) + (i * 2 * Math.PI) / 5;
    return [cx + Math.cos(angle) * maxR * ratio, cy + Math.sin(angle) * maxR * ratio];
  };

  const dataPoly = axes
    .map((a, i) => pt(i, Math.max(0.08, a.value / 100)).join(','))
    .join(' ');

  return (
    <section className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
      <div className="md:col-span-5 flex justify-center">
        <svg viewBox="0 0 260 250" className="w-full max-w-[260px]" role="img" aria-label="Five-skill radar chart">
          {[0.25, 0.5, 0.75, 1].map((ring) => (
            <polygon
              key={ring}
              points={axes.map((_, i) => pt(i, ring).join(',')).join(' ')}
              fill="none"
              stroke="currentColor"
              className="text-border-light dark:text-border-dark"
              strokeWidth="1"
            />
          ))}
          {axes.map((a, i) => {
            const [x, y] = pt(i, 1);
            const [lx, ly] = pt(i, 1.24);
            return (
              <g key={a.key}>
                <line x1={cx} y1={cy} x2={x} y2={y} stroke="currentColor" className="text-border-light dark:text-border-dark" strokeWidth="1" />
                <text
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-muted-light dark:fill-muted-dark text-[10px] font-semibold"
                >
                  {a.label}
                </text>
              </g>
            );
          })}
          <polygon
            points={dataPoly}
            fill="rgba(21, 60, 180, 0.22)"
            stroke="#153CB4"
            strokeWidth="2"
          />
          {axes.map((a, i) => {
            const [dx, dy] = pt(i, Math.max(0.08, a.value / 100));
            return <circle key={a.key} cx={dx} cy={dy} r="3.5" fill="#153CB4" />;
          })}
        </svg>
      </div>

      <div className="md:col-span-7 space-y-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-bhasha-primary dark:text-bhasha-light">
            Communication Intelligence Scorecard
          </p>
          <h2 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
            5 Separate Skill Dimensions
          </h2>
          <p className="text-xs text-muted-light dark:text-muted-dark">
            Each skill is tracked longitudinally from real local practice evidence — deliberately with no arbitrary single overall fluency number.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {axes.map((a) => (
            <div key={a.key} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-ink-light dark:text-ink-dark">{a.label}</span>
                <span className="font-mono tabular-nums text-muted-light dark:text-muted-dark">{a.value}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-canvas-light dark:bg-canvas-dark overflow-hidden">
                <div className="h-full bg-bhasha-primary rounded-full" style={{ width: `${a.value}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   2. Personal Learning Intelligence Report (7-day real activity bars)
   ===================================================================== */
interface WeeklyReportProps {
  activityTimestamps: number[];
  unresolvedErrors: number;
  savedWordsCount: number;
  independentTurns: number;
  guidedTurns: number;
}

export function WeeklyIntelligenceReportCard({
  activityTimestamps,
  unresolvedErrors,
  savedWordsCount,
  independentTurns,
  guidedTurns,
}: WeeklyReportProps) {
  const days = Array.from({ length: 7 }, (_, idx) => {
    const d = new Date(Date.now() - (6 - idx) * 86400000);
    const key = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString('en-US', { weekday: 'short' });
    const count = activityTimestamps.filter((ts) => new Date(ts).toISOString().slice(0, 10) === key).length;
    return { key, label, count };
  });
  const maxCount = Math.max(1, ...days.map((d) => d.count));

  const recommendation =
    unresolvedErrors >= 2
      ? 'Review your open recurring error patterns inside AI Tutor.'
      : independentTurns < 2
      ? 'Complete 1 Roleplay turn without opening a hint to log independent evidence.'
      : savedWordsCount < 5
      ? 'Save 3 practical phrases from Translate or Phrasebook into SM-2 Flashcards.'
      : 'Keep momentum with a 3-minute Active Listening check or Timed Diagnostic.';

  return (
    <section className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-bhasha-primary dark:text-bhasha-light">
            Personal Learning Intelligence Report
          </p>
          <h2 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
            7-Day Activity & Evidence Summary
          </h2>
        </div>
        <span className="text-xs font-mono tabular-nums text-muted-light dark:text-muted-dark">
          {independentTurns} independent · {guidedTurns} guided turns
        </span>
      </div>

      {/* Real 7-day bar chart */}
      <div className="grid grid-cols-7 gap-2 items-end h-28 pt-2">
        {days.map((d) => {
          const pct = d.count === 0 ? 4 : Math.round((d.count / maxCount) * 100);
          return (
            <div key={d.key} className="flex flex-col items-center justify-end gap-1.5 h-full">
              <span className="text-[10px] font-mono tabular-nums text-muted-light dark:text-muted-dark">
                {d.count}
              </span>
              <div className="w-full max-w-[36px] flex-1 flex items-end bg-canvas-light dark:bg-canvas-dark rounded-md overflow-hidden">
                <div
                  className={`w-full rounded-md ${d.count > 0 ? 'bg-bhasha-primary' : 'bg-border-light dark:bg-border-dark'}`}
                  style={{ height: `${pct}%` }}
                />
              </div>
              <span className="text-[10px] text-muted-light dark:text-muted-dark">{d.label}</span>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl bg-bhasha-soft/55 dark:bg-canvas-dark/60 p-3.5 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span>
          <strong>Next priority:</strong> {recommendation}
        </span>
        <span className="font-mono tabular-nums text-muted-light dark:text-muted-dark shrink-0">
          {savedWordsCount} saved · {unresolvedErrors} open errors
        </span>
      </div>
    </section>
  );
}

/* =====================================================================
   3. AI-to-Human Coaching Bridge (Default-OFF Opt-In Metadata Only)
   ===================================================================== */
interface BridgeProps {
  languageName: string;
  unresolvedErrorPatterns: string[];
  independentTurns: number;
  guidedTurns: number;
  consentEnabled: boolean;
  onToggleConsent: (val: boolean) => void;
}

export function AiToHumanBridgeCard({
  languageName,
  unresolvedErrorPatterns,
  independentTurns,
  guidedTurns,
  consentEnabled,
  onToggleConsent,
}: BridgeProps) {
  const struggleTriggered =
    unresolvedErrorPatterns.length >= 2 || (guidedTurns >= 3 && independentTurns === 0);

  return (
    <section className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-bhasha-primary dark:text-bhasha-light">
            {struggleTriggered ? (
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            ) : (
              <ShieldCheck className="w-4 h-4" />
            )}
            <span>AI-to-Human Coaching Bridge</span>
          </div>
          <h3 className="font-display font-bold text-base text-ink-light dark:text-ink-dark">
            {struggleTriggered
              ? 'Recurring struggle signals detected — a 1:1 mentor session may help'
              : 'No urgent struggle signals right now'}
          </h3>
          <p className="text-xs text-muted-light dark:text-muted-dark">
            Only recommends human coaching when ≥2 error patterns recur or ≥3 guided turns happen without an independent turn. Sharing is OFF by default.
          </p>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-semibold text-ink-light dark:text-ink-dark cursor-pointer shrink-0">
          <input
            type="checkbox"
            checked={consentEnabled}
            onChange={(e) => onToggleConsent(e.target.checked)}
            className="accent-bhasha-primary"
          />
          <span>Opt-in metadata share</span>
        </label>
      </div>

      {consentEnabled && (
        <div className="rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark/60 p-3 text-[11px] font-mono text-muted-light dark:text-muted-dark space-y-1">
          <p className="font-sans font-semibold text-ink-light dark:text-ink-dark">
            Minimal Metadata Preview (never includes raw sentences or transcripts):
          </p>
          <p>
            language: {languageName} · independent_turns: {independentTurns} · guided_turns: {guidedTurns}
          </p>
          <p>
            error_categories: {unresolvedErrorPatterns.length ? unresolvedErrorPatterns.slice(0, 4).join(', ') : 'none'}
          </p>
        </div>
      )}
    </section>
  );
}

/* =====================================================================
   4. Product Direction, WTP Research & 6-Phase Roadmap / Launch Gates
   ===================================================================== */
interface ProductDirectionProps {
  checkedGates: string[];
  onToggleGate: (id: string) => void;
}

export function ProductDirectionAndRoadmapCards({ checkedGates, onToggleGate }: ProductDirectionProps) {
  return (
    <div className="space-y-5 pt-4 border-t border-border-light dark:border-border-dark">
      {/* Final Product Direction Card */}
      <section className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-bhasha-primary dark:text-bhasha-light">
            Final Product Direction
          </p>
          <h2 className="font-display font-bold text-xl text-ink-light dark:text-ink-dark">
            Your Personal AI Communication Coach
          </h2>
          <p className="text-xs text-muted-light dark:text-muted-dark">
            North Star Metric: <strong>Weekly Independent Communication Demonstrations</strong> (separating unassisted turns from guided practice).
          </p>
        </div>

        {/* 5 Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {PRODUCT_PILLARS.map((p) => (
            <div key={p.id} className="p-3 rounded-xl bg-canvas-light/70 dark:bg-canvas-dark/60 border border-border-light dark:border-border-dark space-y-1">
              <p className="font-display font-bold text-sm text-bhasha-primary dark:text-bhasha-light">{p.title}</p>
              <p className="text-[11px] text-muted-light dark:text-muted-dark">{p.summary}</p>
            </div>
          ))}
        </div>

        {/* 10 Strategic Decisions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
          {STRATEGIC_DECISIONS.map((d) => (
            <div key={d.id} className="p-3 rounded-xl border border-border-light dark:border-border-dark flex items-start justify-between gap-2">
              <div>
                <p className="font-semibold text-ink-light dark:text-ink-dark">
                  {d.id}. {d.title}
                </p>
                <p className="text-[11px] text-muted-light dark:text-muted-dark">{d.note}</p>
              </div>
              <span
                className={`text-[10px] font-semibold whitespace-nowrap shrink-0 ${
                  d.status === 'Built'
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : d.status === 'Local Only'
                    ? 'text-bhasha-primary dark:text-bhasha-light'
                    : 'text-amber-700 dark:text-amber-400'
                }`}
              >
                {d.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Willingness-to-Pay Research Card */}
      <section className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 space-y-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            Willingness-to-Pay Research Only — Not Live Billing
          </p>
          <h2 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
            Bangladesh Student Subscription Hypotheses
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {WTP_RESEARCH_OFFERS.map((offer) => (
            <div key={offer.id} className="p-4 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark/50 space-y-1">
              <p className="text-xs font-semibold text-bhasha-primary dark:text-bhasha-light">{offer.label}</p>
              <p className="font-display font-bold text-2xl font-mono tabular-nums">
                {offer.price} <span className="text-xs font-normal text-muted-light dark:text-muted-dark">{offer.period}</span>
              </p>
              <p className="text-xs text-muted-light dark:text-muted-dark">{offer.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Roadmap, KPIs & Phase 6 Launch Gates */}
      <section className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-bhasha-primary dark:text-bhasha-light" />
          <h2 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
            Product Roadmap (W1–W12), 11 KPIs & Launch Gates
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
          {ROADMAP_PHASES.map((rp) => (
            <div key={rp.phase} className="p-3 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/50 dark:bg-canvas-dark/50 space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-bhasha-primary dark:text-bhasha-light">{rp.phase} · {rp.window}</span>
                <span className={rp.status === 'Complete' ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}>{rp.status}</span>
              </div>
              <p className="font-medium text-ink-light dark:text-ink-dark">{rp.title}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-light dark:text-muted-dark">
              11 Outcome KPIs
            </h3>
            <ul className="space-y-1 text-xs text-ink-light/90 dark:text-ink-dark/90">
              {OUTCOME_KPIS.map((k, i) => (
                <li key={k} className="tabular-nums">{i + 1}. {k}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-light dark:text-muted-dark">
              Phase 6 Launch Gate Checker ({checkedGates.length}/{LAUNCH_GATE_ITEMS.length})
            </h3>
            <div className="space-y-1.5">
              {LAUNCH_GATE_ITEMS.map((g) => {
                const done = checkedGates.includes(g.id);
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => onToggleGate(g.id)}
                    className="w-full text-left flex items-start gap-2 p-2 rounded-lg border border-border-light dark:border-border-dark text-xs hover:border-bhasha-primary cursor-pointer"
                  >
                    {done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-muted-light shrink-0 mt-0.5" />
                    )}
                    <span className={done ? 'line-through opacity-70' : ''}>{g.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* =====================================================================
   5. Human QA System & 7 Coach Quality Standards
   ===================================================================== */
export function HumanQaSystemCard({
  onSubmitComplaint,
}: {
  onSubmitComplaint: (category: string, note: string) => void;
}) {
  const [category, setCategory] = useState('Quality / Tone');
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);

  return (
    <section className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-bhasha-primary dark:text-bhasha-light">
          Human QA System
        </p>
        <h2 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
          3-Layer QA & 7 Coach Quality Standards
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        {QA_THREE_LAYERS.map((l) => (
          <div key={l.layer} className="p-3.5 rounded-xl bg-canvas-light/60 dark:bg-canvas-dark/50 border border-border-light dark:border-border-dark space-y-1">
            <p className="font-bold text-bhasha-primary dark:text-bhasha-light">{l.layer}: {l.title}</p>
            <p className="text-muted-light dark:text-muted-dark">{l.detail}</p>
          </div>
        ))}
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-1.5 text-xs text-ink-light/90 dark:text-ink-dark/90">
        {COACH_QUALITY_STANDARDS.map((std, i) => (
          <li key={std} className="flex items-start gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
            <span>{i + 1}. {std}</span>
          </li>
        ))}
      </ul>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!note.trim()) return;
          onSubmitComplaint(category, note.trim());
          setNote('');
          setSaved(true);
          setTimeout(() => setSaved(false), 2500);
        }}
        className="pt-3 border-t border-border-light dark:border-border-dark space-y-2"
      >
        <p className="text-xs font-semibold text-ink-light dark:text-ink-dark">
          Submit QA / Coach Concern (transcript-free — never paste private chat logs)
        </p>
        <div className="flex flex-col sm:flex-row gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-9 rounded-lg border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark px-2.5 text-xs"
          >
            <option>Quality / Tone</option>
            <option>Punctuality / Conduct</option>
            <option>Billing / Access</option>
            <option>Privacy Concern</option>
          </select>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Brief coarse description only (no raw private messages)..."
            className="flex-1 h-9 rounded-lg border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark px-3 text-xs"
          />
          <button
            type="submit"
            disabled={!note.trim()}
            className="inline-flex items-center justify-center gap-1.5 px-4 h-9 rounded-lg bg-bhasha-primary text-white text-xs font-semibold disabled:opacity-50 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Log</span>
          </button>
        </div>
        {saved && <p className="text-xs text-emerald-600 dark:text-emerald-400">Logged locally without private transcripts.</p>}
      </form>
    </section>
  );
}
