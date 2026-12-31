import { GrammarTopic, NewsItem } from '../types';

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'honorifics',
    categoryKey: 'Honorifics (আপনি/তুমি/তুই)',
    title: 'সর্বনাম ও ক্রিয়ার রূপান্তর (Honorifics & Verbs)',
    subtitle: 'Formal vs Informal vs Intimate Registers',
    description:
      'Bangla changes pronouns and verb suffixes strictly based on respect, social distance, and intimacy.',
    comparisons: [
      {
        category: 'আনুষ্ঠানিক (Formal)',
        item1Label: 'Pronoun',
        item1Value: 'আপনি / আপনারা',
        item2Label: 'Verb (করা)',
        item2Value: 'করেন / করছেন',
        note: 'Used with elders, strangers, superiors, and in official business.',
      },
      {
        category: 'সাধারণ (Informal)',
        item1Label: 'Pronoun',
        item1Value: 'তুমি / তোমরা',
        item2Label: 'Verb (করা)',
        item2Value: 'করো / করছো',
        note: 'Used with friends, peers, classmates, and familiar associates.',
      },
      {
        category: 'ঘনিষ্ঠ (Intimate)',
        item1Label: 'Pronoun',
        item1Value: 'তুই / তোরা',
        item2Label: 'Verb (করা)',
        item2Value: 'করিস / করছিস',
        note: 'Reserved for closest childhood friends, younger siblings, or strong emotion.',
      },
    ],
    tips: [
      "Never use 'তুই' with anyone older than you or in public offices.",
      "In American English, these honorifics translate via tone and word choice (e.g. 'Would you mind' vs 'Can you' vs 'Do this').",
    ],
  },
  {
    id: 'sadhu-cholito',
    categoryKey: 'Sadhu vs Cholito',
    title: 'সাধু বনাম চলিত ভাষা (Sadhu vs. Cholito)',
    subtitle: 'Spoken Modern Bangla vs Archival Literary Style',
    description:
      'Native speakers always use চলিত (Cholito). সাধু (Sadhu) is archaic and only found in historical texts and old legal deeds.',
    comparisons: [
      {
        category: 'ক্রিয়া (Verbs)',
        item1Label: 'সাধু (Archival)',
        item1Value: 'খাইতেছি, গিয়াছে, করিব',
        item2Label: 'চলিত (Spoken)',
        item2Value: 'খাচ্ছি, গেছে, করব',
        note: 'Always use contracted spoken forms in conversations.',
      },
      {
        category: 'সর্বনাম (Pronouns)',
        item1Label: 'সাধু (Archival)',
        item1Value: 'তাহারা, উহাদের, কাহাকে',
        item2Label: 'চলিত (Spoken)',
        item2Value: 'তারা, ওদের, কাকে',
        note: 'Simplified spoken pronouns prevent sounding robotic.',
      },
      {
        category: 'বিশেষ্য (Nouns)',
        item1Label: 'সাধু (Tatsama)',
        item1Value: 'মস্তক, চক্ষু, হস্ত',
        item2Label: 'চলিত (Common)',
        item2Value: 'মাথা, চোখ, হাত',
        note: 'Common tadbhava nouns are standard in day-to-day life.',
      },
    ],
    tips: [
      'Mixing Sadhu and Cholito verbs in one sentence is called ‘গুরুচণ্ডালী দোষ’ (linguistic solecism).',
    ],
  },
  {
    id: 'dhaka-kolkata',
    categoryKey: 'Dhaka vs Kolkata',
    title: 'বাংলাদেশি বনাম পশ্চিমবঙ্গীয় বাংলা (Dhaka vs Kolkata)',
    subtitle: 'Key Vocabulary Differences Across Borders',
    description:
      'While mutually intelligible, daily spoken vocabulary differs distinctly between Bangladesh and West Bengal (Kolkata).',
    comparisons: [
      { category: 'Drinking Water', item1Label: 'Bangladesh', item1Value: 'পানি (Pani)', item2Label: 'Kolkata', item2Value: 'জল (Jol)', note: '‘পানি’ is standard throughout Bangladesh.' },
      { category: 'Bathing / Shower', item1Label: 'Bangladesh', item1Value: 'গোসল (Goshol)', item2Label: 'Kolkata', item2Value: 'স্নান (Snan)', note: 'Everyday term for taking a shower.' },
      { category: 'Invitation', item1Label: 'Bangladesh', item1Value: 'দাওয়াত (Dawat)', item2Label: 'Kolkata', item2Value: 'নিমন্ত্রণ (Nimontron)', note: 'Standard for weddings, parties, or home feasts.' },
      { category: 'Elder Sibling', item1Label: 'Bangladesh', item1Value: 'ভাইয়া / আপু', item2Label: 'Kolkata', item2Value: 'দাদা / দিদি', note: 'Universal respectful title across Bangladesh.' },
      { category: 'Table Salt', item1Label: 'Bangladesh', item1Value: 'লবণ (Lobon)', item2Label: 'Kolkata', item2Value: 'নুন (Nun)', note: 'Used in markets and home dining.' },
    ],
    tips: [
      'Bangladeshis widely address shopkeepers and rickshaw drivers affectionately as ‘মামা’ (uncle/bro) or ‘বস’ (boss).',
    ],
  },
  {
    id: 'emphatics',
    categoryKey: 'Emphatics & Tags',
    title: 'পদাশ্রিত নির্দেশক ও জোর দেওয়ার অব্যয় (Emphatics & Tags)',
    subtitle: 'Definiteness and Nuanced Spoken Tags',
    description:
      'Native speech relies heavily on enclitic particles for definiteness and emotional weight.',
    comparisons: [
      { category: 'Definiteness (টা / টি)', item1Label: 'Indefinite', item1Value: 'বই দাও (Give a book)', item2Label: 'Definite', item2Value: 'বইটা দাও (Give the book)', note: '‘-টা’ specifies a particular item or adds warmth.' },
      { category: 'Exclusivity (-ই)', item1Label: 'General', item1Value: 'আমি যাব (I will go)', item2Label: 'Emphatic', item2Value: 'আমিই যাব (Only I will go)', note: '‘-ই’ isolates the subject as the sole actor.' },
      { category: 'Inclusion (-ও)', item1Label: 'General', item1Value: 'আমি যাব (I will go)', item2Label: 'Inclusive', item2Value: 'আমিও যাব (I will also go)', note: "‘-ও’ acts like 'too', 'as well', or 'even'." },
    ],
    tips: [
      "Tag questions like ‘তাই না?’ (right?), ‘বুঝলা?’ (got it?), and ‘নাকি?’ (or what?) keep casual conversations flowing naturally.",
    ],
  },
  {
    id: 'slang',
    categoryKey: 'Slang & Idioms',
    title: 'কমন স্ল্যাং ও প্রাত্যহিক কথ্য ভাষা (Modern Slang & Idioms)',
    subtitle: 'Dhaka Street Slang, Pop Culture & Colloquialisms',
    description:
      'Conversational spoken Bangla amongst friends and youth features colorful colloquial expressions that standard textbooks never teach.',
    comparisons: [
      { category: 'Stress & Relief', item1Label: 'Standard', item1Value: 'অনেক ঝামেলা / চাপ', item2Label: 'Slang', item2Value: 'অনেক প্যারা (Para) / চিল (Chill)', note: "'প্যারা নাই চিল' (No stress, chill out) is the most common youth motto." },
      { category: 'Excellence & Fire', item1Label: 'Standard', item1Value: 'অসাধারণ / চমৎকার', item2Label: 'Slang', item2Value: 'আগুন (Fire) / কাপায় দিছে (Rocked it)', note: 'Used when an outfit, food, or musical performance is top-tier.' },
      { category: 'Exaggeration / Boasting', item1Label: 'Standard', item1Value: 'মিথ্যা কথা বলা', item2Label: 'Slang', item2Value: 'চাপাবাজি / ফাও কথা', note: "'চাপা মারিস না' means 'Stop bluffing / bragging'." },
      { category: 'Addressing Friends', item1Label: 'Standard', item1Value: 'বন্ধু / ভাই', item2Label: 'Slang', item2Value: 'মামা (Mama) / ব্রো (Bro) / দোস্ত (Dost)', note: "'মামা' is universally used for friends, street vendors, and conductors." },
    ],
    tips: [
      'Use youth slang strictly in informal situations with peers; avoid slang in professional or elder settings.',
      "The app's 'Casual' tone register automatically incorporates these natural colloquialisms.",
    ],
  },
  {
    id: 'sov',
    categoryKey: 'Sentence Structure',
    title: 'বাংলা বাক্য গঠন ও পদক্রম (SOV Sentence Structure)',
    subtitle: 'Subject + Object + Verb vs English SVO',
    description:
      'Bangla sentences place the verb at the very end of the clause, and use postpositions rather than English prepositions.',
    comparisons: [
      { category: 'Basic Word Order', item1Label: 'English (SVO)', item1Value: 'I [S] eat [V] rice [O]', item2Label: 'Bangla (SOV)', item2Value: 'আমি [S] ভাত [O] খাই [V]', note: 'The action verb consistently sits at the clause boundary.' },
      { category: 'Prepositions vs Postpositions', item1Label: 'English (Before)', item1Value: 'on the table, with him', item2Label: 'Bangla (After)', item2Value: 'টেবিলের উপরে, তার সাথে', note: 'Location and accompaniment markers attach after the noun.' },
      { category: 'Negative Construction', item1Label: 'English (Before Verb)', item1Value: 'I do not know', item2Label: 'Bangla (End of Clause)', item2Value: 'আমি জানি না', note: 'The negative marker ‘না’ goes after the verb in spoken sentences.' },
    ],
    tips: [
      "When speaking English, Bengalis often place time words first (e.g. 'Yesterday I went'); native Bangla sentences flexibly place time words at the front (e.g. 'কালকে আমি গিয়েছিলাম').",
    ],
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 1,
    sourceUrl: 'https://www.prothomalo.com',
    sourceName: 'Prothom Alo',
    titleBn: 'মেট্রোরেলের নতুন রুটের কাজ দ্রুত গতিতে এগিয়ে চলছে',
    titleEn: 'Dhaka Metro Rail Expansion Proceeds at Rapid Pace on New Route',
    summaryBn: 'রাজধানীর যানজট নিরসনে নতুন স্টেশনগুলোর আধুনিকায়ন এবং পরীক্ষামূলক চলাচল আগামী মাসেই শুরু হওয়ার ঘোষণা দেওয়া হয়েছে।',
    summaryEn: 'Authorities announced trial runs and modernization for new stations starting next month to significantly ease capital traffic congestion.',
    publishedTimeAgo: '2h ago',
  },
  {
    id: 2,
    sourceUrl: 'https://bdnews24.com',
    sourceName: 'BDNews24',
    titleBn: 'তথ্যপ্রযুক্তি খাতে বাংলাদেশি তরুণদের বৈশ্বিক সাফল্য বৃদ্ধি পাচ্ছে',
    titleEn: 'Bangladeshi Tech Talents Make Greater Global Strides in Software & AI',
    summaryBn: 'আন্তর্জাতিক শীর্ষ প্রযুক্তি প্রতিষ্ঠানগুলোতে দেশি প্রকৌশলীদের অবদান এবং দেশীয় স্টার্টআপে বিদেশি বিনিয়োগ নতুন রেকর্ড ছুঁয়েছে।',
    summaryEn: 'Contributions from local software engineers at leading international tech firms and foreign startup investments have set record highs.',
    publishedTimeAgo: '5h ago',
  },
  {
    id: 3,
    sourceUrl: 'https://www.dhakatribune.com',
    sourceName: 'Dhaka Tribune',
    titleBn: 'সুন্দরবনের জীববৈচিত্র্য সংরক্ষণে পরিবেশবান্ধব নতুন নীতিমালা কার্যকর',
    titleEn: 'Eco-Friendly Conservation Policies Enacted to Safeguard Sundarbans Biodiversity',
    summaryBn: 'ম্যানগ্রোভ বনের বেঙ্গল টাইগার ও বিপন্ন জলজ প্রাণীদের রক্ষায় ট্যুরিজম ও বাণিজ্যিক নৌ চলাচলে কঠোর নজরদারি আরোপ।',
    summaryEn: 'Stricter surveillance on tourism and commercial vessel traffic takes effect to protect Bengal tigers and endangered aquatic wildlife in the mangrove delta.',
    publishedTimeAgo: '9h ago',
  },
  {
    id: 4,
    sourceUrl: 'https://www.banglanews24.com',
    sourceName: 'Banglanews24',
    titleBn: 'চট্টগ্রাম সমুদ্রবন্দরে কনটেইনার হ্যান্ডলিংয়ে নতুন মাইলফলক অর্জন',
    titleEn: 'Chattogram Seaport Sets New Operational Milestone in Container Cargo Handling',
    summaryBn: 'আধুনিক টার্মিনাল চালু ও স্বয়ংক্রিয় কাস্টমস স্ক্যানিং সুবিধার কারণে পণ্য খালাসের সময় অর্ধেকে নেমে এসেছে।',
    summaryEn: 'Automated customs scanning and expanded modern berths have cut cargo turnaround times in half, boosting regional trade efficiency.',
    publishedTimeAgo: '14h ago',
  },
  {
    id: 5,
    sourceUrl: 'https://www.thedailystar.net',
    sourceName: 'The Daily Star',
    titleBn: 'কৃষি খাতে ন্যানো-প্রযুক্তির ব্যবহার: খাদ্য উৎপাদনে নতুন বিপ্লবের সম্ভাবনা',
    titleEn: 'Nanotechnology in Agriculture: Promising Breakthroughs for Crop Yields in Bangladesh',
    summaryBn: 'খরা ও লবণাক্ততা সহনশীল ধানের নতুন জাত উদ্ভাবনে গবেষকরা উল্লেখযোগ্য অগ্রগতি দাবি করেছেন।',
    summaryEn: 'Researchers report significant progress in developing drought- and salinity-tolerant rice varieties suitable for changing climate conditions.',
    publishedTimeAgo: '1d ago',
  },
];
