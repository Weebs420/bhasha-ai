import { PhrasebookEntry } from '../types';
export type ExtendedPhrasebookEntry = PhrasebookEntry & { source?: string };

export const ALL_PHRASEBOOK_ENTRIES: ExtendedPhrasebookEntry[] = [
  {
    "id": 1,
    "bangla": "প্যারা নাই, চিল!",
    "english": "No stress, just chill!",
    "category": "genz",
    "example": "দোস্ত, রেজাল্ট যাই হোক, প্যারা নাই, চিল!",
    "note": "Quintessential Dhaka Gen Z catchphrase."
  },
  {
    "id": 2,
    "bangla": "পরীক্ষায় কোপ দিয়া আসছি!",
    "english": "I totally aced that exam!",
    "category": "genz",
    "example": "ভাই প্রশ্ন এত সহজ ছিল, একবারে কোপ দিয়া আসছি।",
    "note": "Metaphorical use of 'কোপ' meaning killing it or crushing it."
  },
  {
    "id": 3,
    "bangla": "গানটা সেই ছিল!",
    "english": "That song was absolute fire!",
    "category": "genz",
    "example": "কনসার্টে শেষ ট্র্যাকটা পুরা সেই ছিল রে ভাই।",
    "note": "‘সেই’ expresses superlative slang praise."
  },
  {
    "id": 4,
    "bangla": "ছ্যাঁকা খাওয়া",
    "english": "To get dumped / heartbreak",
    "category": "slang",
    "example": "ফার্স্ট ইয়ারে ও একটা মারাত্মক ছ্যাঁকা খেয়েছিল।",
    "note": "Literally getting scorched; idiom for rejection in love."
  },
  {
    "id": 5,
    "bangla": "অস্থির পরিবেশ",
    "english": "Incredible vibes / awesome atmosphere",
    "category": "slang",
    "example": "আজকের ক্যাফেটার পরিবেশটা সত্যি অস্থির।",
    "note": "‘অস্থির’ literally means restless, but colloquially means electrifying/awesome."
  },
  {
    "id": 6,
    "bangla": "ঘোল খাওয়ানো",
    "english": "To take someone for a ride / bamboozle",
    "category": "idiom",
    "example": "দালালটা ওকে ভালোমতো ঘোল খাইয়ে টাকা নিয়ে গেল।",
    "note": "Traditional idiom for deceiving or running circles around someone."
  },
  {
    "id": 7,
    "bangla": "আকাশ কুসুম কল্পনা",
    "english": "Building castles in the air / pipe dream",
    "category": "idiom",
    "example": "কোনো কাজ না করে লটারি জেতার আশা আকাশ কুসুম কল্পনা।",
    "note": "Literally 'sky flower' fantasy."
  },
  {
    "id": 8,
    "bangla": "ডুমুরের ফুল",
    "english": "Rare as hen's teeth / once in a blue moon",
    "category": "idiom",
    "example": "তুমি তো ডুমুরের ফুল হয়ে গেলে, দেখাই মেলে না!",
    "note": "Figs flower internally, so a visible fig flower is an impossibility."
  },
  {
    "id": 9,
    "bangla": "কাজটা manage করে নেব",
    "english": "I'll handle it / take care of it",
    "category": "banglish",
    "example": "কোনো সমস্যা নেই, বস, আমি প্রেজেন্টেশনটা manage করে নেব।",
    "note": "English loan verb 'manage' seamlessly combined with 'করে নেওয়া'."
  },
  {
    "id": 10,
    "bangla": "আমার জন্য একটু wait করো",
    "english": "Hold on a sec for me",
    "category": "banglish",
    "example": "আমি ট্রাফিকে আটকা, আমার জন্য পাঁচ মিনিট wait করো।",
    "note": "Everyday spoken Banglish."
  },
  {
    "id": 11,
    "bangla": "ব্যাপারটা খুব confusing",
    "english": "The whole thing is super confusing",
    "category": "banglish",
    "example": "নতুন সফটওয়্যারের ইন্টারফেসটা আসলেই খুব confusing।",
    "note": "Adjective loanword common in youth dialogue."
  },
  {
    "id": 12,
    "bangla": "খাইসো নি?",
    "english": "Did you eat? (Dhakaiya)",
    "category": "regional",
    "example": "মামা, দুপুরের খানা খাইসো নি?",
    "note": "Old Dhaka regional dialect question for 'খেয়েছো?'"
  },
  {
    "id": 13,
    "bangla": "ক্যান আছুন?",
    "english": "How are you? (Chatgaiya)",
    "category": "regional",
    "example": "ও ভাই, অনারা বেগ্গুন ক্যান আছুন?",
    "note": "Chittagong regional dialect greeting."
  },
  {
    "id": 14,
    "bangla": "বালা নি?",
    "english": "Are you doing well? (Sylheti)",
    "category": "regional",
    "example": "কিতা খবর ভাই, বালা নি?",
    "note": "Sylhet regional greeting equivalent to 'ভালো আছেন?'"
  },
  {
    "id": 15,
    "bangla": "মানে...",
    "english": "I mean... / Like...",
    "category": "filler",
    "example": "মানে, আমি বলতে চাচ্ছিলাম যে কালকে যাব।",
    "note": "Conversational pause particle to organize thoughts."
  },
  {
    "id": 16,
    "bangla": "আসলে...",
    "english": "Actually... / The truth is...",
    "category": "filler",
    "example": "আসলে আমি মিটিংয়ের সময়টা ভুলে গিয়েছিলাম।",
    "note": "Soft opener before explaining a situation."
  },
  {
    "id": 17,
    "bangla": "ধুর!",
    "english": "Ugh! / Shoot!",
    "category": "interjection",
    "example": "ধুর! বাসটা আবার মিস হয়ে গেল!",
    "note": "Spoken interjection expressing mild annoyance."
  },
  {
    "id": 18,
    "bangla": "ইশ!",
    "english": "Ouch! / Dang it!",
    "category": "interjection",
    "example": "ইশ! গরম চায়ে জিহ্বা পুড়ে গেল!",
    "note": "Interjection for sharp pain or empathy."
  },
  {
    "id": 19,
    "bangla": "আরে!",
    "english": "Whoa! / Hey there!",
    "category": "interjection",
    "example": "আরে! তুমি হঠাৎ এখানে কোথা থেকে?",
    "note": "Surprise or delighted greeting."
  },
  {
    "id": 20,
    "bangla": "চোখের বালি",
    "english": "An eyesore / thorn in the flesh",
    "category": "idiom",
    "example": "ওর অহংকারের জন্য ও পুরো ক্লাসের চোখের বালি হয়ে দাঁড়িয়েছে।",
    "note": "Classic idiom immortalized by Rabindranath Tagore."
  },
  {
    "id": 21,
    "bangla": "তেল মারা",
    "english": "To butter someone up / kiss up",
    "category": "slang",
    "example": "বসকে তেল মেরে প্রমোশন পাওয়ার চেষ্টা করো না।",
    "note": "Literally applying oil; slang for flattering superiors."
  },
  {
    "id": 22,
    "bangla": "মাথায় হাত দেওয়া",
    "english": "At one's wit's end / devastated",
    "category": "idiom",
    "example": "সব সঞ্চয় হারিয়ে ব্যবসায়ী মাথায় হাত দিয়ে বসে পড়লেন।",
    "note": "Gesture of placing hand on forehead in despair."
  },
  {
    "id": 23,
    "bangla": "প্যাঁচ লাগানো",
    "english": "To stir the pot / overcomplicate things",
    "category": "slang",
    "example": "সোজা কথায় প্যাঁচ না লাগিয়ে আসল ঘটনা বলো।",
    "note": "Twisting matters or creating misunderstandings."
  },
  {
    "id": 24,
    "bangla": "হাঁটুজল",
    "english": "Knee-deep water",
    "category": "regional",
    "example": "বর্ষায় ঢাকার রাস্তায় হাঁটুজল জমে যায়।",
    "note": "Descriptive compound for monsoon waterlogging."
  },
  {
    "id": 25,
    "bangla": "ধুর বাল!",
    "english": "Fuck this shit! / Damn it!",
    "category": "uncensored",
    "example": "ধুর বাল, এই কাজটা আর ভালো লাগছে না।",
    "note": "Extremely common Dhaka street expletive expressing exasperation."
  },
  {
    "id": 26,
    "bangla": "কী বাল করছো?",
    "english": "What the fuck are you doing?",
    "category": "uncensored",
    "example": "ঘণ্টার পর ঘণ্টা বসে কী বাল করছো?",
    "note": "Raw conversational questioning used among friends when someone is messing around."
  },
  {
    "id": 27,
    "bangla": "বোকাচোদা",
    "english": "Dumbass motherfucker / complete idiot",
    "category": "uncensored",
    "example": "ও এমন একটা বোকাচোদা, নিজের ফোনটাই হারায় ফেলল।",
    "note": "Sharp compound insult combining 'বোকা' (fool) and 'চোদা' (fucker)."
  },
  {
    "id": 28,
    "bangla": "গাঁড় মারিস না",
    "english": "Quit busting my balls / don't fuck with me",
    "category": "uncensored",
    "example": "মাথা গরম আছে, বেশি গাঁড় মারিস না।",
    "note": "Direct warning telling someone not to annoy, provoke, or screw with you."
  },
  {
    "id": 29,
    "bangla": "বাল ছাল বকা",
    "english": "Talking absolute bullshit",
    "category": "uncensored",
    "example": "কাজে মন না দিয়ে সারাদিন বাল ছাল বকে।",
    "note": "Street phrase for talking nonsensical, worthless garbage."
  },
  {
    "id": 30,
    "bangla": "আবালের দল",
    "english": "Pack of clueless morons",
    "category": "uncensored",
    "example": "পুরো প্রজেক্টটা আবালের দলের হাতে পড়ে নষ্ট হলো।",
    "note": "Derogatory description of an incompetent group or circle."
  },
  {
    "id": 31,
    "bangla": "করিকিশৃ্টা",
    "english": "Extreme miser / stingy tightwad",
    "category": "regional",
    "example": "করিকিশৃ্টা লোকটা একটা পয়শাও খরচ করবু লয়।",
    "note": "বিণ. [রা · Rajshahi] খুব কৃপণ, অত্যন্ত ব্যয়কুণ্ঠ ও সঞ্চয়প্রিয়।"
  },
  {
    "id": 32,
    "bangla": "করেচ্চা",
    "english": "Precocious / overly grown know-it-all",
    "category": "regional",
    "example": "তুই একটা করেচ্চা পোলা।",
    "note": "বিণ. [কুম · Cumilla] ইঁচড়ে পাকা, অকালপক্ব।"
  },
  {
    "id": 33,
    "bangla": "করেললা",
    "english": "Precocious / smart-aleck kid",
    "category": "regional",
    "example": "করেললা সেঁটাকাডা কে?",
    "note": "বিণ. [কুম · Cumilla] ইঁচড়ে পাকা, অকালপক্ব।"
  },
  {
    "id": 34,
    "bangla": "করেস্সা",
    "english": "Hot-tempered / harsh-tempered person",
    "category": "regional",
    "example": "এ্যান করেস্সা মানুষ যে হনঅ হথাত চোঁগ গরি ওডে।",
    "note": "বিণ. [চট্ট · Chattogram] কড়া মেজাজ, গরম মেজাজের মানুষ।"
  },
  {
    "id": 35,
    "bangla": "কলঙ্কিনি",
    "english": "Disgraced woman / scandal-maker",
    "category": "regional",
    "example": "এই কলঙ্কিনিকে কে বেআ করব।",
    "note": "বিণ. [ম · Mymensingh] অপবাদগ্রস্ত মহিলা, বদনামকারী নারী।"
  },
  {
    "id": 36,
    "bangla": "কলগেট হাসি",
    "english": "Beaming toothpaste-ad smile / exuberant grin",
    "category": "regional",
    "example": "শালির কলগেটমার্কা হাসি দেখেইতো পাগোল হলাম।",
    "note": "বিণ. [খু · Khulna] উচ্ছ্বসিত, স্ফীত, উচ্ছলিত (lit. Colgate-brand smile)."
  },
  {
    "id": 37,
    "bangla": "কলঙ্কী",
    "english": "Disgraced / stained by scandal",
    "category": "regional",
    "example": "কাঁদেরে কলঙ্কী চাঁদ মৃগ লয়ে কোলে- [ভারত]।",
    "note": "বিণ. কলঙ্কযুক্ত, দুর্নামগ্রস্ত। [ভারত]"
  },
  {
    "id": 38,
    "bangla": "কল টেপা",
    "english": "Pulling the strings / advising from behind the scenes",
    "category": "regional",
    "example": "তারপর যাই ছোটরাণী কল টিপে দিলে, ওম্নি সব ভুলে গেলেন- [ন.ত.,দী.মি.]",
    "note": "ক্রি. বি. নেপথ্যে থেকে পরামর্শ দেওয়া। [ন.ত.,দী.মি.]"
  },
  {
    "id": 39,
    "bangla": "কশ্টুিয়া",
    "english": "Extreme miser / stingy tightwad",
    "category": "regional",
    "example": "রং- তুই শালা একটা কশ্টুিয়া মানুষ। দি- তর মতন কশ্টুিয়াখানের মুক্ মুঁই আর দেখিম্না।",
    "note": "বিণ. [দি রং · Dinajpur, Rangpur] কৃপণ, অত্যন্ত ব্যয়কুণ্ঠ ও সঞ্চয়প্রিয়।"
  },
  {
    "id": 40,
    "bangla": "কশ্টুিয়ার হদ্দ",
    "english": "Peak cheapskate / ultimate miser",
    "category": "regional",
    "example": "তুই কশ্টুিয়ার হদ্দ হয়া গেচিস্।",
    "note": "বিণ. [রং · Rangpur] কৃপণের চূড়ান্ত, অত্যন্ত কৃপণ মানুষ।"
  },
  {
    "id": 41,
    "bangla": "কশপি",
    "english": "Prostitute / harlot (derogatory regional slang)",
    "category": "regional",
    "example": "দিনত্ থাকিস গরত আর আইতত্ বেরাস কশপিগিরি করি।",
    "note": "বি. [রং · Rangpur] বেশ্যা, গণিকা, বারনারী, বারস্ত্রী, কুলটা, দুশ্চরিত্রা।"
  },
  {
    "id": 42,
    "bangla": "কশবি",
    "english": "Prostitute / whore (Sylheti derogatory slang)",
    "category": "regional",
    "example": "বেশ্যা ছিলান কশবি ছুতমারাউনী।",
    "note": "বি. [সি · Sylhet] বেশ্যা, গণিকা, বারাঙ্গনা, দেহোপজীবিনী, বারবধূ।"
  },
  {
    "id": 43,
    "bangla": "কশমি",
    "english": "Prostitute / courtesan (Chattogram regional slang)",
    "category": "regional",
    "example": "কশমির রূপত মজি বেয়াগ্গিন হারাবি।",
    "note": "বি. [চট্ট · Chattogram] বেশ্যা, গণিকা, বারনারী, বারবধূ, বারস্ত্রী, কামিনী, বারবনিতা, পতিতা।"
  },
  {
    "id": 44,
    "bangla": "কসবি",
    "english": "Prostitute / sex worker (Kolkata regional slang)",
    "category": "regional",
    "example": "শহরে একটা কসবি পাড়া আছে, চল ঘুরে আসিগে।",
    "note": "বি. [কল · Kolkata] দেহজীবী, গণিকা, বারবধূ, বেশ্যা, বারনারী, বারস্ত্রী, পতিতা, বারবনিতা।"
  },
  {
    "id": 45,
    "bangla": "কসাই",
    "english": "Ruthless / cruel, heartless person",
    "category": "regional",
    "example": "ম- এই কসাই ইমুন কাম ক্যামনে করলে। ডা- পোলার বাপে এটা কসাই, রাইজ্যের যৌতুক চায়।",
    "note": "বি. বিণ. [ম ডা · Mymensingh, Dhaka] নিষ্ঠুর লোক, নির্মম (lit. butcher)."
  },
  {
    "id": 46,
    "bangla": "কসাই চো",
    "english": "Troublemaker / calamity-prone boy",
    "category": "regional",
    "note": "[খুমি · Khumi] বিপদ আপদের ছেলে।"
  },
  {
    "id": 47,
    "bangla": "কস্তাকস্তি",
    "english": "Grappling / wrestling / heated arguing or haggling",
    "category": "regional",
    "example": "সারারাত মাগিটারে কোলে নিয়ে কস্তাকস্তি করলাম সুখ পেলাম না।",
    "note": "ক্রি. বি. [কল · Kolkata] ধস্তাধস্তি, তর্কাতর্কি, দরকষাকষি।"
  },
  {
    "id": 48,
    "bangla": "কুঞ্জুস",
    "english": "Stingy miser / mean, ungenerous cheapskate",
    "category": "regional",
    "example": "কুঞ্জুসস্যাফানাম কইরা দন করলে কি অইব।",
    "note": "বিণ. [ম · Mymensingh] কৃপণ, অত্যন্ত ব্যয়কুণ্ঠ ও সঞ্চয়প্রিয়, অনুদার, নীচ।"
  },
  {
    "id": 49,
    "bangla": "কুঞ্জুস্নী",
    "english": "Stingy, miserly woman (fem.)",
    "category": "regional",
    "example": "আরে কুঞ্জুস্নী- তর কতা কেডা কইব।",
    "note": "বিণ. [ম · Mymensingh] কৃপণ মহিলা, অত্যন্ত ব্যয়কুণ্ঠ ও সঞ্চয়প্রিয়, অনুদার, নীচ।"
  },
  {
    "id": 50,
    "bangla": "কাইক্রেং সরএন",
    "english": "May you die by a lightning strike (curse)",
    "category": "regional",
    "note": "[স্রো] বজ্রাঘাতে যেন তোমার মৃত্যু হয়।"
  },
  {
    "id": 51,
    "bangla": "কাইজ্জা",
    "english": "Fight / quarrel / bickering dispute",
    "category": "regional",
    "example": "ম- তুই যিহানঅ যাস ইহানঅই কাইজ্জা করছ্। বরি- কাইজ্জা করিয়াই তো দিন পার হরলি।",
    "note": "ক্রি. বি. [ম বরি · Mymensingh, Barishal] ঝগড়া, কলহ, বিবাদ।"
  },
  {
    "id": 52,
    "bangla": "কাইজ্জা হুর",
    "english": "Quarrelsome man / habitual bickerer",
    "category": "regional",
    "example": "কাইজ্জা হুরাডা আইছে জ্বালাইতে।",
    "note": "বিণ. [ম · Mymensingh] ঝগড়াটে পুরুষ, কলহপ্রিয় পুরুষ।"
  },
  {
    "id": 53,
    "bangla": "কথা রাখা / নিজের কথায় অটল থাকা",
    "english": "Be your word",
    "category": "idiom",
    "example": "Do your best, don't assume, don't take it personal, and be your word.",
    "note": "TV dialogue · Keep your promises and follow through on what you say.",
    "source": "tv_series"
  },
  {
    "id": 54,
    "bangla": "ব্যক্তিগতভাবে নেওয়া / গায়ে মাখা",
    "english": "Take it personal",
    "category": "idiom",
    "example": "Don't take it personal—it wasn't meant as an attack.",
    "note": "TV dialogue · Colloquial form of 'take it personally'; feeling personally offended.",
    "source": "tv_series"
  },
  {
    "id": 55,
    "bangla": "না বলে হুট করে ঢুকে পড়া",
    "english": "Barge in",
    "category": "idiom",
    "example": "Sorry to barge in. I'm just outside waiting, Dad.",
    "note": "TV dialogue · Polite apology for entering a room or interrupting unexpectedly.",
    "source": "tv_series"
  },
  {
    "id": 56,
    "bangla": "জোর করে কোনো বিষয়ে মুখ খুলতে বাধ্য করা",
    "english": "Force the issue",
    "category": "idiom",
    "example": "Even if she doesn't want to say it, no one here can force the issue.",
    "note": "TV dialogue · To push someone into making a decision or admitting something immediately.",
    "source": "tv_series"
  },
  {
    "id": 57,
    "bangla": "কাউকে জীবন থেকে মুছে ফেলা / সম্পর্ক ছিন্ন করা",
    "english": "Write someone out of your life",
    "category": "idiom",
    "example": "So you've just written this person out of your life?",
    "note": "TV dialogue · Cutting off all contact permanently with a friend or family member.",
    "source": "tv_series"
  },
  {
    "id": 58,
    "bangla": "সম্পর্ক জোড়া লাগানো / মিটমাট করা",
    "english": "Patch things up",
    "category": "idiom",
    "example": "I should go and try to patch things up with my sister.",
    "note": "TV dialogue · To repair a broken relationship or end a long argument.",
    "source": "tv_series"
  },
  {
    "id": 59,
    "bangla": "গা ছমছম করা / অস্বস্তিকর লাগা",
    "english": "Give me the creeps",
    "category": "idiom",
    "example": "Just the thought of it gives me the creeps.",
    "note": "TV dialogue · Making you feel uneasy, grossed out, or slightly scared.",
    "source": "tv_series"
  },
  {
    "id": 60,
    "bangla": "অহেতুক হালকা গল্পগুজব / খুচরো আড্ডা",
    "english": "Idle chitchat",
    "category": "idiom",
    "example": "They sit in a car and make idle chitchat and pass the time.",
    "note": "TV dialogue · Casual, unimportant small talk just to fill silence.",
    "source": "tv_series"
  },
  {
    "id": 61,
    "bangla": "দেরি না করে কঠিন সত্যটা এক ঝটকায় বলে ফেলা",
    "english": "Rip the Band-Aid off",
    "category": "idiom",
    "example": "Just rip the Band-Aid off and get right to it.",
    "note": "TV dialogue · Dealing with an awkward or painful conversation quickly instead of dragging it out.",
    "source": "tv_series"
  },
  {
    "id": 62,
    "bangla": "মূল বিষয়টা এড়িয়ে ঘুরিয়ে কথা বলা",
    "english": "Tiptoe around the subject",
    "category": "idiom",
    "example": "Don't tiptoe around the subject. Just say what you mean.",
    "note": "TV dialogue · Avoiding being direct out of hesitation or politeness.",
    "source": "tv_series"
  },
  {
    "id": 63,
    "bangla": "ইঙ্গিতে বা রসিকতায় সমকামী বোঝানো",
    "english": "Play for the other team",
    "category": "idiom",
    "example": "People automatically assume that she plays for the other team.",
    "note": "TV dialogue · Informal American sports-metaphor idiom meaning to be gay.",
    "source": "tv_series"
  },
  {
    "id": 64,
    "bangla": "আগে থেকেই নিজের ব্যর্থতার পথ তৈরি করা",
    "english": "Set yourself up for failure",
    "category": "idiom",
    "example": "I don't think I can do this. — Don't set yourself up for failure.",
    "note": "TV dialogue · Entering a situation with a negative mindset that makes failing likely.",
    "source": "tv_series"
  },
  {
    "id": 65,
    "bangla": "কারো পাতা ফাঁদে পা দেওয়া",
    "english": "Play right into someone's hands",
    "category": "idiom",
    "example": "I know, I know. I played right into her hands.",
    "note": "TV dialogue · Reacting in the exact way an opponent hoped you would.",
    "source": "tv_series"
  },
  {
    "id": 66,
    "bangla": "কারো ভুল বা লজ্জার কথা শুনিয়ে খোঁচা দেওয়া",
    "english": "Rub someone's nose in it",
    "category": "idiom",
    "example": "I was so excited to rub your nose in the fact that you were wrong.",
    "note": "TV dialogue · Gloating or repeatedly reminding someone of a mistake or defeat.",
    "source": "tv_series"
  },
  {
    "id": 67,
    "bangla": "চেষ্টার কমতির কারণে নয়",
    "english": "Not for lack of trying",
    "category": "idiom",
    "example": "Well, it's not for lack of trying.",
    "note": "TV dialogue · Witty remark saying someone certainly put in lots of effort, even if it failed.",
    "source": "tv_series"
  },
  {
    "id": 68,
    "bangla": "সাম্প্রতিক সব খবর জানিয়ে দেওয়া",
    "english": "Get someone caught up",
    "category": "idiom",
    "example": "What happened? — Let me get you caught up.",
    "note": "TV dialogue · Quickly summarizing what someone missed while away.",
    "source": "tv_series"
  },
  {
    "id": 69,
    "bangla": "ঝগড়া এড়িয়ে শান্তভাবে সরে আসা",
    "english": "Walk away",
    "category": "idiom",
    "example": "Take a breath. You can either choose to continue or walk away.",
    "note": "TV dialogue · Choosing to leave an argument instead of escalating it.",
    "source": "tv_series"
  },
  {
    "id": 70,
    "bangla": "এটা আমি একদমই আশা করিনি",
    "english": "I didn't see that coming",
    "category": "idiom",
    "example": "Wow. I didn't see that coming.",
    "note": "TV dialogue · Very common reaction to an unexpected twist or confession.",
    "source": "tv_series"
  },
  {
    "id": 71,
    "bangla": "কথা চেপে রাখা / নিজেকে সামলে রাখা",
    "english": "Bite my lip",
    "category": "slang",
    "example": "All right, I am bleeding from biting my lip.",
    "note": "TV dialogue · Holding yourself back from saying something blunt or sarcastic.",
    "source": "tv_series"
  },
  {
    "id": 72,
    "bangla": "পুরো সপ্তাহটা বরবাদ করে দেওয়া",
    "english": "Torpedo my week",
    "category": "slang",
    "example": "I get one letter from her, it torpedoes my entire week.",
    "note": "TV dialogue · Figurative verb 'torpedo' meaning to completely wreck plans or mood.",
    "source": "tv_series"
  },
  {
    "id": 73,
    "bangla": "কোনো কিছুর প্রতি বিশেষ দুর্বলতা বা ঝোঁক থাকা",
    "english": "Have a thing about",
    "category": "slang",
    "example": "Nah. I just got a thing about muffins.",
    "note": "TV dialogue · Casual way to say you really like (or are obsessed with) something.",
    "source": "tv_series"
  },
  {
    "id": 74,
    "bangla": "বারবার খোঁটা দেওয়া / সমালোচনা করে জ্বালানো",
    "english": "Rag on someone",
    "category": "slang",
    "example": "She'll be too busy ragging on me to even notice you.",
    "note": "TV dialogue · Constantly teasing, criticizing, or picking on someone.",
    "source": "tv_series"
  },
  {
    "id": 75,
    "bangla": "অতিরিক্ত ও অপ্রয়োজনীয় ব্যক্তিগত তথ্য",
    "english": "T.M.I. (Too Much Information)",
    "category": "slang",
    "example": "My birthday comes four or five times a week. — T.M.I.",
    "note": "TV dialogue · Playful reply when someone overshares personal or awkward details.",
    "source": "tv_series"
  },
  {
    "id": 76,
    "bangla": "দুই-শূন্য (২-০) ব্যবধানে এগিয়ে থাকা",
    "english": "Up two-zip",
    "category": "slang",
    "example": "Last time I looked, we were up two-zip.",
    "note": "TV dialogue · Sports slang where 'zip' means zero.",
    "source": "tv_series"
  },
  {
    "id": 77,
    "bangla": "সময় কাটানো",
    "english": "Pass the time",
    "category": "slang",
    "example": "Just giving you a status report to pass the time.",
    "note": "TV dialogue · Doing something casual simply while waiting or traveling.",
    "source": "tv_series"
  },
  {
    "id": 78,
    "bangla": "ব্যঙ্গাত্মকভাবে 'জি, ঠিক আছে প্রিয়' বলা",
    "english": "Yes, dear",
    "category": "slang",
    "example": "Yes, dear. — Don't do that.",
    "note": "TV dialogue · Playful or sarcastic way to act like an old married couple avoiding an argument.",
    "source": "tv_series"
  },
  {
    "id": 79,
    "bangla": "কারো মৃত্যু বা পতনে চরম আনন্দ পাওয়া",
    "english": "Dance on someone's grave",
    "category": "slang",
    "example": "At my dad's funeral, I'll be too busy dancing on his grave.",
    "note": "TV dialogue · Hyperbolic dark humor expressing deep resentment.",
    "source": "tv_series"
  },
  {
    "id": 80,
    "bangla": "পুরো উল্টো বা অদ্ভুত উপায়ে",
    "english": "Bass-ackwards",
    "category": "slang",
    "example": "Unless this is some kind of bass-ackwards way to hit on me.",
    "note": "TV dialogue · Humorous spoonerism meaning completely backwards or illogical.",
    "source": "tv_series"
  },
  {
    "id": 81,
    "bangla": "গুরুত্বপূর্ণ বা সংবেদনশীল বিষয়ে খোলামেলা আলোচনা করা",
    "english": "Have the talk",
    "category": "slang",
    "example": "Oh, my God. You had the talk. Is she okay?",
    "note": "TV dialogue · Referring to a serious, overdue conversation with family or a partner.",
    "source": "tv_series"
  },
  {
    "id": 82,
    "bangla": "গাড়ি রাস্তার পাশে থামানো",
    "english": "Pull over",
    "category": "slang",
    "example": "What would you say if I pulled over right here?",
    "note": "TV dialogue · Driving phrasal verb: steering a vehicle to stop on the side of the road.",
    "source": "tv_series"
  },
  {
    "id": 83,
    "bangla": "তোমাকে খুব পেটানো / উচিত শিক্ষা দেওয়া",
    "english": "Kick your ass",
    "category": "uncensored",
    "example": "Yeah, or Ed's daughter will kick your ass.",
    "note": "TV dialogue · Blunt slang meaning to beat someone up or defeat them badly.",
    "source": "tv_series"
  },
  {
    "id": 84,
    "bangla": "দূর হও! / নিজের চরকায় তেল দাও!",
    "english": "Screw you!",
    "category": "uncensored",
    "example": "Depends. Is 'Screw you' — 'No, screw you' a dialogue?",
    "note": "TV dialogue · Milder spoken curse expressing anger or total dismissal.",
    "source": "tv_series"
  },
  {
    "id": 85,
    "bangla": "খুব রেগে যাওয়া / মেজাজ খারাপ হওয়া",
    "english": "Get pissed",
    "category": "uncensored",
    "example": "I still get pissed when I think about what she said to you.",
    "note": "TV dialogue · American slang for getting angry (note: in UK English it means getting drunk).",
    "source": "tv_series"
  },
  {
    "id": 86,
    "bangla": "শারীরিক সম্পর্ক করা (স্ল্যাং)",
    "english": "Get laid",
    "category": "uncensored",
    "example": "These guys only get laid on their birthday?",
    "note": "TV dialogue · Informal American slang for having sex.",
    "source": "tv_series"
  },
  {
    "id": 87,
    "bangla": "ফালতু বাজে কথা / ধোঁকাবাজি",
    "english": "B.S. (bullshit)",
    "category": "uncensored",
    "example": "Okay, that B.S. might work in LA, but not with me.",
    "note": "TV dialogue · Abbreviated slang for nonsense, lies, or hollow talk.",
    "source": "tv_series"
  },
  {
    "id": 88,
    "bangla": "মজা করা / ফাজলামি করা / গুরুত্ব না দেওয়া",
    "english": "Mess around",
    "category": "uncensored",
    "example": "I am not messing around. We are not a couple.",
    "note": "TV dialogue · Said when someone wants to make it clear they are dead serious.",
    "source": "tv_series"
  },
  {
    "id": 89,
    "bangla": "হঠাৎ রেগে গিয়ে কারো ওপর চড়াও হওয়া",
    "english": "Lash out",
    "category": "idiom",
    "example": "We've exchanged make-up gifts for lashing out at each other.",
    "note": "TV dialogue · Suddenly attacking someone verbally or physically out of anger.",
    "source": "tv_series"
  },
  {
    "id": 90,
    "bangla": "ঝগড়ার পর রাগ ভাঙানোর উপহার",
    "english": "Make-up gift",
    "category": "idiom",
    "example": "A make-up gift is nice, but the most important thing is to apologize.",
    "note": "TV dialogue · A gift given after an argument to apologize and reconcile.",
    "source": "tv_series"
  },
  {
    "id": 91,
    "bangla": "অন্য কারো ক্ষতি বা অসম্মান করে",
    "english": "At the expense of",
    "category": "idiom",
    "example": "There's no reason to praise one profession at the expense of another.",
    "note": "TV dialogue · Doing something that harms, mocks, or weakens someone else.",
    "source": "tv_series"
  },
  {
    "id": 92,
    "bangla": "কোনো কিছুতে বাধা হয়ে দাঁড়ানো",
    "english": "Get in the way",
    "category": "idiom",
    "example": "I don't wanna get in the way of the progress you're making here.",
    "note": "TV dialogue · To obstruct, delay, or interfere with someone's plans or progress.",
    "source": "tv_series"
  },
  {
    "id": 93,
    "bangla": "আমি তো কেবল খবরদাতা (আমার দোষ নেই)",
    "english": "Just the messenger",
    "category": "idiom",
    "example": "I know you're just the messenger, so I'm not blaming you.",
    "note": "TV dialogue · Said when delivering bad news you aren't personally responsible for.",
    "source": "tv_series"
  },
  {
    "id": 94,
    "bangla": "বয়স হয়ে যাওয়া / যৌবন পেরিয়ে যাওয়া",
    "english": "Over-the-hill",
    "category": "idiom",
    "example": "Someone called to wish me a happy birthday and make an over-the-hill joke.",
    "note": "TV dialogue · Teasing idiom meaning past one's prime or getting old.",
    "source": "tv_series"
  },
  {
    "id": 95,
    "bangla": "ছোট ব্যাপারকে অতিরঞ্জিত করে বড় বানানো",
    "english": "Blow out of proportion",
    "category": "idiom",
    "example": "He had a senior moment. You're always blowing stuff out of proportion.",
    "note": "TV dialogue · Treating a minor issue as far bigger or worse than it really is.",
    "source": "tv_series"
  },
  {
    "id": 96,
    "bangla": "আমাদের হিসাব বরাবর / শোধবোধ হয়ে গেছে",
    "english": "We're even",
    "category": "idiom",
    "example": "All right, you got me. We're even now.",
    "note": "TV dialogue · Neither person owes the other an apology, favor, or payback anymore.",
    "source": "tv_series"
  },
  {
    "id": 97,
    "bangla": "কারো সব ফাইফরমাশ খেটে অতিরিক্ত সেবা করা",
    "english": "Wait on someone hand and foot",
    "category": "idiom",
    "example": "He just wants someone to wait on him hand and foot.",
    "note": "TV dialogue · Doing every single chore or wish for someone constantly.",
    "source": "tv_series"
  },
  {
    "id": 98,
    "bangla": "কাউকে হতাশ করা",
    "english": "Let someone down",
    "category": "idiom",
    "example": "I really appreciate you doing this for me. I hope I don't let you down.",
    "note": "TV dialogue · Failing to meet someone's expectations or trust.",
    "source": "tv_series"
  },
  {
    "id": 99,
    "bangla": "একদম খালি স্লেট / নতুন শুরু",
    "english": "Blank slate",
    "category": "idiom",
    "example": "You're every stylist's dream—a blank slate with no style whatsoever.",
    "note": "TV dialogue · Someone or something completely untouched, ready for a fresh start.",
    "source": "tv_series"
  },
  {
    "id": 100,
    "bangla": "স্বাভাবিকভাবেই সবার শ্রদ্ধা অর্জন করা",
    "english": "Command respect",
    "category": "idiom",
    "example": "Now that is the kind of shirt that commands respect.",
    "note": "TV dialogue · Naturally inspiring admiration, authority, or seriousness.",
    "source": "tv_series"
  },
  {
    "id": 101,
    "bangla": "নজর রাখা / খেয়াল রাখা",
    "english": "Keep an eye on",
    "category": "idiom",
    "example": "It's just much safer if you're here, so I can keep an eye on you.",
    "note": "TV dialogue · Watching carefully to make sure someone or something stays safe.",
    "source": "tv_series"
  },
  {
    "id": 102,
    "bangla": "সাবধানতা হিসেবে / নিরাপদ থাকার জন্য",
    "english": "To be on the safe side",
    "category": "idiom",
    "example": "Just to be on the safe side, I'm going to bring all your stuff here.",
    "note": "TV dialogue · Taking an extra precaution just in case something goes wrong.",
    "source": "tv_series"
  },
  {
    "id": 103,
    "bangla": "অহংকার গিলে ফেলে বিনীত হওয়া",
    "english": "Swallow my pride",
    "category": "idiom",
    "example": "I guess I'll just have to swallow my pride and let you help me.",
    "note": "TV dialogue · Accepting help or admitting a mistake even when it feels humbling.",
    "source": "tv_series"
  },
  {
    "id": 104,
    "bangla": "বিপদে বা ঝামেলায় পড়ে যাওয়া",
    "english": "In a jam",
    "category": "idiom",
    "example": "He was always there when his kid got in a jam.",
    "note": "TV dialogue · Stuck in a difficult, awkward, or troublesome situation.",
    "source": "tv_series"
  },
  {
    "id": 105,
    "bangla": "স্বাভাবিকের চেয়ে আলাদা / অস্বাভাবিক",
    "english": "Out of the ordinary",
    "category": "idiom",
    "example": "He hasn't done one thing out of the ordinary all afternoon.",
    "note": "TV dialogue · Anything unusual, unexpected, or outside normal routine.",
    "source": "tv_series"
  },
  {
    "id": 106,
    "bangla": "কঠিন সময় ধৈর্য ধরে পার করা",
    "english": "Ride it out",
    "category": "idiom",
    "example": "Stay with it. You're doing great. Ride it out, big guy.",
    "note": "TV dialogue · Enduring an uncomfortable or stressful moment until it passes.",
    "source": "tv_series"
  },
  {
    "id": 107,
    "bangla": "কাউকে ঠকানো / প্রতারণা করা",
    "english": "Rip someone off",
    "category": "slang",
    "example": "That guy ripped me off! What a bad man!",
    "note": "TV dialogue · Overcharging, cheating, or selling someone something defective.",
    "source": "tv_series"
  },
  {
    "id": 108,
    "bangla": "নিজের কাজে মন দাও / নাক গলিও না",
    "english": "Mind your own business",
    "category": "slang",
    "example": "Mind your own damn business, buster.",
    "note": "TV dialogue · Blunt way to tell someone to stop prying into your affairs.",
    "source": "tv_series"
  },
  {
    "id": 109,
    "bangla": "বেশি পণ্ডিতি করা ফাজিল / পাকনা লোক",
    "english": "Smart aleck",
    "category": "slang",
    "example": "Stop being a smart aleck with your grandfather.",
    "note": "TV dialogue · Someone who makes smug, cheeky, or know-it-all remarks.",
    "source": "tv_series"
  },
  {
    "id": 110,
    "bangla": "বয়সের কারণে হঠাৎ ভুলে যাওয়ার মুহূর্ত",
    "english": "Senior moment",
    "category": "slang",
    "example": "He had a senior moment. People forget things.",
    "note": "TV dialogue · Lighthearted (or teasing) phrase for a brief memory lapse.",
    "source": "tv_series"
  },
  {
    "id": 111,
    "bangla": "টয়লেটে বা বাথরুমে যাওয়া (স্ল্যাং)",
    "english": "Hit the john",
    "category": "slang",
    "example": "Hey, excuse me. I gotta hit the john before we start the film.",
    "note": "TV dialogue · Casual American slang for going to the restroom.",
    "source": "tv_series"
  },
  {
    "id": 112,
    "bangla": "ইচ্ছা করে বা শোচনীয়ভাবে পরীক্ষায় খারাপ করা",
    "english": "Tank the tests",
    "category": "slang",
    "example": "My gut tells me he tanked the tests on purpose.",
    "note": "TV dialogue · Slang verb 'tank' meaning to fail or perform horribly.",
    "source": "tv_series"
  },
  {
    "id": 113,
    "bangla": "আমার মন / ষষ্ঠ ইন্দ্রিয় বলছে",
    "english": "My gut tells me",
    "category": "slang",
    "example": "I don't know, but my gut tells me he's faking it.",
    "note": "TV dialogue · Trusting your instinct or intuition about a situation.",
    "source": "tv_series"
  },
  {
    "id": 114,
    "bangla": "প্রাপ্য টাকা না দিয়ে ফাঁকি দেওয়া",
    "english": "Stiff someone",
    "category": "slang",
    "example": "Wow. Don't stiff the Girl Scouts for cookies in this neighborhood.",
    "note": "TV dialogue · Refusing to pay someone money or a tip you owe them.",
    "source": "tv_series"
  },
  {
    "id": 115,
    "bangla": "কাউকে ক্রমাগত চাপে রাখা বা কড়া সমালোচনা করা",
    "english": "Ride someone hard",
    "category": "slang",
    "example": "I've always ridden you so hard for making bad choices.",
    "note": "TV dialogue · Constantly lecturing, pushing, or criticizing someone.",
    "source": "tv_series"
  },
  {
    "id": 116,
    "bangla": "ঠিক আছে, আচ্ছা (হালকা কথ্য)",
    "english": "Okey dokey",
    "category": "slang",
    "example": "Thanks for listening. — Okey dokey.",
    "note": "TV dialogue · Playful, casual American way to say 'okay'.",
    "source": "tv_series"
  },
  {
    "id": 117,
    "bangla": "ও এখন পুরোপুরি তোমার / যা করার করো",
    "english": "He's all yours",
    "category": "slang",
    "example": "Barb. Elaine. He's all yours.",
    "note": "TV dialogue · Handing someone over (often humorously) to deal with the consequences.",
    "source": "tv_series"
  },
  {
    "id": 118,
    "bangla": "চুপ কর, ফালতু বকিস না (কড়া অপমানজনক)",
    "english": "Shut your loser hole",
    "category": "uncensored",
    "example": "Shut your loser hole. He's trying to help you.",
    "note": "TV dialogue · Harsh sitcom insult telling someone to shut up immediately.",
    "source": "tv_series"
  },
  {
    "id": 119,
    "bangla": "এখনি বের হয়ে আয়! (রাগের সময় বলা)",
    "english": "Get your ass out here",
    "category": "uncensored",
    "example": "We know you're in there! Get your ass out here, you coward!",
    "note": "TV dialogue · Angry, blunt demand telling someone to come out and face you.",
    "source": "tv_series"
  },
  {
    "id": 120,
    "bangla": "একেবারে ফালতু বা জঘন্য মানুষ",
    "english": "A giant piece of crap",
    "category": "uncensored",
    "example": "Referred to someone as a giant piece of crap walking around.",
    "note": "TV dialogue · Strong insult describing someone worthless or terrible.",
    "source": "tv_series"
  },
  {
    "id": 121,
    "bangla": "একগাদা ডাহা মিথ্যা / বাজে কথা",
    "english": "A load of crap",
    "category": "uncensored",
    "example": "How stupid would someone have to be to believe a load of crap like that?",
    "note": "TV dialogue · Common raw slang dismissing a ridiculous excuse or lie.",
    "source": "tv_series"
  },
  {
    "id": 122,
    "bangla": "খুব বিরক্তিকর বা বাজে ব্যাপার হওয়া",
    "english": "Sucks when it happens",
    "category": "uncensored",
    "example": "Sucks when it happens in a supermarket or a bank.",
    "note": "TV dialogue · Everyday informal slang meaning 'it really stinks / is awful'.",
    "source": "tv_series"
  },
  {
    "id": 123,
    "bangla": "অপমানজনক স্ল্যাং (নারীদের ক্ষেত্রে ব্যবহৃত অশ্লীল শব্দ)",
    "english": "Hos",
    "category": "uncensored",
    "example": "Do not try to steal drinks from flight attendants—watch out for those hos.",
    "note": "TV dialogue · Derogatory slang plural of 'ho'; understand in media, avoid in polite speech.",
    "source": "tv_series"
  },
  {
    "id": 124,
    "bangla": "গোপনে কারো সাথে প্রেম বা শারীরিক সম্পর্কে জড়ানো",
    "english": "Waltzing in the sheets",
    "category": "uncensored",
    "example": "He was seeing me while we were waltzing in the sheets down the hall.",
    "note": "TV dialogue · Playful euphemistic slang for having a romantic or sexual affair.",
    "source": "tv_series"
  }
];
