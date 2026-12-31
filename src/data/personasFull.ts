import { UserPersona } from '../types';

export type ExtendedUserPersona = UserPersona & { segmentLabel?: string; bio?: string; samplePhrase?: string };

export const ALL_USER_PERSONAS: ExtendedUserPersona[] = [
  {
    "id": "persona_tariq",
    "name": "Tariq Hasan",
    "role": "Backend Software Engineer · Dhaka, Bangladesh (Remote US Team)",
    "goal": "Sound like a natural, confident teammate in Slack threads without overthinking phrasing.",
    "quote": "When I say 'আজকে অনেক প্যারা গেছে', I don't want 'today much trouble went'—I want 'today was super hectic'.",
    "image": "/assets/images/img_persona_tariq.jpg",
    "recommendedTab": "practice",
    "segmentLabel": "Bilingual Tech Commuters",
    "bio": "Tariq works remotely for a distributed engineering team across Dhaka and Austin. During daily standups and Slack chats he constantly switches between colloquial Dhaka Bangla, Banglish shorthand, and natural American English—often translating idioms or hurried thoughts on mobile while commuting.",
    "samplePhrase": "ভাই, এই bug টা fix করতে গিয়ে পুরা প্যারা খেয়ে গেছি, একটু chill করে তারপর deploy দিচ্ছি।"
  },
  {
    "id": "persona_maya",
    "name": "Maya Sen",
    "role": "Undergraduate Media Student · London, UK (Second-Gen Diaspora)",
    "goal": "Feel proud and culturally connected when speaking Bangla with family across generations.",
    "quote": "My grandma laughs kindly when I mix up তুমি and আপনি, but I still wish I had a safety net before hitting send.",
    "image": "/assets/images/img_persona_maya.jpg",
    "recommendedTab": "vocab",
    "segmentLabel": "Diaspora & Heritage Speakers",
    "bio": "Born in London to parents from Sylhet and Kolkata, Maya understands everyday spoken Bangla at home but hesitates when texting grandparents or visiting relatives. She struggles most with picking the right politeness register (তুই vs. তুমি vs. আপনি) and reading unfamiliar Bengali script fluently.",
    "samplePhrase": "Grandma, I'm so sorry I called late—I was stuck studying at the library all evening."
  },
  {
    "id": "persona_rahim",
    "name": "Md. Rahim Uddin",
    "role": "Garment & Spice Export Merchant · Chattogram, Bangladesh",
    "goal": "Respond promptly to international buyers in their own language with professional courtesy.",
    "quote": "When a buyer in Jeddah texts me in Arabic, I don't even know which keyboard it is—Auto-Detect saves me ten minutes.",
    "image": "/assets/images/img_persona_rahim.jpg",
    "recommendedTab": "translate",
    "segmentLabel": "Multilingual Trade & Travelers",
    "bio": "Rahim manages wholesale buyer relationships across Dubai, Madrid, and Singapore from his Chattogram office and on factory floors with patchy 4G. He needs an uncomplicated Any-to-Any translator that auto-detects incoming buyer messages and translates his replies politely and reliably even offline.",
    "samplePhrase": "السلام عليكم، هل يمكننا تأكيد موعد شحن البضاعة هذا الأسبوع؟"
  },
  {
    "id": "persona_elena",
    "name": "Elena Vance",
    "role": "Documentary Filmmaker & Field Researcher · Kolkata & Dhaka (Traveling)",
    "goal": "Capture interviewees' authentic voice without flattening humor, grit, or regional identity.",
    "quote": "If an interviewee uses raw street slang to express frustration, censoring it destroys the emotional truth of the scene.",
    "image": "/assets/images/img_persona_elena.jpg",
    "recommendedTab": "guide",
    "segmentLabel": "Field Researchers & Expat Creatives",
    "bio": "Elena directs short documentaries across West Bengal and Bangladesh, interviewing musicians, rickshaw pullers, and university students. Standard phrasebooks leave her clueless when interviewees use vivid street slang, Dhaka vs. Kolkata regionalisms, or sharp sarcasm.",
    "samplePhrase": "আরে ধুর, এইসব ফালতু ঝামেলায় মাথা গরম করে লাভ নাই, চল চা খাই।"
  }
];
