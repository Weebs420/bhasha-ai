import { LANGUAGES, TargetLanguageCode, ToneId, TranslationResult } from '../types';
import { ALL_SEED_TRANSLATIONS } from './seedTranslationsFull';
import {
  MULTILINGUAL_CONCEPTS,
  REVERSE_TRANSLATIONS,
} from './translationExtrasFull';

interface SeedItem {
  matches: string[];
  casualEn: string;
  neutralEn: string;
  formalEn: string;
  literalEn: string;
  spanish: string;
  dialect: string;
  notes: string[];
}

const SEED_DATABASE: SeedItem[] = [
  {
    matches: [
      'ভাই, আজকে অফিসে অনেক প্যারা গেছে। চিল করতে চাই, চলো কোথাও ঘুরে আসি।',
      'আজকে অফিসে অনেক প্যারা গেছে',
      'অফিসে অনেক প্যারা গেছে',
    ],
    casualEn: "Man, work was absolute chaos today. I just wanna unwind, let's go grab a drink or hang out somewhere.",
    neutralEn: "Work was really hectic today. I need to unwind, let's go out somewhere.",
    formalEn: 'I experienced a substantial amount of stress at the office today. I would welcome an opportunity to relax.',
    literalEn: "Brother, today in office a lot of pressure has gone. Want to chill, come let's travel around somewhere.",
    spanish: 'Hermano, hoy fue un día muy estresante en el trabajo. Quiero relajarme, salgamos a algún lugar.',
    dialect: 'Dhaka Gen Z / Banglish',
    notes: [
      '‘প্যারা’ is modern Bangladeshi slang for tension, pressure, or a massive headache.',
      "‘ভাই’ used casually here acts like American 'man' or 'dude', not biological sibling.",
      "‘চিল করতে চাই’ blends the English loanword 'chill' with the Bangla verb 'করতে'.",
    ],
  },
  {
    matches: ['তুমি কাল আসবা, তাই না?', 'কাল আসবা, তাই না?', 'কাল আসবা তাই না'],
    casualEn: "You're coming tomorrow, right?",
    neutralEn: "You are coming tomorrow, aren't you?",
    formalEn: 'You will be arriving tomorrow, is that correct?',
    literalEn: 'You tomorrow will come, is it not?',
    spanish: '¿Vienes mañana, verdad?',
    dialect: 'Dhaka Cholito',
    notes: [
      "‘তাই না?’ is an emphatic tag question equivalent to American 'right?' or 'isn't it?'.",
      'Spoken standard uses the contracted future ‘আসবা’ instead of literary ‘আসিবে’.',
    ],
  },
  {
    matches: [
      'আমার জন্য একটু wait করো, আমি প্রায় চলে এসেছি।',
      'আমার জন্য একটু wait করো',
      'আমার জন্য অপেক্ষা করো',
    ],
    casualEn: "Hold on a sec for me, I'm pretty much there!",
    neutralEn: 'Wait a bit for me, I have almost arrived.',
    formalEn: 'Please wait a moment for me; I have nearly arrived.',
    literalEn: 'For me a little wait do, I almost having come have arrived.',
    spanish: 'Espérame un momento, ya casi llego.',
    dialect: 'Everyday Banglish',
    notes: [
      "Classic Banglish: English verb 'wait' paired with light verb 'করো'.",
      "‘প্রায় চলে এসেছি’ idiomatically means 'almost pulled up' or 'just around the corner'.",
    ],
  },
  {
    matches: ['পরীক্ষায় কোপ দিয়া আসছি!', 'পরীক্ষায় কোপ দিয়া আসছি', 'কোপ দিয়া আসছি'],
    casualEn: 'I totally aced that exam!',
    neutralEn: 'I did exceptionally well on the test!',
    formalEn: 'I performed exceedingly well on my examination.',
    literalEn: 'In the exam giving a lethal blow I have returned!',
    spanish: '¡Me fue increíble en el examen!',
    dialect: 'Dhaka Gen Z Slang',
    notes: [
      '‘কোপ দেওয়া’ literally means to strike with a machete, but among Gen Z it means knocking it out of the park or totally acing an exam.',
    ],
  },
  {
    matches: ['প্যারা নাই, চিল!', 'প্যারা নাই চিল', 'ধুর বাল! প্যারা নাই, চিল!'],
    casualEn: 'No sweat, just chill!',
    neutralEn: 'No problem at all, take it easy.',
    formalEn: 'There is no cause for concern, please remain at ease.',
    literalEn: 'Pressure there is not, chill!',
    spanish: 'Sin preocupaciones, ¡tranquilo!',
    dialect: 'Dhaka Youth Motto',
    notes: ['Dhaka youth motto popularized across social media meaning zero stress.'],
  },
  {
    matches: ['গানটা সেই ছিল!', 'সেই ছিল'],
    casualEn: 'That song was absolute fire!',
    neutralEn: 'That song was amazing!',
    formalEn: 'That musical piece was truly outstanding.',
    literalEn: 'The song that one was!',
    spanish: '¡Esa canción estuvo buenísima!',
    dialect: 'Dhaka Gen Z Slang',
    notes: ["‘সেই’ used as an adjective expresses highest praise, like American slang 'fire' or 'top tier'."],
  },
  {
    matches: ['ধুর বাল!', 'ধুর বাল', 'ধুর বাল ভালো লাগে না'],
    casualEn: "Fuck this shit, I'm so over it!",
    neutralEn: "Damn it, I'm sick and tired of this.",
    formalEn: 'This situation is exceedingly exasperating.',
    literalEn: 'Dhur pubic hair, good it does not feel!',
    spanish: '¡Al diablo con esta mierda!',
    dialect: 'Uncensored Street Speech',
    notes: [
      "‘বাল’ in colloquial Dhaka street slang functions identically to 'fuck', 'shit', or 'crap'.",
      'Uncensored translation preserving the authentic emotional exasperation of raw street speech.',
    ],
  },
  {
    matches: ['কী বাল করছো?', 'কি বাল করছো?', 'কী বাল করছো ভাই?', 'কী বাল করছিস?'],
    casualEn: 'What the fuck are you doing?',
    neutralEn: 'What on earth are you doing?',
    formalEn: 'What is the purpose of your current activity?',
    literalEn: 'What hair are you doing?',
    spanish: '¿Qué mierda estás haciendo?',
    dialect: 'Uncensored Street Speech',
    notes: ['Colloquial vulgar questioning used among peers when someone is acting foolishly or wasting time.'],
  },
  {
    matches: ['কেমন আছেন?', 'কেমন আছেন'],
    casualEn: "How's everything going with you?",
    neutralEn: 'How are you doing?',
    formalEn: 'How do you do? I trust you are well.',
    literalEn: 'How are (you, formal)?',
    spanish: '¿Cómo está usted?',
    dialect: 'Formal Cholito (আপনি)',
    notes: ['‘আছেন’ is the honorific verb form reserved for elders or formal acquaintances.'],
  },
  {
    matches: ['কেমন আছো?', 'কেমন আছিস?'],
    casualEn: "What's good? How you holding up?",
    neutralEn: 'How are you?',
    formalEn: 'How are you doing today?',
    literalEn: 'How are (you, informal)?',
    spanish: '¿Cómo estás?',
    dialect: 'Informal Cholito (তুমি/তুই)',
    notes: ['‘আছো’ is informal for friends; ‘আছিস’ is intimate for close peers or siblings.'],
  },
  {
    matches: ['দেরি হওয়ার জন্য দুঃখিত।', 'দেরি হওয়ার জন্য দুঃখিত', 'দেরির জন্য সরি'],
    casualEn: 'My bad for being late!',
    neutralEn: 'Sorry for running late.',
    formalEn: 'Please accept my apologies for the delay.',
    literalEn: 'For becoming late, sorry.',
    spanish: 'Disculpa la tardanza.',
    dialect: 'Standard Polite Bangla',
    notes: ["‘দুঃখিত’ is standard courteous apology; in casual speech 'sorry' is very common."],
  },
  {
    matches: ['অনেক ধন্যবাদ!', 'অনেক ধন্যবাদ', 'থ্যাংক ইউ'],
    casualEn: 'Thanks a million!',
    neutralEn: 'Thank you very much!',
    formalEn: 'Thank you sincerely for your assistance.',
    literalEn: 'A lot of thanks!',
    spanish: '¡Muchas gracias!',
    dialect: 'Standard Bangla',
    notes: ["American English naturally uses conversational amplifiers like 'a bunch' or 'a million' for warmth."],
  },
  {
    matches: ['how are you doing today?', 'how are you?'],
    casualEn: 'কেমন আছো? সব ঠিকঠাক?',
    neutralEn: 'আজকে কেমন আছেন?',
    formalEn: 'আজ আপনার দিনটি কেমন কাটছে?',
    literalEn: 'তুমি আজ কেমন করছ?',
    spanish: '¿Cómo estás hoy?',
    dialect: 'Standard American',
    notes: ['Switches cleanly between ‘তুমি’ (Casual) and ‘আপনি’ (Neutral/Formal) depending on your selected tone.'],
  },
  {
    matches: ['¿cómo estás? muchas gracias.', 'muchas gracias'],
    casualEn: 'কেমন আছো? অনেক ধন্যবাদ!',
    neutralEn: 'কেমন আছেন? অসংখ্য ধন্যবাদ।',
    formalEn: 'আপনি কেমন আছেন? আপনার প্রতি আন্তরিক কৃতজ্ঞতা।',
    literalEn: 'তুমি কেমন আছো? অনেকগুলো ধন্যবাদ।',
    spanish: '¿Cómo estás? Muchas gracias.',
    dialect: 'Standard Spanish',
    notes: ['Spanish uses ‘estás’ for informal peers and ‘está’ for formal respect.'],
  },
  {
    matches: ['bonjour ! comment ça va ?', 'bonjour'],
    casualEn: 'হাই! কেমন চলছে সব?',
    neutralEn: 'নমস্কার/হ্যালো! আপনি কেমন আছেন?',
    formalEn: 'সুপ্রভাত! আশা করি আপনি সুস্থ ও ভালো আছেন।',
    literalEn: 'শুভ দিন! এটি কেমন যাচ্ছে?',
    spanish: '¡Hola! ¿Cómo estás?',
    dialect: 'Everyday French',
    notes: ["‘Comment ça va ?’ is casual/neutral; use ‘Comment allez-vous ?’ in formal settings."],
  },
  {
    matches: ['おはようございます！お元気ですか？', 'おはようございます'],
    casualEn: 'গুড মর্নিং! কেমন আছো?',
    neutralEn: 'সুপ্রভাত! কেমন আছেন?',
    formalEn: 'সুপ্রভাত! আপনার শরীর-স্বাস্থ্য কেমন আছে?',
    literalEn: 'সকাল ভালো! আপনি কি সুস্থ?',
    spanish: '¡Buenos días! ¿Cómo estás?',
    dialect: 'Polite Japanese (Desu/Masu)',
    notes: ['‘おはようございます’ is the polite morning greeting used with colleagues and strangers.'],
  },
];

