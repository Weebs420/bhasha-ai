export interface CurriculumTopicItem {
  id: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  title: string;
  subtopics: string;
  coreTheme: string;
  samplePrompt: string;
}

export interface LanguageCurriculum {
  id: string;
  name: string;
  flag: string;
  badge: string;
  intro: string;
  externalLabel: string;
  externalUrl: string;
  topics: CurriculumTopicItem[];
}

export const ALL_LANGUAGE_CURRICULA: LanguageCurriculum[] = [
  {
    "id": "english",
    "name": "English",
    "flag": "🇬🇧",
    "badge": "CEFR A1–C2",
    "intro": "Start with everyday life, work and study, technology, and opinion debates—grouped by difficulty to build vocabulary and fluency step by step.",
    "externalLabel": "Explore BBC Learning English",
    "externalUrl": "https://www.bbc.co.uk/learningenglish",
    "topics": [
      {
        "id": "a1_everyday_routines",
        "level": "beginner",
        "title": "Everyday routines",
        "subtopics": "Morning habits, meals, sleep, and weekend plans.",
        "coreTheme": "Everyday life",
        "samplePrompt": "Tell me about your morning routine. What time do you usually wake up and what do you have for breakfast?"
      },
      {
        "id": "a1_people_places",
        "level": "beginner",
        "title": "People & places",
        "subtopics": "Introductions, family, friends, hometowns, and where you live.",
        "coreTheme": "Everyday life",
        "samplePrompt": "Could you introduce yourself, tell me where your hometown is, and describe what you like about living there?"
      },
      {
        "id": "a1_transactions_travel",
        "level": "beginner",
        "title": "Transactions & travel",
        "subtopics": "Ordering food, shopping, asking for directions, airports, and hotels.",
        "coreTheme": "Everyday life",
        "samplePrompt": "Excuse me, I would like to order a meal and also ask how to get to the nearest train station."
      },
      {
        "id": "a1_interests",
        "level": "beginner",
        "title": "Interests",
        "subtopics": "Favorite foods, music, movies, sports, and hobbies.",
        "coreTheme": "Everyday life",
        "samplePrompt": "What do you enjoy doing in your free time? Tell me about a favorite movie, song, or sport."
      },
      {
        "id": "b1_work_careers",
        "level": "intermediate",
        "title": "Work & careers",
        "subtopics": "Remote vs. office work, job interviews, work-life balance, and meetings.",
        "coreTheme": "Work & study",
        "samplePrompt": "Do you prefer remote work or working in an office? Explain your reasons and how it affects work-life balance."
      },
      {
        "id": "b1_education_growth",
        "level": "intermediate",
        "title": "Education & growth",
        "subtopics": "Online vs. traditional classes, study habits, exams, and practical skills.",
        "coreTheme": "Work & study",
        "samplePrompt": "How do online classes compare with traditional classrooms? Which study habits help you prepare best for exams?"
      },
      {
        "id": "b1_tech_media",
        "level": "intermediate",
        "title": "Tech & media",
        "subtopics": "Social media habits, apps, news stories, and digital privacy.",
        "coreTheme": "Technology",
        "samplePrompt": "Which apps do you use every day, and how do you balance staying informed online with protecting your digital privacy?"
      },
      {
        "id": "b1_culture_lifestyle",
        "level": "intermediate",
        "title": "Culture & lifestyle",
        "subtopics": "Festivals, traditions, health/fitness, and travel experiences.",
        "coreTheme": "Everyday life",
        "samplePrompt": "Tell me about a festival or tradition that matters to you, or a travel experience that taught you something new."
      },
      {
        "id": "c1_economics_business",
        "level": "advanced",
        "title": "Economics & business",
        "subtopics": "Corporations, wealth inequality, markets, and public policy.",
        "coreTheme": "Opinion debates",
        "samplePrompt": "How should public policy balance market growth with addressing wealth inequality? Acknowledge one strong counterpoint."
      },
      {
        "id": "c1_society_ethics",
        "level": "advanced",
        "title": "Society & ethics",
        "subtopics": "Healthcare systems, education reform, human rights, and surveillance.",
        "coreTheme": "Opinion debates",
        "samplePrompt": "Where should a society draw the line between public safety surveillance and individual privacy rights?"
      },
      {
        "id": "c1_science_future",
        "level": "advanced",
        "title": "Science & future",
        "subtopics": "AI in the workplace, climate change, space exploration, and innovation.",
        "coreTheme": "Technology",
        "samplePrompt": "To what extent will AI transform white-collar work over the next decade, and what trade-offs should leaders prepare for?"
      },
      {
        "id": "c1_identity_storytelling",
        "level": "advanced",
        "title": "Identity & storytelling",
        "subtopics": "How language shapes thought, literature, and cultural identity.",
        "coreTheme": "Opinion debates",
        "samplePrompt": "In what ways does switching between Bangla and English shape how you express nuance, humor, or cultural identity?"
      }
    ]
  },
  {
    "id": "japanese",
    "name": "Japanese",
    "flag": "🇯🇵",
    "badge": "JLPT N5–N1",
    "intro": "Progress from Hiragana and Katakana, basic SOV word order, and polite desu/masu forms (JLPT N5–N4) to plain-form speech, giving/receiving verbs, and keigo honorifics (JLPT N3–N1).",
    "externalLabel": "Explore NHK Easy Japanese",
    "externalUrl": "https://www.nhk.or.jp/lesson/",
    "topics": [
      {
        "id": "ja_n5_greetings_identity",
        "level": "beginner",
        "title": "Greetings & identity",
        "subtopics": "Self-introductions (jikoshoukai), nationalities, family terms (in-group vs. out-group), occupations, and basic descriptions.",
        "coreTheme": "Survival basics",
        "samplePrompt": "はじめまして！バングラデシュから来ましたサディヤです。お仕事は何ですか？ご家族について教えてください。"
      },
      {
        "id": "ja_n5_numbers_time_counters",
        "level": "beginner",
        "title": "Numbers, time & counters",
        "subtopics": "Counting systems, days/months, telling time, prices, and common counters (-tsu, -nin, -hon, -mai).",
        "coreTheme": "Daily survival",
        "samplePrompt": "すみません、いま何時ですか？りんごを三つと切手を二枚ください。全部でいくらですか？"
      },
      {
        "id": "ja_n5_food_shopping",
        "level": "beginner",
        "title": "Food & shopping",
        "subtopics": "Ordering at restaurants and convenience stores (konbini), expressing likes/dislikes (suki/kirai), and asking how much something costs.",
        "coreTheme": "Daily survival",
        "samplePrompt": "すみません、コンビニでおにぎりを買いたいです。どんな日本料理が好きですか？"
      },
      {
        "id": "ja_n5_getting_around_routines",
        "level": "beginner",
        "title": "Getting around & routines",
        "subtopics": "Trains and stations, asking for directions, daily schedules, weather, and making simple invitations (-masen ka, -mashou).",
        "coreTheme": "Travel & transit",
        "samplePrompt": "新宿駅へはどうやって行きますか？よかったら、明日いっしょにコーヒーを飲みに行きませんか？"
      },
      {
        "id": "ja_n3_experiences_storytelling",
        "level": "intermediate",
        "title": "Experiences & storytelling",
        "subtopics": "Talking about past trips, hobbies, childhood memories, and explaining reasons or intentions (node, noni, tame ni).",
        "coreTheme": "Storytelling",
        "samplePrompt": "前に行った旅行で一番楽しかったことを教えて。将来日本へ行くために、今どんな勉強をしてる？"
      },
      {
        "id": "ja_n3_health_daily_logistics",
        "level": "intermediate",
        "title": "Health & daily logistics",
        "subtopics": "Explaining symptoms at a clinic or pharmacy, renting an apartment, post office/bank tasks, and handling emergencies.",
        "coreTheme": "Real-world situations",
        "samplePrompt": "昨日からのどが痛くて熱もあるので、病院に行こうと思います。薬局でどう説明すればいいでしょうか？"
      },
      {
        "id": "ja_n3_university_part_time_work",
        "level": "intermediate",
        "title": "University, part-time work & etiquette",
        "subtopics": "Campus life, arubaito (part-time job) interviews, polite requests, apologizing appropriately, and Japanese social customs.",
        "coreTheme": "Workplace & study",
        "samplePrompt": "アルバイトの面接でシフトの希望を伝えるとき、どのように丁寧に頼むのが自然ですか？"
      },
      {
        "id": "ja_n3_pop_culture_modern_life",
        "level": "intermediate",
        "title": "Pop culture & modern life",
        "subtopics": "Anime, manga, J-pop, seasonal festivals (matsuri), regional food, and everyday onomatopoeia (giongo/gitaigo).",
        "coreTheme": "Culture",
        "samplePrompt": "日本の夏祭りやご当地グルメ、アニメの中で、友だちにすすめたいものはありますか？"
      },
      {
        "id": "ja_n2_business_workplace",
        "level": "advanced",
        "title": "Business & workplace Japanese",
        "subtopics": "Client meetings, phone etiquette, business emails, indirect refusals, and navigating vertical workplace hierarchy.",
        "coreTheme": "Keigo & business",
        "samplePrompt": "先方のご提案を丁重にお断りする際、失礼にあたらない謙譲語とクッション言葉を交えて表現してください。"
      },
      {
        "id": "ja_n2_news_economy_society",
        "level": "advanced",
        "title": "News, economy & society",
        "subtopics": "Aging population, work-life balance, education, disaster preparedness, and urban vs. rural trends.",
        "coreTheme": "Formal discourse",
        "samplePrompt": "少子高齢化が進む中、地方創生とワークライフバランスの改善を両立させるには何が必要だとお考えですか？"
      },
      {
        "id": "ja_n2_science_tech_ethics",
        "level": "advanced",
        "title": "Science, tech & ethics",
        "subtopics": "Robotics, AI, environmental policy, digital culture, and media literacy.",
        "coreTheme": "Abstract debate",
        "samplePrompt": "AIやロボットの導入が進展する一方で、雇用とメディアリテラシーの課題にどう向き合うべきでしょうか？"
      },
      {
        "id": "ja_n2_literature_history_dialects",
        "level": "advanced",
        "title": "Literature, history & dialects",
        "subtopics": "Modern Japanese fiction, essays, historical eras, and regional dialects (Kansai-ben).",
        "coreTheme": "Culture & identity",
        "samplePrompt": "近代日本文学の表現や関西弁などの地域方言は、日本語の奥深さや文化的多様性にどう結びついていますか？"
      }
    ]
  },
  {
    "id": "chinese",
    "name": "Chinese",
    "flag": "🇨🇳",
    "badge": "HSK 1–6",
    "intro": "Move from Pinyin, the four tones, and SVO word order to measure words, aspect particles (le, guo, zhe), workplace situations, and four-character idioms (chéngyǔ) across HSK levels.",
    "externalLabel": "Explore HSK Lord Topics",
    "externalUrl": "https://hsklord.com/topics/",
    "topics": [
      {
        "id": "zh_hsk1_greetings_identity",
        "level": "beginner",
        "title": "Greetings & identity",
        "subtopics": "Self-introductions, names, nationalities, family members, and basic descriptions (shì, hěn + adjective).",
        "coreTheme": "Survival basics",
        "samplePrompt": "你好！我叫林达，我是孟加拉国人。你叫什么名字？你家有几口人？"
      },
      {
        "id": "zh_hsk1_numbers_time_dates",
        "level": "beginner",
        "title": "Numbers, time & dates",
        "subtopics": "Counting, money, phone numbers, days of the week, months, birthdays, and telling time.",
        "coreTheme": "Daily survival",
        "samplePrompt": "请问现在几点？你的生日是几月几号？这本书多少钱？"
      },
      {
        "id": "zh_hsk1_food_ordering",
        "level": "beginner",
        "title": "Food & ordering",
        "subtopics": "Ordering dishes (diǎncài) and drinks, asking for the bill, tastes (spicy, sweet), and supermarket shopping.",
        "coreTheme": "Daily survival",
        "samplePrompt": "你好，我想点菜：一碗牛肉面和一杯不加糖的茶，不要太辣。请问怎么买单？"
      },
      {
        "id": "zh_hsk1_getting_around_routines",
        "level": "beginner",
        "title": "Getting around & routines",
        "subtopics": "Daily schedules, weather, transportation (taxi, subway, high-speed train), and asking for directions.",
        "coreTheme": "Travel & transit",
        "samplePrompt": "请问去高铁站怎么走？坐地铁快还是打车快？今天天气怎么样？"
      },
      {
        "id": "zh_hsk3_experiences_travel",
        "level": "intermediate",
        "title": "Experiences & travel",
        "subtopics": "Describing past trips, hobbies, childhood memories, and comparing cities or cultures.",
        "coreTheme": "Storytelling",
        "samplePrompt": "你去过哪些城市？虽然北京冬天很冷，但是我觉得那里的历史文化比很多地方都更有意思。"
      },
      {
        "id": "zh_hsk3_health_daily_logistics",
        "level": "intermediate",
        "title": "Health & daily logistics",
        "subtopics": "Explaining symptoms at a clinic or pharmacy, renting an apartment, banking, and handling mobile apps/deliveries.",
        "coreTheme": "Real-world situations",
        "samplePrompt": "医生，我昨天开始发烧、头疼，可能是因为没休息好。另外，我想问附近哪里可以买药和寄快递？"
      },
      {
        "id": "zh_hsk3_study_work_career",
        "level": "intermediate",
        "title": "Study, work & career",
        "subtopics": "Campus life, job interviews, office communication, teamwork, and expressing pros and cons.",
        "coreTheme": "Workplace & study",
        "samplePrompt": "在面试的时候，你会怎么介绍自己参加团队合作项目的经历以及优缺点？"
      },
      {
        "id": "zh_hsk3_chinese_culture_society",
        "level": "intermediate",
        "title": "Chinese culture & society",
        "subtopics": "Traditional festivals (Spring Festival, Mid-Autumn Festival), tea culture, street food, and modern digital life.",
        "coreTheme": "Culture",
        "samplePrompt": "春节和中秋节有什么特别的习俗？你觉得现代移动支付怎么改变了大家的日常生活？"
      },
      {
        "id": "zh_hsk5_news_economy_society",
        "level": "advanced",
        "title": "News, economy & society",
        "subtopics": "Urban development, education pressure, aging demographics, consumer trends, and environmental policy.",
        "coreTheme": "Formal discourse",
        "samplePrompt": "随着人口老龄化趋势加剧，相关部门必须把绿色发展和教育均衡放在更加突出的位置。"
      },
      {
        "id": "zh_hsk5_business_professional",
        "level": "advanced",
        "title": "Business & professional communication",
        "subtopics": "Negotiations, formal emails/reports, cross-cultural etiquette, and market analysis.",
        "coreTheme": "Workplace & debate",
        "samplePrompt": "在跨国商务谈判中，如何做到既坚持核心原则，又循序渐进地达成互利共赢的协议？"
      },
      {
        "id": "zh_hsk5_science_tech_ethics",
        "level": "advanced",
        "title": "Science, tech & ethics",
        "subtopics": "Artificial intelligence, e-commerce ecosystems, privacy, and media influence.",
        "coreTheme": "Abstract debate",
        "samplePrompt": "人工智能技术已被广泛运用到电商与媒体领域，但隐私保护问题依然不可忽视，您怎么看？"
      },
      {
        "id": "zh_hsk5_history_literature_philosophy",
        "level": "advanced",
        "title": "History, literature & philosophy",
        "subtopics": "Modern Chinese history, classical sayings, regional accents, and reading unadapted articles or fiction.",
        "coreTheme": "Culture & identity",
        "samplePrompt": "你认为古汉语中的成语与哲学思想如何潜移默化地影响当代人的表达方式和价值观？"
      }
    ]
  },
  {
    "id": "french",
    "name": "French",
    "flag": "🇫🇷",
    "badge": "DELF A1–C2",
    "intro": "Move from survival basics and core verbs (être, avoir, aller, faire) to past-tense storytelling, logistics, and subjunctive debates—while mastering liaison, silent letters, and tu vs. vous.",
    "externalLabel": "Explore TV5MONDE French",
    "externalUrl": "https://apprendre.tv5monde.com/",
    "topics": [
      {
        "id": "fr_a1_greetings_identity",
        "level": "beginner",
        "title": "Greetings & identity",
        "subtopics": "Introductions, nationalities, age (avoir expressions), family, and simple descriptions.",
        "coreTheme": "Survival basics",
        "samplePrompt": "Bonjour ! Je m'appelle Nadia, j'ai vingt-deux ans et je viens du Bangladesh. Et vous, comment vous appelez-vous ?"
      },
      {
        "id": "fr_a1_routines_time",
        "level": "beginner",
        "title": "Routines & time",
        "subtopics": "Telling time, days/months, weather, reflexive verbs, and daily habits.",
        "coreTheme": "Daily survival",
        "samplePrompt": "À quelle heure te réveilles-tu le matin et quel temps fait-il chez toi aujourd'hui ?"
      },
      {
        "id": "fr_a1_food_shopping",
        "level": "beginner",
        "title": "Food & shopping",
        "subtopics": "Ordering at a boulangerie or café, groceries, prices, numbers, and clothes.",
        "coreTheme": "Daily survival",
        "samplePrompt": "Bonjour, je voudrais une baguette, du fromage et un café, s'il vous plaît. Ça fait combien ?"
      },
      {
        "id": "fr_a1_getting_around",
        "level": "beginner",
        "title": "Getting around",
        "subtopics": "Directions, trains/buses, hotels, and talking about your neighborhood.",
        "coreTheme": "Travel & transit",
        "samplePrompt": "Excusez-moi, pour aller à la gare la plus proche en métro, par où dois-je passer ?"
      },
      {
        "id": "fr_b1_past_experiences_travel",
        "level": "intermediate",
        "title": "Past experiences & travel",
        "subtopics": "Trips, childhood stories, anecdotes, and summarizing events.",
        "coreTheme": "Storytelling",
        "samplePrompt": "Raconte-moi un voyage dont tu te souviens bien : qu'est-ce qui se passait autour de toi quand tu es arrivé ?"
      },
      {
        "id": "fr_b1_health_practical_hurdles",
        "level": "intermediate",
        "title": "Health & practical hurdles",
        "subtopics": "Pharmacies, symptoms, delays, lost items, and polite complaints.",
        "coreTheme": "Real-world situations",
        "samplePrompt": "Bonjour, mon train a été retardé et j'ai perdu ma valise. Pourriez-vous m'aider à faire une réclamation ?"
      },
      {
        "id": "fr_b1_study_work_housing",
        "level": "intermediate",
        "title": "Study, work & housing",
        "subtopics": "Interviews, emails, meetings, renting a flat, and university life.",
        "coreTheme": "Workplace & study",
        "samplePrompt": "Si j'obtins ce stage, je m'installerais près de l'université. Pouvez-vous me parler de l'appartement que vous louez ?"
      },
      {
        "id": "fr_b1_culture_social_life",
        "level": "intermediate",
        "title": "Culture & social life",
        "subtopics": "Cinema, music, festivals, sports, and everyday habits across the Francophone world.",
        "coreTheme": "Culture",
        "samplePrompt": "Quels films, artistes ou fêtes représentent le mieux la vie quotidienne dans la francophonie selon toi ?"
      },
      {
        "id": "fr_c1_society_geopolitics",
        "level": "advanced",
        "title": "Society & geopolitics",
        "subtopics": "Housing, healthcare, education reform, immigration, and international relations.",
        "coreTheme": "Abstract debate",
        "samplePrompt": "Bien que la réforme de l'éducation soit ambitieuse, il faut que les gouvernements répondent d'abord à la crise du logement."
      },
      {
        "id": "fr_c1_business_economics",
        "level": "advanced",
        "title": "Business & economics",
        "subtopics": "Negotiation, corporate strategy, labor policy, and trade.",
        "coreTheme": "Workplace & debate",
        "samplePrompt": "Avant que nous ne signions cet accord commercial, conviendrait-il de revoir nos engagements sur le droit du travail ?"
      },
      {
        "id": "fr_c1_science_tech_ethics",
        "level": "advanced",
        "title": "Science, tech & ethics",
        "subtopics": "AI, surveillance, climate policy, and media literacy.",
        "coreTheme": "Abstract debate",
        "samplePrompt": "À moins que l'on ne renforce l'éducation aux médias, je doute que le public puisse résister aux manipulations liées à l'IA."
      },
      {
        "id": "fr_c1_literature_francophonie",
        "level": "advanced",
        "title": "Literature & Francophonie",
        "subtopics": "Regional varieties (France, Québec, Belgium, Switzerland, West/North Africa), history, and essays.",
        "coreTheme": "Culture & identity",
        "samplePrompt": "Comment les variétés régionales en France, au Québec, en Belgique, en Suisse et en Afrique francophone renouvellent-elles la littérature ?"
      }
    ]
  },
  {
    "id": "spanish",
    "name": "Spanish",
    "flag": "🇪🇸",
    "badge": "DELE A1–C2",
    "intro": "Progress from survival basics and high-frequency verbs (ser/estar, tener, ir) to past-tense storytelling, workplace situations, and subjunctive debates.",
    "externalLabel": "Explore Instituto Cervantes",
    "externalUrl": "https://www.cervantes.org",
    "topics": [
      {
        "id": "es_a1_greetings_identity",
        "level": "beginner",
        "title": "Greetings & identity",
        "subtopics": "Introductions, nationalities, professions, family, and describing people (ser vs. estar).",
        "coreTheme": "Survival basics",
        "samplePrompt": "¡Hola! Me llamo Ana y soy de Bangladés. ¿De dónde eres tú y cómo es tu familia?"
      },
      {
        "id": "es_a1_daily_life_routines",
        "level": "beginner",
        "title": "Daily life & routines",
        "subtopics": "Telling time, days/months, weather, reflexive verbs (levantarse, ducharse), and household chores.",
        "coreTheme": "Daily survival",
        "samplePrompt": "¿A qué hora te levantas normalmente y qué haces por la mañana antes de estudiar o trabajar?"
      },
      {
        "id": "es_a1_food_shopping",
        "level": "beginner",
        "title": "Food & shopping",
        "subtopics": "Ordering at a café/restaurant (la cuenta, quisiera), groceries, numbers, prices, and clothing sizes.",
        "coreTheme": "Daily survival",
        "samplePrompt": "Buenas tardes, quisiera un café con leche y una empanada. ¿Cuánto cuesta y me trae la cuenta, por favor?"
      },
      {
        "id": "es_a1_getting_around",
        "level": "beginner",
        "title": "Getting around",
        "subtopics": "Asking for directions, public transit, booking a hotel, and describing your neighborhood or city.",
        "coreTheme": "Travel & transit",
        "samplePrompt": "Disculpe, ¿dónde está la estación de metro más cercana y cómo puedo llegar al centro?"
      },
      {
        "id": "es_b1_past_experiences_travel",
        "level": "intermediate",
        "title": "Past experiences & travel",
        "subtopics": "Childhood memories, vacations, funny anecdotes, and narrating a sequence of events.",
        "coreTheme": "Storytelling",
        "samplePrompt": "Cuéntame sobre un viaje inolvidable que hiciste: ¿qué pasaba alrededor y qué ocurrió al final?"
      },
      {
        "id": "es_b1_health_emergencies",
        "level": "intermediate",
        "title": "Health & emergencies",
        "subtopics": "Visiting a doctor/pharmacy, describing symptoms (me duele...), and handling lost items or delays.",
        "coreTheme": "Real-world situations",
        "samplePrompt": "Doctor, desde ayer me duele mucho la garganta y tengo fiebre. ¿Qué me recomienda tomar?"
      },
      {
        "id": "es_b1_university_work_bureaucracy",
        "level": "intermediate",
        "title": "University, work & bureaucracy",
        "subtopics": "Writing emails, job interviews, office routines, renting an apartment, and student life.",
        "coreTheme": "Workplace & study",
        "samplePrompt": "Le escribo para confirmar la entrevista de mañana y preguntar si necesitan algún documento adicional."
      },
      {
        "id": "es_b1_culture_social_life",
        "level": "intermediate",
        "title": "Culture & social life",
        "subtopics": "Traditions, holidays, cinema, music, sports, and comparing customs across Spain and Latin America.",
        "coreTheme": "Culture",
        "samplePrompt": "¿Qué tradiciones o fiestas son más importantes en tu país y cómo se comparan con España o Latinoamérica?"
      },
      {
        "id": "es_c1_society_current_affairs",
        "level": "advanced",
        "title": "Society & current affairs",
        "subtopics": "Housing costs, education systems, immigration, healthcare, and environmental policy.",
        "coreTheme": "Abstract debate",
        "samplePrompt": "Si el gobierno redujera los impuestos a la vivienda sostenible, ¿cree usted que mejoraría el acceso para los jóvenes?"
      },
      {
        "id": "es_c1_business_economics",
        "level": "advanced",
        "title": "Business & economics",
        "subtopics": "Entrepreneurship, global trade, remote work culture, and negotiation phrasing.",
        "coreTheme": "Workplace & debate",
        "samplePrompt": "A menos que adaptemos el modelo de trabajo remoto con metas claras, dudo que mantengamos la productividad actual."
      },
      {
        "id": "es_c1_tech_media_ethics",
        "level": "advanced",
        "title": "Tech, media & ethics",
        "subtopics": "Artificial intelligence, social media influence, privacy, and misinformation.",
        "coreTheme": "Abstract debate",
        "samplePrompt": "Ojalá las plataformas digitales asumieran mayor responsabilidad frente a la desinformación sin censurar el debate abierto."
      },
      {
        "id": "es_c1_literature_history_identity",
        "level": "advanced",
        "title": "Literature, history & identity",
        "subtopics": "Regional dialects (vosotros vs. ustedes, voseo), historical turning points, and Hispanic literature.",
        "coreTheme": "Culture & identity",
        "samplePrompt": "¿Cómo influye el uso del voseo o del vosotros en la identidad cultural y la literatura contemporánea hispanohablante?"
      }
    ]
  },
  {
    "id": "portuguese",
    "name": "Portuguese",
    "flag": "🇧🇷",
    "badge": "CELPE A1–C2",
    "intro": "Progress from nasal vowels and everyday verbs (ser/estar, ter, ir) to storytelling, workplace interactions, and future subjunctive debates—watch out for Spanish false friends (falsos cognatos).",
    "externalLabel": "Explore Instituto Camões",
    "externalUrl": "https://www.instituto-camoes.pt",
    "topics": [
      {
        "id": "pt_a1_greetings_identity",
        "level": "beginner",
        "title": "Greetings & identity",
        "subtopics": "Introductions, nationalities, professions, family, and describing people (ser vs. estar).",
        "coreTheme": "Survival basics",
        "samplePrompt": "Olá! Eu me chamo Rafi e sou de Bangladesh. De onde você é e como é a sua família?"
      },
      {
        "id": "pt_a1_daily_life_routines",
        "level": "beginner",
        "title": "Daily life & routines",
        "subtopics": "Telling time, days/months, weather, reflexive verbs (acordar, levantar-se), and home life.",
        "coreTheme": "Daily survival",
        "samplePrompt": "A que horas você acorda normalmente e o que faz de manhã antes de estudar ou trabalhar?"
      },
      {
        "id": "pt_a1_food_shopping",
        "level": "beginner",
        "title": "Food & shopping",
        "subtopics": "Ordering at a padaria or restaurant, groceries, numbers, prices, and clothing sizes.",
        "coreTheme": "Daily survival",
        "samplePrompt": "Boa tarde! Queria um café e um pão de queijo na padaria. Quanto fica tudo, por favor?"
      },
      {
        "id": "pt_a1_getting_around",
        "level": "beginner",
        "title": "Getting around",
        "subtopics": "Asking for directions, public transit, hotels, and describing your city or neighborhood.",
        "coreTheme": "Travel & transit",
        "samplePrompt": "Com licença, onde fica a estação de metrô mais próxima e como chego pelo caminho mais rápido?"
      },
      {
        "id": "pt_b1_past_experiences_travel",
        "level": "intermediate",
        "title": "Past experiences & travel",
        "subtopics": "Childhood memories, trips, anecdotes, and narrating events smoothly.",
        "coreTheme": "Storytelling",
        "samplePrompt": "Conta para mim uma viagem marcante: o que acontecia ao seu redor e como terminou a história?"
      },
      {
        "id": "pt_b1_health_practical_hurdles",
        "level": "intermediate",
        "title": "Health & practical hurdles",
        "subtopics": "Visiting a doctor/pharmacy, describing symptoms (estou com dor de...), and handling delays or lost items.",
        "coreTheme": "Real-world situations",
        "samplePrompt": "Doutor, estou com dor de cabeça e garganta desde ontem. O que devo tomar para melhorar?"
      },
      {
        "id": "pt_b1_study_work_bureaucracy",
        "level": "intermediate",
        "title": "Study, work & bureaucracy",
        "subtopics": "Writing polite emails, job interviews, renting an apartment, and navigating visas or residency paperwork.",
        "coreTheme": "Workplace & study",
        "samplePrompt": "Escrevo para confirmar a entrevista de emprego amanhã e perguntar quais documentos devo levar para o visto."
      },
      {
        "id": "pt_b1_culture_social_life",
        "level": "intermediate",
        "title": "Culture & social life",
        "subtopics": "Music (samba, fado, MPB), festivals, football, food culture, and differences between Brazil and Portugal.",
        "coreTheme": "Culture",
        "samplePrompt": "Quais diferenças culturais ou musicais você mais nota entre o Brasil (samba, MPB) e Portugal (fado)?"
      },
      {
        "id": "pt_c1_society_current_affairs",
        "level": "advanced",
        "title": "Society & current affairs",
        "subtopics": "Urbanization, housing, education, public health, and environmental policy in the Lusophone world.",
        "coreTheme": "Abstract debate",
        "samplePrompt": "Quando eu for analisar políticas de habitação urbana, quais compromissos ambientais não podemos ignorar?"
      },
      {
        "id": "pt_c1_business_economics",
        "level": "advanced",
        "title": "Business & economics",
        "subtopics": "Global trade, startups, remote work culture, and professional negotiation phrasing.",
        "coreTheme": "Workplace & debate",
        "samplePrompt": "Se eu tiver de negociar um contrato remoto internacional, que termos garantem confiança para ambos os lados?"
      },
      {
        "id": "pt_c1_tech_media_ethics",
        "level": "advanced",
        "title": "Tech, media & ethics",
        "subtopics": "AI in the workplace, digital privacy, social media, and journalism.",
        "coreTheme": "Abstract debate",
        "samplePrompt": "É essencial os jornalistas verificarem fontes antes de publicarem conteúdos gerados por inteligência artificial."
      },
      {
        "id": "pt_c1_literature_history_dialects",
        "level": "advanced",
        "title": "Literature, history & dialects",
        "subtopics": "Lusophone history across Brazil, Portugal, and PALOP nations (Angola, Mozambique, Cape Verde), plus regional slang and accents.",
        "coreTheme": "Culture & identity",
        "samplePrompt": "Como o uso de você e tu e os sotaques dos países da CPLP (Brasil, Portugal, Angola, Moçambique, Cabo Verde) enriquecem a língua?"
      }
    ]
  },
  {
    "id": "german",
    "name": "German",
    "flag": "🇩🇪",
    "badge": "Goethe A1–C2",
    "intro": "Progress from noun genders (der/die/das) and V2 word order to past-tense storytelling, university and workplace bureaucracy, and academic debates across all four German cases.",
    "externalLabel": "Explore DW Learn German",
    "externalUrl": "https://learngerman.dw.com/",
    "topics": [
      {
        "id": "de_a1_greetings_identity",
        "level": "beginner",
        "title": "Greetings & identity",
        "subtopics": "Introductions, countries/languages, family, professions, and formal vs. informal address (Sie vs. du).",
        "coreTheme": "Survival basics",
        "samplePrompt": "Guten Tag! Ich heiße Karim und komme aus Bangladesch. Woher kommen Sie und was machen Sie beruflich?"
      },
      {
        "id": "de_a1_daily_life_routines",
        "level": "beginner",
        "title": "Daily life & routines",
        "subtopics": "Telling time, days/months, weather, schedules, and household tasks.",
        "coreTheme": "Daily survival",
        "samplePrompt": "Wann stehst du morgens auf und wann kaufst du am Wochenende normalerweise ein?"
      },
      {
        "id": "de_a1_food_shopping",
        "level": "beginner",
        "title": "Food & shopping",
        "subtopics": "Ordering at a bakery (Bäckerei) or restaurant, supermarket groceries, prices, numbers, and clothing.",
        "coreTheme": "Daily survival",
        "samplePrompt": "Guten Morgen! Ich möchte gern ein Brötchen und einen Kaffee in der Bäckerei bestellen. Was kostet das zusammen?"
      },
      {
        "id": "de_a1_getting_around",
        "level": "beginner",
        "title": "Getting around",
        "subtopics": "Public transit (U-Bahn, S-Bahn, Deutsche Bahn), asking for directions, appointments (Termine), and describing your apartment or city.",
        "coreTheme": "Travel & transit",
        "samplePrompt": "Entschuldigung, wie komme ich mit der U-Bahn oder S-Bahn am schnellsten zum Hauptbahnhof?"
      },
      {
        "id": "de_b1_past_experiences_travel",
        "level": "intermediate",
        "title": "Past experiences & travel",
        "subtopics": "Childhood memories, vacations, anecdotes, and narrating events clearly.",
        "coreTheme": "Storytelling",
        "samplePrompt": "Erzähl mir von einer Reise, an die du dich gern erinnerst: Was ist dort passiert und warum war sie besonders?"
      },
      {
        "id": "de_b1_health_appointments",
        "level": "intermediate",
        "title": "Health & appointments",
        "subtopics": "Calling a doctor (Arzttermin), visiting an Apotheke, describing symptoms, and handling insurance or emergencies.",
        "coreTheme": "Real-world situations",
        "samplePrompt": "Guten Tag, ich brauche dringend einen Arzttermin, weil ich seit gestern Halsschmerzen und Fieber habe."
      },
      {
        "id": "de_b1_university_work_bureaucracy",
        "level": "intermediate",
        "title": "University, work & bureaucracy",
        "subtopics": "University enrollment, Anmeldung (city registration), renting a WG (shared flat), CVs (Lebenslauf), job interviews, and workplace emails.",
        "coreTheme": "Workplace & study",
        "samplePrompt": "Ich habe nächste Woche ein Vorstellungsgespräch und muss vorher noch meine Anmeldung und einen WG-Besichtigungstermin organisieren."
      },
      {
        "id": "de_b1_culture_society",
        "level": "intermediate",
        "title": "Culture & society",
        "subtopics": "Holidays, recycling/sustainability (Mülltrennung), sports, media, and daily life across Germany, Austria, and Switzerland (DACH).",
        "coreTheme": "Culture",
        "samplePrompt": "Was fällt dir an der Mülltrennung, den Feiertagen und dem Alltag in Deutschland, Österreich und der Schweiz (DACH) besonders auf?"
      },
      {
        "id": "de_c1_university_academic_discourse",
        "level": "advanced",
        "title": "University & academic discourse",
        "subtopics": "Presenting arguments, writing structured essays, summarizing research, and participating in seminars.",
        "coreTheme": "Academic debate",
        "samplePrompt": "Die Autorin argumentiert im Seminar, die vorgestellte Studie zeige klare Grenzen der bisherigen Methodik."
      },
      {
        "id": "de_c1_politics_economy_society",
        "level": "advanced",
        "title": "Politics, economy & society",
        "subtopics": "Social market economy, housing markets, energy transition (Energiewende), demographic change, and European Union policy.",
        "coreTheme": "Abstract debate",
        "samplePrompt": "Angesichts der Energiewende und des demografischen Wandels müsste die soziale Marktwirtschaft schneller modernisiert werden."
      },
      {
        "id": "de_c1_science_tech_ethics",
        "level": "advanced",
        "title": "Science, tech & ethics",
        "subtopics": "Artificial intelligence, data privacy (Datenschutz), industrial innovation, and digital transformation.",
        "coreTheme": "Abstract debate",
        "samplePrompt": "Wie lässt sich der strenge Datenschutz in Deutschland mit der Innovationsfähigkeit beim Einsatz künstlicher Intelligenz vereinbaren?"
      },
      {
        "id": "de_c1_history_literature_dialects",
        "level": "advanced",
        "title": "History, literature & dialects",
        "subtopics": "Modern German history, literature/philosophy, and regional varieties (Austrian and Swiss Standard German).",
        "coreTheme": "Culture & identity",
        "samplePrompt": "Welche Rolle spielen österreichisches und schweizerisches Hochdeutsch für das kulturelle Selbstverständnis im deutschsprachigen Raum?"
      }
    ]
  }
];
