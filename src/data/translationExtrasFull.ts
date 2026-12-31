export interface ReverseTranslationItem {
  keywords: string[];
  casual: string;
  neutral: string;
  formal: string;
  pronunciation: string;
  note: string;
}

export interface MultilingualConceptItem {
  triggers: string[];
  byLang: Record<string, string | { alt: string; default: string }>;
  literal: string;
  note: string;
}

export const REVERSE_TRANSLATIONS: ReverseTranslationItem[] = [
  {
    "keywords": [
      "how are you",
      "how's it going",
      "what's up",
      "como estas",
      "¿cómo estás?",
      "comment ça va",
      "wie geht",
      "কैसे हो",
      "كيف حالك",
      "お元気"
    ],
    "casual": "কী অবস্থা রে? কেমন আছিস?",
    "neutral": "কেমন আছো? কী খবর?",
    "formal": "আপনি কেমন আছেন?",
    "pronunciation": "Ki obostha re? Kemon achish?",
    "note": "Bangla greetings shift pronoun & verb ending by respect tier: তুই (আছিস) → তুমি (আছো) → আপনি (আছেন)."
  },
  {
    "keywords": [
      "thank you",
      "thanks",
      "gracias",
      "merci",
      "danke",
      "धन्यवाद",
      "شكرا",
      "ありがとう"
    ],
    "casual": "থ্যাংকস রে, দোস্ত!",
    "neutral": "অনেক ধন্যবাদ তোমাকে!",
    "formal": "আপনাকে অসংখ্য ধন্যবাদ।",
    "pronunciation": "Thanks re, dosto!",
    "note": "Casual Dhaka Bangla frequently uses the loanword 'থ্যাংকস' among friends."
  },
  {
    "keywords": [
      "no worries",
      "no problem",
      "chill",
      "relax",
      "sin preocupaciones",
      "tranquilo"
    ],
    "casual": "প্যারা নাই, চিল!",
    "neutral": "কোনো সমস্যা নেই, চিন্তা কোরো না।",
    "formal": "কোনো অসুবিধা নেই, নিশ্চিন্ত থাকুন।",
    "pronunciation": "Para nai, chill!",
    "note": "'প্যারা নাই, চিল!' is iconic Dhaka youth slang for 'no stress'."
  },
  {
    "keywords": [
      "sorry",
      "my bad",
      "apologize",
      "lo siento",
      "perdón",
      "désolé"
    ],
    "casual": "সরি রে, ভুল হয়ে গেছে!",
    "neutral": "দুঃখিত, আমার ভুল হয়েছে।",
    "formal": "আমি আন্তরিকভাবে দুঃখিত।",
    "pronunciation": "Sorry re, bhul hoye geche!",
    "note": "Formal apologies pair 'আন্তরিকভাবে' (sincerely) with 'দুঃখিত'."
  },
  {
    "keywords": [
      "good morning",
      "morning",
      "buenos días",
      "bonjour",
      "guten morgen",
      "おはよう"
    ],
    "casual": "গুড মর্নিং রে!",
    "neutral": "শুভ সকাল!",
    "formal": "সুপ্রভাত!",
    "pronunciation": "Good morning re!",
    "note": "In casual speech, urban Bangladeshis often say 'গুড মর্নিং' with Bangla particles like 'রে'."
  },
  {
    "keywords": [
      "where are you",
      "where you at",
      "dónde estás"
    ],
    "casual": "কই আছিস তুই?",
    "neutral": "তুমি কোথায় আছো?",
    "formal": "আপনি এই মুহূর্তে কোথায় আছেন?",
    "pronunciation": "Koi achish tui?",
    "note": "'কই' is the colloquial contraction of 'কোথায়' (where)."
  }
];

