import { PhrasebookEntry } from '../types';
import { ALL_PHRASEBOOK_ENTRIES } from './phrasebookFull';

export const PHRASEBOOK_ENTRIES: PhrasebookEntry[] = ALL_PHRASEBOOK_ENTRIES;

export const PHRASEBOOK_GROUPS = [
  {
    title: 'Core',
    items: [{ id: 'all', label: 'All' }],
  },
  {
    title: 'Style & Street',
    items: [
      { id: 'regional', label: 'Regional' },
      { id: 'slang', label: 'Slang' },
      { id: 'uncensored', label: 'Uncensored' },
      { id: 'genz', label: 'Gen Z' },
    ],
  },
  {
    title: 'Expression',
    items: [
      { id: 'idiom', label: 'Idiom' },
      { id: 'banglish', label: 'Banglish' },
      { id: 'filler', label: 'Fillers' },
      { id: 'interjection', label: 'Interjections' },
    ],
  },
] as const;

export const TONE_STORY_VIGNETTES: Record<
  'casual' | 'neutral' | 'formal',
  { title: string; setting: string; phrase: string; meaning: string; takeaway: string }
> = {
  casual: {
    title: 'Dhaka Adda with Friends',
    setting: 'Tea stall after class · Warm & playful',
    phrase: 'ভাই, আজকে অফিসে অনেক প্যারা গেছে। চিল করতে চাই!',
    meaning: 'Man, work was absolute chaos today. I just wanna unwind!',
    takeaway: 'Use ‘ভাই’, ‘প্যারা’, and ‘চিল’ with peers — never with elders or formal clients.',
  },
  neutral: {
    title: 'Everyday Work Check-In',
    setting: 'Slack or corridor · Clear & approachable',
    phrase: 'কাজটা manage করে নেব, কোনো চিন্তা নেই।',
    meaning: "I'll handle the task, no worries.",
    takeaway: 'Blending English loan verbs like ‘manage’ keeps speech modern without feeling stiff.',
  },
  formal: {
    title: 'Meeting Elders & Leadership',
    setting: 'Office or family gathering · Respectful ‘আপনি’',
    phrase: 'দেরি হওয়ার জন্য আন্তরিকভাবে দুঃখিত।',
    meaning: 'Please accept my sincere apologies for the delay.',
    takeaway: 'Switch pronouns to ‘আপনি’ and verbs to ‘-এন’ endings for immediate respect.',
  },
};
