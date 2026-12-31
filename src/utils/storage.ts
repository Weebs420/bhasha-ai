import {
  FlashcardProgress,
  FlashcardRating,
  TargetLanguageCode,
  LANGUAGES,
} from '../types';

export function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota / privacy mode errors
  }
}

export const DAY_MS = 24 * 60 * 60 * 1000;

export function computeFlashcardProgress(
  previous: FlashcardProgress | undefined,
  wordId: number,
  rating: FlashcardRating,
  nowMs: number = Date.now()
): FlashcardProgress {
  const prevEase = previous?.easeFactor ?? 2.5;
  const prevReps = previous?.repetitions ?? 0;
  const prevInterval = previous?.intervalDays ?? 0;

  let nextReps = 0;
  let nextIntervalDays = 1;
  let nextEase = prevEase;
  let nextReviewEpochMs = nowMs + DAY_MS;

  if (rating === 'AGAIN') {
    nextReps = 0;
    nextIntervalDays = 0;
    nextEase = Math.max(1.3, prevEase - 0.2);
    nextReviewEpochMs = nowMs + 10 * 60 * 1000; // 10 minutes
  } else if (rating === 'HARD') {
    nextReps = prevReps === 0 ? 1 : prevReps + 1;
    nextIntervalDays = prevReps === 0 ? 1 : Math.max(2, Math.round(prevInterval * 1.2));
    nextEase = Math.max(1.3, prevEase - 0.15);
    nextReviewEpochMs = nowMs + nextIntervalDays * DAY_MS;
  } else if (rating === 'GOOD') {
    if (prevReps === 0) {
      nextIntervalDays = 1;
    } else if (prevReps === 1) {
      nextIntervalDays = 6;
    } else {
      nextIntervalDays = Math.max(1, Math.round(prevInterval * prevEase));
    }
    nextReps = prevReps + 1;
    nextEase = prevEase;
    nextReviewEpochMs = nowMs + nextIntervalDays * DAY_MS;
  } else {
    // EASY
    if (prevReps === 0) {
      nextIntervalDays = 4;
    } else if (prevReps === 1) {
      nextIntervalDays = 10;
    } else {
      nextIntervalDays = Math.max(4, Math.round(prevInterval * prevEase * 1.3));
    }
    nextReps = prevReps + 1;
    nextEase = Math.min(3.0, prevEase + 0.15);
    nextReviewEpochMs = nowMs + nextIntervalDays * DAY_MS;
  }

  return {
    wordId,
    repetitions: nextReps,
    intervalDays: nextIntervalDays,
    easeFactor: Number(nextEase.toFixed(2)),
    nextReviewEpochMs,
    lastReviewedEpochMs: nowMs,
    lastRating: rating,
  };
}

export function previewNextIntervalLabel(
  previous: FlashcardProgress | undefined,
  rating: FlashcardRating
): string {
  if (rating === 'AGAIN') return '10m';
  const simulated = computeFlashcardProgress(previous, previous?.wordId ?? 0, rating, 0);
  const days = simulated.intervalDays;
  if (days < 1) return '10m';
  if (days === 1) return '1d';
  if (days < 30) return `${days}d`;
  const months = Math.round(days / 30);
  return `${months}mo`;
}

export function getSpeechLocale(code: TargetLanguageCode | string): string {
  const found = LANGUAGES.find((l) => l.code === code);
  if (found) return found.speechLocale;
  if (code.startsWith('en')) return 'en-US';
  return 'bn-BD';
}

export function speakText(
  text: string,
  locale: string = 'en-US',
  rate: number = 1.0,
  onEnd?: () => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.rate = rate;
    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    if (onEnd) onEnd();
    return false;
  }
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

export function supportsDictation(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function startDictation(
  locale: string,
  onResult: (transcript: string) => void,
  onDone: () => void
): (() => void) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!Ctor) return null;

  try {
    const recognition = new Ctor();
    recognition.lang = locale;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const first = event.results?.[0]?.[0]?.transcript;
      if (first) onResult(first);
    };
    recognition.onerror = () => onDone();
    recognition.onend = () => onDone();
    recognition.start();
    return () => {
      try {
        recognition.stop();
      } catch {
        // Ignore
      }
    };
  } catch {
    onDone();
    return null;
  }
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.focus();
    el.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

export function formatRelativeTime(timestamp: number): string {
  const diffMs = Math.max(0, Date.now() - timestamp);
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString();
}
