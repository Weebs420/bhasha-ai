import React, { useEffect, useState } from 'react';
import {
  Check,
  Star,
  Volume2,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import {
  COACHING_LANGUAGE_TRACKS,
  COACHING_TIERS,
  COACH_PROFILES,
  UPCOMING_LANGUAGES,
} from '../data/coaching';
import { COACH_EARNING_STREAMS } from '../data/coachEarningsFull';
import {
  CoachProfile,
  FlashcardProgress,
  RecurringError,
  ScenarioProgressRecord,
} from '../types';
import { ModalFrame } from '../components/TranslatorModals';
import {
  AiToHumanBridgeCard,
  HumanQaSystemCard,
  ProductDirectionAndRoadmapCards,
  SkillRadarScorecard,
  WeeklyIntelligenceReportCard,
} from '../components/CoachIntelligenceCards';
import { IntegratedArchitectureCard } from '../components/IntegratedArchitectureCard';
import { speakText } from '../utils/storage';

interface CoachingScreenProps {
  initialSubTab?: 'plans' | 'mentors';
  savedWordsCount: number;
  completedScenariosCount: number;
  streakCount: number;
  requestedLanguages: string[];
  bookedCoachName: string | null;
  activityLog: number[];
  scenarioProgress: Record<string, ScenarioProgressRecord>;
  recurringErrors: RecurringError[];
  flashcardProgress: Record<number, FlashcardProgress>;
  weeklyLoopCount: number;
  checkedLaunchGates: string[];
  mentorShareConsent: boolean;
  qaConcernCount: number;
  onToggleLaunchGate: (gateId: string) => void;
  onToggleMentorConsent: (val: boolean) => void;
  onSubmitQaConcern: (category: string, note: string) => void;
  onToggleRequestedLanguage: (lang: string) => void;
  onBookCoachPrep: (coachName: string, note: string) => void;
}

function scalePriceString(raw: string, multiplier: number, currency: 'BDT' | 'USD'): string {
  const num = Number(raw.replace(/[^\d.]/g, ''));
  if (!Number.isFinite(num) || num === 0) return raw;
  const scaled = Math.round(num * multiplier);
  if (currency === 'BDT') return `৳${scaled.toLocaleString('en-US')}`;
  return `$${scaled.toLocaleString('en-US')}`;
}

export function CoachingScreen({
  initialSubTab = 'plans',
  savedWordsCount,
  completedScenariosCount,
  streakCount,
  requestedLanguages,
  bookedCoachName,
  activityLog,
  scenarioProgress,
  recurringErrors,
  flashcardProgress,
  weeklyLoopCount,
  checkedLaunchGates,
  mentorShareConsent,
  qaConcernCount,
  onToggleLaunchGate,
  onToggleMentorConsent,
  onSubmitQaConcern,
  onToggleRequestedLanguage,
  onBookCoachPrep,
}: CoachingScreenProps) {
  const [subTab, setSubTab] = useState<'plans' | 'mentors' | 'earnings' | 'blueprint'>(initialSubTab);
  const [currency, setCurrency] = useState<'BDT' | 'USD'>('BDT');
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');
  const [selectedLangId, setSelectedLangId] = useState<string>(COACHING_LANGUAGE_TRACKS[0].id);
  const [bookingCoach, setBookingCoach] = useState<CoachProfile | null>(null);
  const [prepNote, setPrepNote] = useState('');
  const [planNotice, setPlanNotice] = useState<string | null>(null);
  const [earnHours, setEarnHours] = useState(10);
  const [earnGroups, setEarnGroups] = useState(2);
  const [earnReviews, setEarnReviews] = useState(6);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  const activeTrack =
    COACHING_LANGUAGE_TRACKS.find((l) => l.id === selectedLangId) ?? COACHING_LANGUAGE_TRACKS[0];
  const mentorsForTrack = COACH_PROFILES.filter((c) => c.languageId === activeTrack.id);

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingCoach) return;
    onBookCoachPrep(bookingCoach.name, prepNote.trim() || `Goal: Practice ${activeTrack.name}`);
    setBookingCoach(null);
    setPrepNote('');
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-ink-light dark:text-ink-dark">
            Coaching & Plans
          </h1>
          <p className="text-sm text-muted-light dark:text-muted-dark">
            Transparent pricing across 7 languages and live 1:1 mentor tracks.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setSubTab('plans')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'plans'
                ? 'bg-bhasha-primary text-white'
                : 'text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
            }`}
          >
            Plans & Pricing
          </button>
          <button
            type="button"
            onClick={() => setSubTab('mentors')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'mentors'
                ? 'bg-bhasha-primary text-white'
                : 'text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
            }`}
          >
            Mentors & Progress
          </button>
          <button
            type="button"
            onClick={() => setSubTab('earnings')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'earnings'
                ? 'bg-bhasha-primary text-white'
                : 'text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
            }`}
          >
            Coach Earnings
          </button>
          <button
            type="button"
            onClick={() => setSubTab('blueprint')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'blueprint'
                ? 'bg-bhasha-primary text-white'
                : 'text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
            }`}
          >
            Blueprint (Internal)
          </button>
        </div>
      </section>

      {/* Language Track Selector (learner & partner tabs only) */}
      {subTab !== 'blueprint' && (
      <section className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {COACHING_LANGUAGE_TRACKS.map((track) => (
            <button
              key={track.id}
              type="button"
              onClick={() => setSelectedLangId(track.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                selectedLangId === track.id
                  ? 'bg-bhasha-dark text-white'
                  : 'border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
              }`}
            >
              {track.flag} {track.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex p-1 rounded-lg bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-xs">
            <button
              type="button"
              onClick={() => setCurrency('BDT')}
              className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                currency === 'BDT' ? 'bg-bhasha-primary text-white' : 'text-muted-light dark:text-muted-dark'
              }`}
            >
              BDT (৳)
            </button>
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                currency === 'USD' ? 'bg-bhasha-primary text-white' : 'text-muted-light dark:text-muted-dark'
              }`}
            >
              USD ($)
            </button>
          </div>

          {subTab === 'plans' && (
            <div className="inline-flex p-1 rounded-lg bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-xs">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                  billing === 'monthly' ? 'bg-bhasha-primary text-white' : 'text-muted-light dark:text-muted-dark'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling('annual')}
                className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                  billing === 'annual' ? 'bg-bhasha-primary text-white' : 'text-muted-light dark:text-muted-dark'
                }`}
              >
                Annual
              </button>
            </div>
          )}
        </div>
      </section>
      )}

      {planNotice && (
        <div className="rounded-xl border border-bhasha-primary/30 bg-bhasha-soft/60 dark:bg-bhasha-primary/15 px-4 py-3 text-xs text-ink-light dark:text-ink-dark flex items-center justify-between gap-2">
          <span>{planNotice}</span>
          <button
            type="button"
            onClick={() => setPlanNotice(null)}
            className="font-semibold text-bhasha-primary dark:text-bhasha-light cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* ---------------- Plans & Pricing ---------------- */}
      {subTab === 'plans' && (
        <div className="space-y-4">
          <p className="text-xs text-muted-light dark:text-muted-dark">
            Showing rates for <strong className="text-ink-light dark:text-ink-dark">{activeTrack.name}</strong> ({activeTrack.frameworkBadge}) · difficulty multiplier <span className="font-mono tabular-nums">{activeTrack.priceMultiplier.toFixed(1)}x</span>. Billing checkout is simulated in this web preview.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {COACHING_TIERS.map((tier) => {
              const rawPrice =
                billing === 'annual' && tier.supportsAnnual
                  ? currency === 'BDT'
                    ? tier.annualBdt ?? tier.bdtPrice
                    : tier.annualUsd ?? tier.usdPrice
                  : currency === 'BDT'
                  ? tier.bdtPrice
                  : tier.usdPrice;
              const displayPrice = tier.isFree
                ? currency === 'BDT'
                  ? '৳0'
                  : '$0'
                : scalePriceString(rawPrice, activeTrack.priceMultiplier, currency);

              return (
                <article
                  key={tier.id}
                  className={`rounded-2xl border p-5 flex flex-col justify-between gap-5 bg-surface-light dark:bg-surface-dark ${
                    tier.isPopular
                      ? 'border-bhasha-primary ring-1 ring-bhasha-primary/20'
                      : 'border-border-light dark:border-border-dark'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
                          {tier.name}
                        </h2>
                        {tier.badge && (
                          <span className="text-[11px] font-semibold text-bhasha-primary dark:text-bhasha-light">
                            {tier.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-light dark:text-muted-dark">
                        {tier.tagline}
                      </p>
                    </div>

                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display font-bold text-2xl tabular-nums text-ink-light dark:text-ink-dark">
                        {displayPrice}
                      </span>
                      <span className="text-xs text-muted-light dark:text-muted-dark">
                        {tier.isFree ? 'forever' : billing === 'annual' && tier.supportsAnnual ? '/ yr' : tier.period}
                      </span>
                    </div>

                    <ul className="space-y-2 text-xs text-ink-light/90 dark:text-ink-dark/90">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setPlanNotice(
                        `Selected ${tier.name} (${activeTrack.name}, ${displayPrice}). Payment checkout is not connected in this local preview.`
                      )
                    }
                    className={`w-full py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                      tier.isPopular
                        ? 'bg-bhasha-primary text-white hover:bg-bhasha-dark'
                        : 'border border-border-light dark:border-border-dark text-ink-light dark:text-ink-dark hover:border-bhasha-primary'
                    }`}
                  >
                    {tier.isFree ? 'Current Free Tier' : `Choose ${tier.name}`}
                  </button>
                </article>
              );
            })}
          </div>

          <p className="text-xs text-muted-light dark:text-muted-dark pt-1">
            Core translation, offline language packs, and basic SM-2 vocabulary review always stay free. Looking for internal product strategy, WTP research hypotheses, or system architecture? Open the <strong>Blueprint (Internal)</strong> tab above.
          </p>
        </div>
      )}

      {/* ---------------- Internal Product & Architecture Blueprint ---------------- */}
      {subTab === 'blueprint' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-amber-300/70 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/25 px-4 py-3 text-xs text-amber-900 dark:text-amber-200">
            Internal reference view — separated from learner-facing Plans & Pricing so students see a focused coaching experience while product strategy, WTP hypotheses, launch gates, and architecture remain easy to inspect.
          </div>

          <ProductDirectionAndRoadmapCards
            checkedGates={checkedLaunchGates}
            onToggleGate={onToggleLaunchGate}
          />

          <IntegratedArchitectureCard />
        </div>
      )}

      {/* ---------------- Mentors & Progress ---------------- */}
      {subTab === 'mentors' && (() => {
        const independentTurns = Object.values(scenarioProgress).reduce(
          (sum, p) => sum + p.independentTurns,
          0
        );
        const guidedTurns = Object.values(scenarioProgress).reduce(
          (sum, p) => sum + p.guidedTurns,
          0
        );
        const unresolvedErrors = recurringErrors.filter((e) => !e.resolved);
        const resolvedErrors = recurringErrors.filter((e) => e.resolved).length;
        const reviewedCards = Object.keys(flashcardProgress).length;

        // Derived strictly from real local counts (0..100, never arbitrary overall fluency number)
        const fiveSkills = {
          speaking: Math.min(100, independentTurns * 15 + completedScenariosCount * 10),
          listening: Math.min(100, weeklyLoopCount * 18),
          grammar: Math.min(100, resolvedErrors * 20 + weeklyLoopCount * 8),
          vocabulary: Math.min(100, savedWordsCount * 6 + reviewedCards * 8),
          contextual: Math.min(100, (independentTurns + guidedTurns) * 10 + streakCount * 6),
        };

        return (
        <div className="space-y-6">
          {/* Verified Progress Summary */}
          <section className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-bhasha-primary dark:text-bhasha-light">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Browser Progress</span>
              </div>
              <p className="text-sm text-ink-light dark:text-ink-dark tabular-nums">
                {completedScenariosCount} roleplays completed · {savedWordsCount} vocabulary words saved · {streakCount}-day streak
                {qaConcernCount > 0 ? ` · ${qaConcernCount} QA concern${qaConcernCount === 1 ? '' : 's'} logged` : ''}
              </p>
              {bookedCoachName && (
                <p className="text-xs text-emerald-700 dark:text-emerald-400">
                  Latest prep brief saved for mentor: <strong>{bookedCoachName}</strong>
                </p>
              )}
            </div>
            <span className="text-xs text-muted-light dark:text-muted-dark shrink-0">
              Mentor sharing: <strong>{mentorShareConsent ? 'Opted in (metadata only)' : 'OFF (default)'}</strong>
            </span>
          </section>

          <SkillRadarScorecard skills={fiveSkills} />

          <WeeklyIntelligenceReportCard
            activityTimestamps={activityLog}
            unresolvedErrors={unresolvedErrors.length}
            savedWordsCount={savedWordsCount}
            independentTurns={independentTurns}
            guidedTurns={guidedTurns}
          />

          <AiToHumanBridgeCard
            languageName={activeTrack.name}
            unresolvedErrorPatterns={unresolvedErrors.map((e) => e.pattern)}
            independentTurns={independentTurns}
            guidedTurns={guidedTurns}
            consentEnabled={mentorShareConsent}
            onToggleConsent={onToggleMentorConsent}
          />

          {/* Track Starter Phrases */}
          <section className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 space-y-3">
            <div>
              <h2 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
                {activeTrack.flag} {activeTrack.name} ({activeTrack.nativeName})
              </h2>
              <p className="text-xs text-muted-light dark:text-muted-dark">
                {activeTrack.frameworkBadge} · {activeTrack.focusSummary} · {activeTrack.scriptNote}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {activeTrack.starterPhrases.map((sp) => (
                <div
                  key={sp.id}
                  className="p-4 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark/50 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-bhasha-primary dark:text-bhasha-light">
                    <span>{sp.category}</span>
                    <button
                      type="button"
                      onClick={() => speakText(sp.nativeText, 'en-US', 0.9)}
                      aria-label="Speak starter phrase"
                      className="cursor-pointer hover:text-bhasha-dark"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="font-bold text-sm text-ink-light dark:text-ink-dark">{sp.nativeText}</p>
                  <p className="text-[11px] font-mono text-muted-light dark:text-muted-dark">{sp.pronunciation}</p>
                  <p className="text-xs text-ink-light/90 dark:text-ink-dark/90">{sp.meaning}</p>
                  <p className="text-[11px] text-muted-light dark:text-muted-dark">{sp.tip}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Mentor Profiles */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {mentorsForTrack.map((coach) => (
              <article
                key={coach.id}
                className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display font-bold text-base text-ink-light dark:text-ink-dark">
                        {coach.name}
                      </h3>
                      <p className="text-xs font-medium text-bhasha-primary dark:text-bhasha-light">
                        {coach.title}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold tabular-nums text-amber-600 dark:text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      {coach.rating}
                    </span>
                  </div>
                  <p className="text-xs text-muted-light dark:text-muted-dark">{coach.bio}</p>
                  <p className="text-xs font-semibold font-mono tabular-nums text-ink-light dark:text-ink-dark pt-1">
                    {currency === 'BDT' ? `৳${coach.bdtHourly}/hr` : `$${coach.usdHourly}/hr`} · {coach.reviewCount} reviews
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setBookingCoach(coach)}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-bhasha-primary text-white text-xs font-semibold hover:bg-bhasha-dark cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Prepare Session Brief</span>
                </button>
              </article>
            ))}
          </section>

          {/* Upcoming Languages Request Toggles */}
          <section className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 space-y-3">
            <h2 className="font-display font-bold text-base text-ink-light dark:text-ink-dark">
              Vote for Upcoming Coaching Languages
            </h2>
            <div className="flex flex-wrap gap-2">
              {UPCOMING_LANGUAGES.map((lang) => {
                const requested = requestedLanguages.includes(lang);
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => onToggleRequestedLanguage(lang)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      requested
                        ? 'bg-bhasha-primary text-white'
                        : 'border border-border-light dark:border-border-dark text-muted-light dark:text-muted-dark hover:text-ink-light'
                    }`}
                  >
                    {requested ? `Requested: ${lang}` : lang}
                  </button>
                );
              })}
            </div>
          </section>

          <HumanQaSystemCard onSubmitComplaint={onSubmitQaConcern} />
        </div>
        );
      })()}

      {/* ---------------- Coach Earnings Calculator ---------------- */}
      {subTab === 'earnings' && (() => {
        const avgHourly =
          currency === 'BDT'
            ? Math.round(mentorsForTrack.reduce((s, m) => s + m.bdtHourly, 0) / Math.max(1, mentorsForTrack.length))
            : Math.round(mentorsForTrack.reduce((s, m) => s + m.usdHourly, 0) / Math.max(1, mentorsForTrack.length));
        const sym = currency === 'BDT' ? '৳' : '$';
        const gross1on1 = earnHours * 4 * avgHourly;
        const grossGroup = earnGroups * 4 * Math.round(avgHourly * 2.2);
        const grossReview = earnReviews * 4 * Math.round(avgHourly * 0.35);
        const totalGross = gross1on1 + grossGroup + grossReview;
        const netMonthly = Math.round(totalGross * 0.8);
        return (
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-6 space-y-5">
                <div>
                  <h2 className="font-display font-bold text-lg text-ink-light dark:text-ink-dark">
                    {activeTrack.flag} {activeTrack.name} Coach Earnings Estimator
                  </h2>
                  <p className="text-xs text-muted-light dark:text-muted-dark">
                    Based on average mentor rate of {sym}{avgHourly}/hr (80% net coach share).
                  </p>
                </div>
                <label className="block space-y-1 text-xs">
                  <div className="flex justify-between font-medium">
                    <span>1:1 Coaching hours / week</span>
                    <span className="font-mono tabular-nums">{earnHours} hrs</span>
                  </div>
                  <input type="range" min={1} max={30} value={earnHours} onChange={(e) => setEarnHours(Number(e.target.value))} className="w-full accent-bhasha-primary" />
                </label>
                <label className="block space-y-1 text-xs">
                  <div className="flex justify-between font-medium">
                    <span>Group Speaking Circles / week</span>
                    <span className="font-mono tabular-nums">{earnGroups} circles</span>
                  </div>
                  <input type="range" min={0} max={10} value={earnGroups} onChange={(e) => setEarnGroups(Number(e.target.value))} className="w-full accent-bhasha-primary" />
                </label>
                <label className="block space-y-1 text-xs">
                  <div className="flex justify-between font-medium">
                    <span>Async Feedback Reviews / week</span>
                    <span className="font-mono tabular-nums">{earnReviews} reviews</span>
                  </div>
                  <input type="range" min={0} max={25} value={earnReviews} onChange={(e) => setEarnReviews(Number(e.target.value))} className="w-full accent-bhasha-primary" />
                </label>
              </div>
              <div className="lg:col-span-6 rounded-2xl border border-bhasha-primary/30 bg-bhasha-soft/50 dark:bg-surface-dark p-6 flex flex-col justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-bhasha-primary dark:text-bhasha-light">
                    Estimated Monthly Net Take-Home
                  </p>
                  <p className="font-display font-bold text-4xl font-mono tabular-nums text-ink-light dark:text-ink-dark">
                    {sym}{netMonthly.toLocaleString('en-US')}
                  </p>
                  <p className="text-xs text-muted-light dark:text-muted-dark font-mono tabular-nums">
                    Gross {sym}{totalGross.toLocaleString('en-US')} · Platform fee (20%) {sym}{(totalGross - netMonthly).toLocaleString('en-US')}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-surface-light dark:bg-canvas-dark border border-border-light dark:border-border-dark">
                    <p className="text-muted-light dark:text-muted-dark">1:1</p>
                    <p className="font-bold font-mono tabular-nums">{sym}{Math.round(gross1on1 * 0.8).toLocaleString('en-US')}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-surface-light dark:bg-canvas-dark border border-border-light dark:border-border-dark">
                    <p className="text-muted-light dark:text-muted-dark">Circles</p>
                    <p className="font-bold font-mono tabular-nums">{sym}{Math.round(grossGroup * 0.8).toLocaleString('en-US')}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-surface-light dark:bg-canvas-dark border border-border-light dark:border-border-dark">
                    <p className="text-muted-light dark:text-muted-dark">Reviews</p>
                    <p className="font-bold font-mono tabular-nums">{sym}{Math.round(grossReview * 0.8).toLocaleString('en-US')}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {COACH_EARNING_STREAMS.map((stream) => (
                <div key={stream.id} className="rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-ink-light dark:text-ink-dark">{stream.title}</span>
                    <span className="font-mono text-bhasha-primary dark:text-bhasha-light">{stream.netShareLabel}</span>
                  </div>
                  <p className="text-xs text-muted-light dark:text-muted-dark">{stream.summary}</p>
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {/* Prep Brief Booking Modal */}
      {bookingCoach && (
        <ModalFrame
          title={`Session Prep: ${bookingCoach.name}`}
          subtitle="Save your focus note locally. Live calendar booking is simulated in this web preview."
          onClose={() => setBookingCoach(null)}
        >
          <form onSubmit={handleConfirmBooking} className="space-y-4">
            <div className="text-xs text-muted-light dark:text-muted-dark">
              Rate: <strong className="text-ink-light dark:text-ink-dark">{currency === 'BDT' ? `৳${bookingCoach.bdtHourly}/hr` : `$${bookingCoach.usdHourly}/hr`}</strong> · Specialty: {bookingCoach.specialty}
            </div>
            <textarea
              value={prepNote}
              onChange={(e) => setPrepNote(e.target.value)}
              rows={3}
              placeholder="What do you want to practice in this 1:1 session?"
              className="w-full rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark px-3.5 py-2.5 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setBookingCoach(null)}
                className="px-4 py-2 rounded-lg border border-border-light dark:border-border-dark text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-bhasha-primary text-white text-xs font-semibold hover:bg-bhasha-dark cursor-pointer"
              >
                Save Prep Brief
              </button>
            </div>
          </form>
        </ModalFrame>
      )}
    </div>
  );
}
