import React, { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { ModalFrame } from './TranslatorModals';
import {
  LearnerOnboardingState,
  PLACEMENT_QUESTIONS,
} from '../data/productBlueprint';

const TARGET_LANGS = ['English', 'Spanish', 'Portuguese', 'French', 'German', 'Chinese', 'Japanese'];
const GOALS = ['University & IELTS', 'Remote Workplace & Tech', 'Daily Confidence', 'Travel & Family'];
const MINUTES = [10, 15, 25, 40];
const COMFORT = ['Just starting (A1–A2)', 'Understand well, hesitate speaking (B1–B2)', 'Refine nuance & register (C1+)'];

interface OnboardingModalProps {
  initial: LearnerOnboardingState | null;
  onSave: (state: LearnerOnboardingState) => void;
  onClose: () => void;
}

export function OnboardingModal({ initial, onSave, onClose }: OnboardingModalProps) {
  const [step, setStep] = useState<'prefs' | 'placement'>('prefs');
  const [targetLanguage, setTargetLanguage] = useState(initial?.targetLanguage ?? 'English');
  const [goal, setGoal] = useState(initial?.goal ?? GOALS[0]);
  const [dailyMinutes, setDailyMinutes] = useState(initial?.dailyMinutes ?? 15);
  const [comfortLevel, setComfortLevel] = useState(initial?.comfortLevel ?? COMFORT[1]);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const handleFinish = () => {
    const score = PLACEMENT_QUESTIONS.filter((q) => answers[q.id] === q.correctIndex).length;
    onSave({
      completed: true,
      targetLanguage,
      goal,
      dailyMinutes,
      comfortLevel,
      placementScore: score,
    });
    onClose();
  };

  return (
    <ModalFrame
      title="Onboarding & Placement Check"
      subtitle="4 quick preferences + 3 offline placement questions to adapt Today's Learning Plan."
      onClose={onClose}
    >
      {step === 'prefs' ? (
        <div className="space-y-4">
          <label className="block space-y-1.5 text-sm">
            <span className="text-xs font-semibold text-muted-light dark:text-muted-dark">
              1. Primary target language
            </span>
            <select
              value={targetLanguage}
              onChange={(e) => setTargetLanguage(e.target.value)}
              className="w-full h-10 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark px-3 text-sm"
            >
              {TARGET_LANGS.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </label>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-muted-light dark:text-muted-dark">
              2. Main communication goal
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {GOALS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGoal(g)}
                  className={`px-3 py-2 rounded-xl border text-xs font-semibold text-left cursor-pointer ${
                    goal === g
                      ? 'border-bhasha-primary bg-bhasha-soft dark:bg-bhasha-primary/20 text-bhasha-primary dark:text-bhasha-light'
                      : 'border-border-light dark:border-border-dark text-ink-light dark:text-ink-dark'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-muted-light dark:text-muted-dark">
              3. Daily study time
            </span>
            <div className="flex flex-wrap gap-2">
              {MINUTES.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setDailyMinutes(m)}
                  className={`px-4 py-2 rounded-xl border text-xs font-semibold font-mono cursor-pointer ${
                    dailyMinutes === m
                      ? 'border-bhasha-primary bg-bhasha-primary text-white'
                      : 'border-border-light dark:border-border-dark text-ink-light dark:text-ink-dark'
                  }`}
                >
                  {m} min/day
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-muted-light dark:text-muted-dark">
              4. Current speaking comfort
            </span>
            <div className="space-y-1.5">
              {COMFORT.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setComfortLevel(c)}
                  className={`w-full px-3 py-2 rounded-xl border text-xs font-medium text-left cursor-pointer ${
                    comfortLevel === c
                      ? 'border-bhasha-primary bg-bhasha-soft dark:bg-bhasha-primary/20 text-bhasha-primary dark:text-bhasha-light'
                      : 'border-border-light dark:border-border-dark text-ink-light dark:text-ink-dark'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => setStep('placement')}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark cursor-pointer"
            >
              <span>Next: 3-Question Check</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {PLACEMENT_QUESTIONS.map((q, idx) => (
            <div
              key={q.id}
              className="p-4 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/50 dark:bg-canvas-dark/50 space-y-2"
            >
              <p className="text-xs font-semibold text-ink-light dark:text-ink-dark">
                {idx + 1}. {q.prompt}
              </p>
              <div className="space-y-1.5">
                {q.options.map((opt, oIdx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                    className={`w-full text-left px-3 py-2 rounded-lg border text-xs cursor-pointer ${
                      answers[q.id] === oIdx
                        ? 'border-bhasha-primary bg-bhasha-soft dark:bg-bhasha-primary/20 font-semibold text-bhasha-primary dark:text-bhasha-light'
                        : 'border-border-light dark:border-border-dark text-ink-light dark:text-ink-dark'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep('prefs')}
              className="text-xs font-semibold text-muted-light dark:text-muted-dark cursor-pointer"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleFinish}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-bhasha-primary text-white text-sm font-semibold hover:bg-bhasha-dark cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Save My Plan</span>
            </button>
          </div>
        </div>
      )}
    </ModalFrame>
  );
}