export function detectLanguageCode(text: string): TargetLanguageCode {
  if (/[\u0980-\u09FF]/.test(text)) return 'bn';
  if (/[\u0600-\u06FF]/.test(text)) return 'ar';
  if (/[\u0900-\u097F]/.test(text)) return 'hi';
  if (/[\u3040-\u30FF\u31F0-\u31FF]/.test(text)) return 'ja';
  if (/[\uAC00-\uD7AF]/.test(text)) return 'ko';
  if (/[\u4E00-\u9FFF]/.test(text)) return 'zh';
  if (/[\u0400-\u04FF]/.test(text)) return 'ru';
  if (/[¿¡ñáéíóú]/i.test(text)) return 'es';
  if (/[éèêëàâçôûù]/i.test(text)) return 'fr';
  if (/[äöüß]/i.test(text)) return 'de';
  return 'en-US';
}

export function translateLocally(
  text: string,
  sourceLanguage: TargetLanguageCode,
  targetLanguage: TargetLanguageCode,
  tone: ToneId
): TranslationResult | null {
  const normalized = text.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!normalized) return null;

  const detectedCode = sourceLanguage === 'auto' ? detectLanguageCode(text) : sourceLanguage;
  const detectedLangObj = LANGUAGES.find((l) => l.code === detectedCode);

  const combinedDatabase: SeedItem[] = [...SEED_DATABASE, ...ALL_SEED_TRANSLATIONS];
  const match = combinedDatabase.find((item) =>
    item.matches.some((m) => {
      const lm = m.toLowerCase();
      return lm === normalized || normalized.includes(lm) || lm.includes(normalized);
    })
  );

  if (match) {
    const resolvedText =
      targetLanguage === 'es'
        ? match.spanish
        : tone === 'casual'
        ? match.casualEn
        : tone === 'formal'
        ? match.formalEn
        : match.neutralEn;

    return {
      originalText: text.trim(),
      translation: resolvedText,
      literal: match.literalEn,
      sourceLanguage: detectedCode,
      targetLanguage,
      tone,
      notes: match.notes,
      isGeminiPowered: false,
      detectedDialect: match.dialect,
      detectedSourceLanguage: sourceLanguage === 'auto' ? detectedLangObj?.displayName : undefined,
      engineVersion: 'Offline Pack v2.4',
    };
  }

  // Reverse English/Spanish -> Bangla lookup
  if (targetLanguage === 'bn') {
    const rev = REVERSE_TRANSLATIONS.find((item) =>
      item.keywords.some((k) => normalized.includes(k.toLowerCase()))
    );
    if (rev) {
      return {
        originalText: text.trim(),
        translation: tone === 'casual' ? rev.casual : tone === 'formal' ? rev.formal : rev.neutral,
        literal: `Translated from ${detectedLangObj?.displayName ?? sourceLanguage}: "${text.trim()}"`,
        sourceLanguage: detectedCode,
        targetLanguage: 'bn',
        tone,
        pronunciation: rev.pronunciation,
        notes: [rev.note],
        isGeminiPowered: false,
        detectedDialect:
          tone === 'casual'
            ? 'Spoken Bangla (তুই / Friend)'
            : tone === 'formal'
            ? 'Polite Bangla (আপনি / Formal)'
            : 'Spoken Bangla (তুমি / Everyday)',
        detectedSourceLanguage: sourceLanguage === 'auto' ? detectedLangObj?.displayName : undefined,
        engineVersion: 'Offline Dictionary v2.1',
      };
    }
  }

  // Multilingual concept lookup across all 16 languages
  const concept = MULTILINGUAL_CONCEPTS.find((c) =>
    c.triggers.some((t) => normalized.includes(t.toLowerCase()))
  );
  if (concept) {
    const entry = concept.byLang[targetLanguage];
    if (entry) {
      const resolved =
        typeof entry === 'string'
          ? entry
          : tone === 'casual' || tone === 'formal'
          ? entry.alt
          : entry.default;
      return {
        originalText: text.trim(),
        translation: resolved,
        literal: concept.literal,
        sourceLanguage: detectedCode,
        targetLanguage,
        tone,
        notes: [concept.note],
        isGeminiPowered: false,
        detectedSourceLanguage: sourceLanguage === 'auto' ? detectedLangObj?.displayName : undefined,
        engineVersion: 'Offline Pack v2.4',
      };
    }
  }

  return null;
}

