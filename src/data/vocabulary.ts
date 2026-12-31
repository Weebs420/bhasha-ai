import { VocabularyEntry } from '../types';
import { ALL_VOCABULARY_ENTRIES } from './vocabularyFull';

export const VOCABULARY_ENTRIES: VocabularyEntry[] = ALL_VOCABULARY_ENTRIES;

export const CONTEXTUAL_EXPRESSIONS = [
  {
    id: 'exp_1',
    expression: 'Could you walk me through that?',
    category: 'Professional',
    registerLabel: 'Polite Formal',
    banglaExplanation: 'ব্যাপারটা আমাকে একটু ধাপে ধাপে বুঝিয়ে বলবেন?',
    exampleSentence: 'Before we ship the update, could you walk me through the timeline?',
  },
  {
    id: 'exp_2',
    expression: 'No worries, take your time.',
    category: 'Collocations',
    registerLabel: 'Warm Casual',
    banglaExplanation: 'চিন্তা নেই, নিজের মতো সময় নিন।',
    exampleSentence: 'No worries, take your time — send the draft whenever it feels ready.',
  },
  {
    id: 'exp_3',
    expression: "Let's circle back tomorrow.",
    category: 'Professional',
    registerLabel: 'Neutral Office',
    banglaExplanation: 'চলুন কাল আবার এই বিষয়ে কথা বলি।',
    exampleSentence: "We need one more number from finance, so let's circle back tomorrow.",
  },
  {
    id: 'exp_4',
    expression: 'I see where you are coming from.',
    category: 'Idioms',
    registerLabel: 'Respectful',
    banglaExplanation: 'আপনি কেন এমন ভাবছেন, আমি তা বুঝতে পারছি।',
    exampleSentence: 'I see where you are coming from, and I want to find a fair compromise.',
  },
  {
    id: 'exp_5',
    expression: 'To be completely honest with you...',
    category: 'Collocations',
    registerLabel: 'Candid',
    banglaExplanation: 'একদম সত্যি কথা বলতে গেলে...',
    exampleSentence: 'To be completely honest with you, the first draft felt a bit rushed.',
  },
  {
    id: 'exp_6',
    expression: 'That rings a bell.',
    category: 'Idioms',
    registerLabel: 'Casual',
    banglaExplanation: 'হ্যাঁ, কথাটা চেনা চেনা লাগছে।',
    exampleSentence: 'Her name rings a bell — did she attend the Dhaka summit last year?',
  },
  {
    id: 'exp_7',
    expression: 'প্যারা নাই, চিল! (No stress, just chill!)',
    category: 'Slang',
    registerLabel: 'Dhaka Gen Z',
    banglaExplanation: 'অযথা টেনশন নিয়ো না, সব ঠিক হয়ে যাবে — শুধু বন্ধুদের মাঝে ব্যবহৃত।',
    exampleSentence: 'Exam preparation is almost done — প্যারা নাই, চিল!',
  },
  {
    id: 'exp_8',
    expression: 'ভালা আছোনি? (Sylheti: Are you well?)',
    category: 'Regional',
    registerLabel: 'Sylheti Dialect',
    banglaExplanation: 'সিলেটি আঞ্চলিক কুশল বিনিময়; প্রমিত বাংলায়: কেমন আছেন?',
    exampleSentence: 'Assalamu alaikum, ভালা আছোনি? Long time no see!',
  },
  {
    id: 'exp_9',
    expression: 'মামা, জ্যামটা সেইরকম! (Traffic is unreal!)',
    category: 'Slang',
    registerLabel: 'Casual Dhaka',
    banglaExplanation: 'ঢাকায় বন্ধু বা রিকশাওয়ালার সাথে কথা বলার সময় প্রবল যানজট বোঝাতে ব্যবহৃত।',
    exampleSentence: 'I might be 10 minutes late — Farmgate traffic is wild today.',
  },
  {
    id: 'exp_10',
    expression: 'কী খবর, দারুণ চলছে! (Kolkata: What news, going great!)',
    category: 'Regional',
    registerLabel: 'West Bengal / Kolkata',
    banglaExplanation: 'পশ্চিমবঙ্গের সাধারণ আন্তরিক কুশল বিনিময় ও প্রশংসা।',
    exampleSentence: 'কী খবর, দারুণ চলছে আপনার নতুন প্রজেক্টটা!',
  },
];

export const CEFR_META: Record<string, { label: string; color: string }> = {
  A1: { label: 'Beginner', color: '#16A34A' },
  A2: { label: 'Elementary', color: '#1D44B8' },
  B1: { label: 'Intermediate', color: '#0284C7' },
  B2: { label: 'Upper-Intermediate', color: '#5B38C9' },
  C1: { label: 'Advanced', color: '#DB2777' },
  Saved: { label: 'Saved Words', color: '#153CB4' },
};
