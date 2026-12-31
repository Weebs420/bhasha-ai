import { TargetLanguageCode } from '../types';

export interface FullOfflinePackPhrase {
  source: string;
  bangla: string;
  target: string;
  pronunciation: string;
  literal: string;
  note: string;
}

export interface FullOfflineLanguagePack {
  code: TargetLanguageCode;
  name: string;
  flag: string;
  version: string;
  sizeLabel: string;
  phraseCount: number;
  samplePhrases: FullOfflinePackPhrase[];
}

export interface RegionalDialectPhraseItem {
  phrase: string;
  pronunciation: string;
  standardBangla: string;
  english: string;
  note: string;
}

export interface RegionalDialectPackItem {
  id: string;
  regionTitle: string;
  flagBadge: string;
  version: string;
  sizeLabel: string;
  summary: string;
  phrases: RegionalDialectPhraseItem[];
}

export const ALL_OFFLINE_PACKS: FullOfflineLanguagePack[] = [
  {
    "code": "bn",
    "name": "Bangla",
    "flag": "🇧🇩",
    "version": "v2.4",
    "sizeLabel": "14.2 MB",
    "phraseCount": 1250,
    "samplePhrases": [
      {
        "source": "I need help",
        "bangla": "আমার একটু সাহায্য দরকার",
        "target": "আমার একটু সাহায্য দরকার",
        "pronunciation": "Amar ektu shahajjo dorkar",
        "literal": "My little help needed",
        "note": "Core Dhaka/Kolkata spoken assistance phrase"
      },
      {
        "source": "Where is the station?",
        "bangla": "স্টেশনটা কোথায়?",
        "target": "স্টেশনটা কোথায়?",
        "pronunciation": "Station-ta kothay?",
        "literal": "Station-the where?",
        "note": "Everyday transit question"
      }
    ]
  },
  {
    "code": "en-US",
    "name": "English (US)",
    "flag": "🇺🇸",
    "version": "v2.4",
    "sizeLabel": "12.8 MB",
    "phraseCount": 1400,
    "samplePhrases": [
      {
        "source": "দাম কত?",
        "bangla": "দাম কত?",
        "target": "How much does this cost?",
        "pronunciation": "Haw mach daz dis kost?",
        "literal": "Price how much?",
        "note": "Everyday market inquiry"
      },
      {
        "source": "একটু অপেক্ষা করুন",
        "bangla": "একটু অপেক্ষা করুন",
        "target": "Please hold on for a moment.",
        "pronunciation": "Pliz hold on for a moment",
        "literal": "A little wait do",
        "note": "Polite American phrasing"
      }
    ]
  },
  {
    "code": "en-GB",
    "name": "English (UK)",
    "flag": "🇬🇧",
    "version": "v2.1",
    "sizeLabel": "11.6 MB",
    "phraseCount": 1100,
    "samplePhrases": [
      {
        "source": "ধন্যবাদ",
        "bangla": "ধন্যবাদ",
        "target": "Cheers, thank you kindly!",
        "pronunciation": "Chiyarz, thank yu kaindli",
        "literal": "Thanks!",
        "note": "Natural British gratitude"
      },
      {
        "source": "আমি পথ হারিয়ে ফেলেছি",
        "bangla": "আমি পথ হারিয়ে ফেলেছি",
        "target": "Excuse me, I seem to have lost my way.",
        "pronunciation": "Ikskyuz mi...",
        "literal": "I way lost have",
        "note": "Polite UK street navigation"
      }
    ]
  },
  {
    "code": "ar",
    "name": "Arabic",
    "flag": "🇸🇦",
    "version": "v2.0",
    "sizeLabel": "16.4 MB",
    "phraseCount": 860,
    "samplePhrases": [
      {
        "source": "shipment confirmed",
        "bangla": "শিপমেন্ট নিশ্চিত হয়েছে",
        "target": "تم تأكيد موعد الشحن بنجاح",
        "pronunciation": "Tam ta'kid maw'id ash-shahn bi-najah",
        "literal": "Shipment schedule confirmed",
        "note": "Trade & GCC merchant pack"
      },
      {
        "source": "peace be upon you",
        "bangla": "আপনার উপর শান্তি বর্ষিত হোক",
        "target": "السلام عليكم ورحمة الله",
        "pronunciation": "As-salamu alaykum wa rahmatullah",
        "literal": "Peace upon you",
        "note": "Courteous Arabic greeting"
      },
      {
        "source": "how much",
        "bangla": "দাম কত",
        "target": "بكم هذا من فضلك؟",
        "pronunciation": "Bikam hadha min fadlik?",
        "literal": "With how much this?",
        "note": "Polite shopping inquiry"
      }
    ]
  },
  {
    "code": "es",
    "name": "Spanish",
    "flag": "🇪🇸",
    "version": "v2.2",
    "sizeLabel": "13.5 MB",
    "phraseCount": 920,
    "samplePhrases": [
      {
        "source": "invoice ready",
        "bangla": "ইনভয়েস প্রস্তুত আছে",
        "target": "La factura está lista para revisar.",
        "pronunciation": "La fak-tu-ra es-ta lis-ta",
        "literal": "The invoice is ready",
        "note": "Cross-border trade confirmation"
      },
      {
        "source": "where is the airport",
        "bangla": "বিমানবন্দর কোথায়",
        "target": "¿Dónde está el aeropuerto?",
        "pronunciation": "Don-de es-ta el a-e-ro-puer-to",
        "literal": "Where is the airport?",
        "note": "Travel essentials"
      },
      {
        "source": "nice to meet you",
        "bangla": "আপনার সাথে দেখা হয়ে ভালো লাগলো",
        "target": "Mucho gusto en conocerte.",
        "pronunciation": "Mu-cho gus-to",
        "literal": "Much pleasure",
        "note": "Warm introduction"
      }
    ]
  },
  {
    "code": "hi",
    "name": "Hindi",
    "flag": "🇮🇳",
    "version": "v2.1",
    "sizeLabel": "15.1 MB",
    "phraseCount": 980,
    "samplePhrases": [
      {
        "source": "no problem",
        "bangla": "কোনো সমস্যা নেই",
        "target": "कोई बात नहीं, सब ठीक है।",
        "pronunciation": "Koi baat nahi, sab theek hai",
        "literal": "No matter, all fine",
        "note": "Everyday Hindi reassurance"
      },
      {
        "source": "see you soon",
        "bangla": "শীঘ্রই দেখা হবে",
        "target": "जल्दी मिलते हैं!",
        "pronunciation": "Jaldi milte hain",
        "literal": "Soon we meet",
        "note": "Warm farewell"
      }
    ]
  },
  {
    "code": "fr",
    "name": "French",
    "flag": "🇫🇷",
    "version": "v1.9",
    "sizeLabel": "12.9 MB",
    "phraseCount": 810,
    "samplePhrases": [
      {
        "source": "excuse me",
        "bangla": "মাফ করবেন",
        "target": "Excusez-moi, s'il vous plaît.",
        "pronunciation": "Eks-kyu-ze mwa",
        "literal": "Excuse me please",
        "note": "Polite French opener"
      },
      {
        "source": "i would like water",
        "bangla": "আমি একটু পানি চাই",
        "target": "Je voudrais de l'eau, s'il vous plaît.",
        "pronunciation": "Zhe vu-dre de lo",
        "literal": "I would like some water",
        "note": "Dining phrase"
      }
    ]
  },
  {
    "code": "de",
    "name": "German",
    "flag": "🇩🇪",
    "version": "v1.8",
    "sizeLabel": "13.1 MB",
    "phraseCount": 780,
    "samplePhrases": [
      {
        "source": "can you help me",
        "bangla": "আপনি কি আমাকে সাহায্য করতে পারবেন",
        "target": "Können Sie mir bitte helfen?",
        "pronunciation": "Koe-nen zi mir bi-te hel-fen",
        "literal": "Can you me please help?",
        "note": "Formal German request"
      }
    ]
  },
  {
    "code": "ja",
    "name": "Japanese",
    "flag": "🇯🇵",
    "version": "v2.0",
    "sizeLabel": "17.0 MB",
    "phraseCount": 840,
    "samplePhrases": [
      {
        "source": "excuse me",
        "bangla": "মাফ করবেন",
        "target": "すみません。",
        "pronunciation": "Su-mi-ma-sen",
        "literal": "Excuse me / Sorry",
        "note": "Essential polite Japanese"
      },
      {
        "source": "delicious",
        "bangla": "খুব মজা হয়েছে",
        "target": "とても美味しいです！",
        "pronunciation": "To-te-mo oi-shii desu",
        "literal": "Very delicious is",
        "note": "Food & hospitality"
      }
    ]
  },
  {
    "code": "ur",
    "name": "Urdu",
    "flag": "🇵🇰",
    "version": "v1.8",
    "sizeLabel": "13.8 MB",
    "phraseCount": 740,
    "samplePhrases": [
      {
        "source": "everything is fine",
        "bangla": "সব ঠিক আছে",
        "target": "سب خیریت ہے، کوئی بات نہیں۔",
        "pronunciation": "Sab khairiyat hai",
        "literal": "All wellbeing is",
        "note": "Everyday Urdu comfort"
      }
    ]
  },
  {
    "code": "zh",
    "name": "Chinese",
    "flag": "🇨🇳",
    "version": "v1.9",
    "sizeLabel": "18.2 MB",
    "phraseCount": 820,
    "samplePhrases": [
      {
        "source": "check the order",
        "bangla": "অর্ডারটি চেক করুন",
        "target": "请帮我确认一下订单。",
        "pronunciation": "Qing bang wo que-ren yi-xia ding-dan",
        "literal": "Please help me confirm order",
        "note": "Supplier & trade pack"
      }
    ]
  },
  {
    "code": "ko",
    "name": "Korean",
    "flag": "🇰🇷",
    "version": "v1.8",
    "sizeLabel": "15.6 MB",
    "phraseCount": 760,
    "samplePhrases": [
      {
        "source": "nice to meet you",
        "bangla": "দেখা হয়ে ভালো লাগলো",
        "target": "만나서 반갑습니다.",
        "pronunciation": "Man-na-seo ban-gap-seum-ni-da",
        "literal": "Meeting glad am",
        "note": "Polite Korean greeting"
      }
    ]
  },
  {
    "code": "pt",
    "name": "Portuguese",
    "flag": "🇧🇷",
    "version": "v1.7",
    "sizeLabel": "11.9 MB",
    "phraseCount": 700,
    "samplePhrases": [
      {
        "source": "all good",
        "bangla": "সব ভালো",
        "target": "Tudo bem por aqui!",
        "pronunciation": "Tu-du beng por a-ki",
        "literal": "Everything good around here",
        "note": "Brazilian Portuguese casual"
      }
    ]
  },
  {
    "code": "it",
    "name": "Italian",
    "flag": "🇮🇹",
    "version": "v1.7",
    "sizeLabel": "11.4 MB",
    "phraseCount": 690,
    "samplePhrases": [
      {
        "source": "delicious",
        "bangla": "অসাধারণ স্বাদ",
        "target": "È buonissimo!",
        "pronunciation": "E bwo-nis-si-mo",
        "literal": "It is very good",
        "note": "Italian dining"
      }
    ]
  },
  {
    "code": "tr",
    "name": "Turkish",
    "flag": "🇹🇷",
    "version": "v1.7",
    "sizeLabel": "11.8 MB",
    "phraseCount": 680,
    "samplePhrases": [
      {
        "source": "welcome",
        "bangla": "স্বাগতম",
        "target": "Hoş geldiniz!",
        "pronunciation": "Hosh gel-di-niz",
        "literal": "Well you came",
        "note": "Polite Turkish welcome"
      }
    ]
  },
  {
    "code": "ru",
    "name": "Russian",
    "flag": "🇷🇺",
    "version": "v1.7",
    "sizeLabel": "14.5 MB",
    "phraseCount": 710,
    "samplePhrases": [
      {
        "source": "please help",
        "bangla": "দয়া করে সাহায্য করুন",
        "target": "Помогите, пожалуйста.",
        "pronunciation": "Pa-ma-gi-tye pa-zha-lus-ta",
        "literal": "Help please",
        "note": "Direct polite request"
      }
    ]
  }
];