export const MULTILINGUAL_CONCEPTS: MultilingualConceptItem[] = [
  {
    "triggers": [
      "hello",
      "hi",
      "hey",
      "hola",
      "bonjour",
      "hallo",
      "ciao",
      "olá",
      "merhaba",
      "नमस्ते",
      "مرحبا",
      "こんにちは",
      "안녕하세요",
      "你好",
      "привет"
    ],
    "byLang": {
      "de": {
        "alt": "Guten Tag!",
        "default": "Hallo!"
      },
      "ar": "مرحباً!",
      "hi": "नमस्ते!",
      "ur": "السلام علیکم!",
      "ja": {
        "alt": "こんにちは。",
        "default": "やあ！"
      },
      "ko": {
        "alt": "안녕하세요.",
        "default": "안녕!"
      },
      "zh": "你好！",
      "it": {
        "alt": "Buongiorno!",
        "default": "Ciao!"
      },
      "tr": "Merhaba!",
      "ru": {
        "alt": "Здравствуйте!",
        "default": "Привет!"
      }
    },
    "literal": "Greeting",
    "note": "Adapted greeting formality to ${tone.label} register in ${targetLanguage.displayName}."
  },
  {
    "triggers": [
      "how are you",
      "what's up",
      "how's it going",
      "cómo estás",
      "como estas",
      "comment ça va",
      "wie geht",
      "kaise ho",
      "कैसे हो",
      "كيف حالك",
      "お元気",
      "잘 지냈어"
    ],
    "byLang": {
      "en-US": {
        "alt": "What's up? How's it going?",
        "default": "How are you doing?"
      },
      "en-GB": {
        "alt": "You alright? How's it going?",
        "default": "How are you?"
      },
      "es": {
        "alt": "¿Cómo está usted?",
        "default": "¿Cómo estás?"
      },
      "fr": {
        "alt": "Comment allez-vous ?",
        "default": "Comment ça va ?"
      },
      "de": {
        "alt": "Wie geht es Ihnen?",
        "default": "Wie geht's?"
      },
      "ar": "كيف حالك؟",
      "hi": {
        "alt": "आप कैसे हैं?",
        "default": "क्या हाल है?"
      },
      "ur": "آپ کیسے ہیں؟",
      "ja": "お元気ですか？",
      "ko": "어떻게 지내세요?",
      "zh": "你好吗？",
      "pt": "Tudo bem com você?",
      "it": {
        "alt": "Come sta?",
        "default": "Come stai?"
      },
      "tr": "Nasılsın?",
      "ru": "Как дела?"
    },
    "literal": "How are you?",
    "note": "Politeness pronouns adjusted to ${tone.label} register."
  },
  {
    "triggers": [
      "thank you",
      "thanks",
      "gracias",
      "merci",
      "danke",
      "grazie",
      "obrigado",
      "teşekkür",
      "धन्यवाद",
      "शुक्रिया",
      "شكرا",
      "ありがとう",
      "감사",
      "谢谢",
      "спасибо"
    ],
    "byLang": {
      "en-US": {
        "alt": "Thanks a ton!",
        "default": "Thank you very much!"
      },
      "es": "¡Muchas gracias!",
      "fr": "Merci beaucoup !",
      "de": "Vielen Dank!",
      "ar": "شكراً جزيلاً!",
      "hi": "बहुत-बहुत धन्यवाद!",
      "ur": "بہت شکریہ!",
      "ja": {
        "alt": "ありがとう！",
        "default": "どうもありがとうございます！"
      },
      "ko": {
        "alt": "고마워!",
        "default": "감사합니다!"
      },
      "zh": "非常感谢！",
      "pt": "Muito obrigado!",
      "it": "Grazie mille!",
      "tr": "Çok teşekkür ederim!",
      "ru": "Большое спасибо!"
    },
    "literal": "Thank you",
    "note": "Idiomatic gratitude expression in ${targetLanguage.displayName}."
  },
  {
    "triggers": [
      "good morning",
      "buenos días",
      "guten morgen",
      "buongiorno",
      "bom dia",
      "सुप्रभात",
      "صباح الخير",
      "おはよう"
    ],
    "byLang": {
      "en-US": "Good morning!",
      "en-GB": "Good morning!",
      "es": "¡Buenos días!",
      "fr": "Bonjour !",
      "de": "Guten Morgen!",
      "ar": "صباح الخير!",
      "hi": "सुप्रभात!",
      "ur": "صبح بخیر!",
      "ja": "おはようございます！",
      "ko": "좋은 아침이에요!",
      "zh": "早上好！",
      "pt": "Bom dia!",
      "it": "Buongiorno!",
      "tr": "Günaydın!",
      "ru": "Доброе утро!"
    },
    "literal": "Good morning",
    "note": "Standard morning greeting in ${targetLanguage.displayName}."
  },
  {
    "triggers": [
      "no worries",
      "no problem",
      "chill",
      "relax",
      "sin preocupaciones",
      "pas de problème",
      "kein problem"
    ],
    "byLang": {
      "en-GB": "No worries at all.",
      "es": "Sin preocupacione",
      "fr": "Pas de problèm",
      "de": "Kein Proble",
      "ar": "لا توجد مشكلة، استرخِ!",
      "hi": "कोई तनाव नही",
      "ja": "大丈夫、リラックスして！",
      "ko": "걱정 ",
      "zh": "没关系，放轻松！"
    },
    "literal": "No problem / relax",
    "note": "Casual reassurance adapted to ${targetLanguage.displayName}."
  }
];
