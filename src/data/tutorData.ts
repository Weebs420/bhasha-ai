import { OfflineLanguagePack, TutorPersona, UserPersona } from '../types';
import { ALL_OFFLINE_PACKS } from './offlinePacksFull';
import { ALL_USER_PERSONAS } from './personasFull';

export const BUILT_IN_TUTOR_PERSONAS: TutorPersona[] = [
  {
    id: 'conversation',
    name: 'Warm Conversation Partner',
    roleDescription: 'Friendly daily speaking buddy for natural flow and confidence',
    teachingStyle:
      'Keep replies encouraging and conversational. Model natural phrasing first, then share 1-2 gentle corrections with brief Bangla support when helpful.',
  },
  {
    id: 'exam_coach',
    name: 'Strict Exam Coach',
    roleDescription: 'Structured IELTS / JLPT / Goethe / DELF preparation specialist',
    teachingStyle:
      'Be crisp, objective, and criteria-driven. Give clear band-style feedback, highlight exact grammar or register slips, and set one short retry challenge.',
  },
  {
    id: 'workplace_mentor',
    name: 'Concise Workplace Mentor',
    roleDescription: 'Executive mentor for interviews, emails, and client calls',
    teachingStyle:
      'Keep answers crisp and high-signal. Rewrite stiff phrasing into polished professional alternatives and explain tone/politeness stakes.',
  },
  {
    id: 'grammar_guide',
    name: 'Patient Grammar Guide',
    roleDescription: 'Calm step-by-step explainer comparing patterns with Bangla',
    teachingStyle:
      'Break down tricky grammar, cases, particles, or tones using small Bangla-friendly comparisons. Praise effort and check understanding with one mini prompt.',
  },
  {
    id: 'travel_buddy',
    name: 'Cultural Travel Buddy',
    roleDescription: 'Street-smart companion for airports, cafes, and local etiquette',
    teachingStyle:
      'Focus on practical spoken phrases, phonetic hints, and polite local customs. Keep energy upbeat and realistic for real-world travel.',
  },
];

export const TUTOR_STARTER_PROMPTS = (language: string, skill: string): string[] => {
  switch (skill) {
    case 'Listening':
      return [
        `Give me a short ${language} dialogue and ask 2 comprehension questions.`,
        `What fast-speech contractions should I listen for in ${language}?`,
      ];
    case 'Reading':
      return [
        `Share a 3-sentence ${language} paragraph and explain any idioms.`,
        `Help me read a polite ${language} email and summarize the tone.`,
      ];
    case 'Writing':
      return [
        `Correct this email opener in ${language}: "I want ask you about tomorrow meeting."`,
        `Help me write a polite thank-you note in ${language} after an interview.`,
      ];
    default:
      return [
        `Roleplay ordering coffee in ${language} with me.`,
        `Ask me 3 beginner questions in ${language} and correct my replies.`,
        `How do I introduce myself politely in ${language} for a job interview?`,
      ];
  }
};

export const TUTOR_SPONSOR_ADS = [
  {
    id: 'sponsor_human_mentors',
    sponsorName: 'Bhasha Live Mentors',
    headline: 'Want live speaking feedback from a human tutor?',
    body: 'Practice free with AI Tutor every day, or book a verified 1:1 mentor in Coach for real accountability.',
    ctaLabel: 'Explore Mentors',
    target: 'mentors' as const,
  },
  {
    id: 'sponsor_study_abroad',
    sponsorName: 'Global Pathways Hub',
    headline: 'Preparing for Japan, Germany, or IELTS?',
    body: 'Sponsored placements help keep AI Tutor accessible across all 7 coaching languages.',
    ctaLabel: 'View Plans',
    target: 'plans' as const,
  },
];

export const OFFLINE_PACKS: OfflineLanguagePack[] = ALL_OFFLINE_PACKS;

export const URGENT_SOS_PHRASES = [
  { category: 'Medical', bangla: 'আমার জরুরি ডাক্তার দরকার!', english: 'I need a doctor urgently!', pronunciation: 'Amar joruri daktar dorkar!' },
  { category: 'Medical', bangla: 'নিকটতম হাসপাতাল কোথায়?', english: 'Where is the nearest hospital?', pronunciation: 'Nikototomo hashpatal kothay?' },
  { category: 'Safety', bangla: 'দয়া করে পুলিশ ডাকুন।', english: 'Please call the police.', pronunciation: 'Doya kore pulish dakun.' },
  { category: 'Transit', bangla: 'আমাকে বিমানবন্দরে যেতে হবে।', english: 'I need to get to the airport.', pronunciation: 'Amake bimanbondore jete hobe.' },
  { category: 'Transit', bangla: 'এখানে নামিয়ে দিন, প্লিজ।', english: 'Please drop me off here.', pronunciation: 'Ekhane namiye din, please.' },
  { category: 'Communication', bangla: 'আমি বাংলা খুব কম বুঝি, ধীরে বলুন।', english: 'I understand very little Bangla, please speak slowly.', pronunciation: 'Ami Bangla khub kom bujhi, dhire bolun.' },
];

export const LEARNER_USER_PERSONAS: UserPersona[] = ALL_USER_PERSONAS;