export const REGIONAL_DIALECT_PACKS: RegionalDialectPackItem[] = [
  {
    "id": "regional_sylheti",
    "regionTitle": "Sylheti & Northeast Spoken",
    "flagBadge": "🌿",
    "version": "v1.4",
    "sizeLabel": "6.8 MB",
    "summary": "Warm everyday Sylheti expressions, market phrases, and family greetings.",
    "phrases": [
      {
        "phrase": "",
        "pronunciation": "",
        "standardBangla": "কী খবর, ভালো আছেন তো?",
        "english": "How are you doing, is everything well?",
        "note": ""
      },
      {
        "phrase": "",
        "pronunciation": "",
        "standardBangla": "আমি এখন বাজারে যাচ্ছি।",
        "english": "I am heading to the market right now.",
        "note": ""
      }
    ]
  },
  {
    "id": "regional_chattogram",
    "regionTitle": "Chattogram Everyday",
    "flagBadge": "⛵",
    "version": "v1.3",
    "sizeLabel": "6.4 MB",
    "summary": "Coastal Chattogram spoken cadence, transit requests, and polite greetings.",
    "phrases": [
      {
        "phrase": "",
        "pronunciation": "",
        "standardBangla": "আপনি কেমন আছেন?",
        "english": "How are you doing today?",
        "note": ""
      },
      {
        "phrase": "",
        "pronunciation": "",
        "standardBangla": "একটু এখানে অপেক্ষা করুন।",
        "english": "Please wait a moment right here.",
        "note": ""
      }
    ]
  },
  {
    "id": "regional_kolkata",
    "regionTitle": "Kolkata Literary & Colloquial",
    "flagBadge": "📚",
    "version": "v1.5",
    "sizeLabel": "7.2 MB",
    "summary": "West Bengal everyday expressions, tea-house idioms, and formal correspondence.",
    "phrases": [
      {
        "phrase": "",
        "pronunciation": "",
        "standardBangla": "ভাই, একটু জায়গা দেবেন?",
        "english": "Excuse me, could you make a little room?",
        "note": ""
      },
      {
        "phrase": "",
        "pronunciation": "",
        "standardBangla": "সত্যিই খুব সুন্দর হয়েছে!",
        "english": "That turned out genuinely wonderful!",
        "note": ""
      }
    ]
  }
];