export const SAMPLE_PHRASE_CATEGORIES = [
  {
    title: 'Multilingual Samples',
    entries: [
      { phrase: 'How are you doing today?', lang: 'en-US' as TargetLanguageCode },
      { phrase: '¿Cómo estás? Muchas gracias.', lang: 'es' as TargetLanguageCode },
      { phrase: 'مرحبا، كيف حالك؟ شكراً جزيلاً', lang: 'ar' as TargetLanguageCode },
      { phrase: 'आप कैसे हैं? धन्यवाद!', lang: 'hi' as TargetLanguageCode },
      { phrase: 'Bonjour ! Comment ça va ?', lang: 'fr' as TargetLanguageCode },
      { phrase: 'おはようございます！お元気ですか？', lang: 'ja' as TargetLanguageCode },
    ],
  },
  {
    title: 'Bangla Raw & Slang',
    entries: [
      { phrase: 'ধুর বাল! প্যারা নাই, চিল!', lang: 'bn' as TargetLanguageCode },
      { phrase: 'কী বাল করছো ভাই?', lang: 'bn' as TargetLanguageCode },
      { phrase: 'বেশি চোদাস না, কাজ কর।', lang: 'bn' as TargetLanguageCode },
    ],
  },
  {
    title: 'Everyday & Gen Z Bangla',
    entries: [
      { phrase: 'ভাই, আজকে অফিসে অনেক প্যারা গেছে। চিল করতে চাই, চলো কোথাও ঘুরে আসি।', lang: 'bn' as TargetLanguageCode },
      { phrase: 'পরীক্ষায় একবারে কোপ দিয়া আসছি!', lang: 'bn' as TargetLanguageCode },
      { phrase: 'আমার জন্য একটু wait করো, আমি প্রায় চলে এসেছি।', lang: 'bn' as TargetLanguageCode },
    ],
  },
];
