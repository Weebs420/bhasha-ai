import {
  ActiveListeningExercise,
  CommunicationFeedback,
  CommunicationScenario,
  CommunicationTurnPrompt,
  DimensionEvaluation,
  QuestionBuilderExercise,
} from '../types';

export const COMMUNICATION_SCENARIOS: CommunicationScenario[] = [
  {
    id: 'empathy_friend_exam',
    title: 'Friend failed an important exam',
    subtitle: 'Acknowledge disappointment before offering advice.',
    category: 'EMPATHY',
    tone: 'casual',
    skillFocus: 'Empathy & Open Questions',
    frameworkLevelLabel: 'Empathy & Listening',
    estimatedMinutes: 3,
    turns: [
      {
        turnNumber: 1,
        speakerName: 'Rafiq',
        speakerLine: 'I studied so hard, but I still failed. I feel terrible.',
        goalHint: 'Acknowledge how disappointing this feels, then invite them to talk.',
        guidedHintText: 'Start with "That sounds really disappointing..." and ask an open question like "Do you want to tell me what happened?"',
        sampleStrongResponse: 'That sounds really disappointing, especially after how hard you studied. Do you want to tell me what happened?',
        reflectionCheckQuestion: 'Did you acknowledge their feeling before giving advice?',
        followUpProbe: 'If Rafiq says "I froze on the last two sections," what open question would you ask next?',
        expectedKeywords: ['disappointing', 'sorry', 'hard', 'tough', 'tell me', 'what happened', 'feel'],
        acknowledgementKeywords: ['disappointing', 'sorry', 'tough', 'hard', 'sounds'],
        actionKeywords: ['want to', 'tell me', 'what happened', 'talk', 'here for you', '?'],
      },
      {
        turnNumber: 2,
        speakerName: 'Rafiq',
        speakerLine: 'I ran out of time and panicked on the writing part.',
        goalHint: "Paraphrase what you heard and ask how they'd like to be supported.",
        guidedHintText: 'Try reflecting briefly: "So time pressure threw you off on the writing section. What would help you most right now?"',
        sampleStrongResponse: 'So the time pressure really threw you off on the writing part. Would you rather just vent right now or look at a plan later?',
        reflectionCheckQuestion: 'Did your reply reflect their actual words without judging?',
        followUpProbe: 'How could you check in with them again next week?',
        expectedKeywords: ['time', 'writing', 'pressure', 'plan', 'vent', 'help', 'support', 'sounds like'],
        acknowledgementKeywords: ['sounds like', 'so', 'time', 'pressure', 'understand', 'makes sense'],
        actionKeywords: ['would you', 'help', 'later', 'together', '?'],
      },
    ],
    keyPhrases: [
      {
        phrase: 'That sounds really disappointing.',
        banglaMeaning: 'এটা সত্যিই খুব হতাশাজনক শোনাচ্ছে।',
        exampleUsage: 'That sounds really disappointing after all your effort.',
      },
      {
        phrase: 'Do you want to tell me what happened?',
        banglaMeaning: 'কী হয়েছিল আমাকে বলতে চাও?',
        exampleUsage: "Whenever you're ready, do you want to tell me what happened?",
      },
    ],
  },
  {
    id: 'work_manager_delay',
    title: 'Manager asks about project delay',
    subtitle: 'Acknowledge concern clearly and commit to a concrete next step.',
    category: 'WORKPLACE',
    tone: 'formal',
    skillFocus: 'Clarity & Concrete Action',
    frameworkLevelLabel: 'Clarity & Action',
    estimatedMinutes: 4,
    turns: [
      {
        turnNumber: 1,
        speakerName: 'Manager',
        speakerLine: "I'm concerned about the delay in your project.",
        goalHint: 'Acknowledge the concern and give a clear timeline or next step.',
        guidedHintText: 'Try: "I understand your concern. I\'m finishing the remaining tasks and expect to share them by Friday."',
        sampleStrongResponse: "I understand your concern. I'm finishing the remaining tasks now and expect to send the update by Friday afternoon.",
        reflectionCheckQuestion: 'Did your reply include both acknowledgement and a specific timeframe?',
        followUpProbe: 'How would you respond if your manager asked what caused the delay?',
        expectedKeywords: ['understand', 'concern', 'working', 'finish', 'complete', 'by', 'friday', 'tomorrow', 'update'],
        acknowledgementKeywords: ['understand', 'concern', 'appreciate', 'sorry', 'hear'],
        actionKeywords: ['by ', 'tomorrow', 'friday', 'monday', 'update', 'expect', 'send', 'share', 'plan', 'today'],
      },
      {
        turnNumber: 2,
        speakerName: 'Manager',
        speakerLine: 'What caused the slip, and do you need any help?',
        goalHint: 'State the cause neutrally without blaming and ask for specific support if needed.',
        guidedHintText: 'Try: "The review took longer than planned. If you could approve the draft today, we can stay on track for Friday."',
        sampleStrongResponse: 'The data review took longer than expected. If you can check the draft summary by 3 PM today, I can keep Friday on schedule.',
        reflectionCheckQuestion: 'Was your explanation factual, brief, and solution-focused?',
        followUpProbe: 'What check-in message would you send once the draft is ready?',
        expectedKeywords: ['review', 'took longer', 'unexpected', 'blocked', 'need', 'approve', 'check', 'schedule', 'track'],
        acknowledgementKeywords: ['took longer', 'expected', 'honestly', 'reason', 'because'],
        actionKeywords: ['if you', 'could', 'today', 'schedule', 'track', 'next', 'help', 'check', 'approve'],
      },
    ],
    keyPhrases: [
      {
        phrase: 'I understand your concern.',
        banglaMeaning: 'আমি আপনার উদ্বেগের বিষয়টি বুঝতে পারছি।',
        exampleUsage: 'I understand your concern about the delivery date.',
      },
      {
        phrase: 'I expect to share the update by Friday.',
        banglaMeaning: 'শুক্রবারের মধ্যে আমি আপডেটটি পাঠাতে পারব বলে আশা করছি।',
        exampleUsage: 'I expect to share the final draft by Friday afternoon.',
      },
    ],
  },
  {
    id: 'daily_customer_complaint',
    title: 'Handling a customer complaint',
    subtitle: 'Stay calm, paraphrase the problem, and offer a clear fix.',
    category: 'WORKPLACE',
    tone: 'formal',
    skillFocus: 'Paraphrasing & Patience',
    frameworkLevelLabel: 'Active Reflection',
    estimatedMinutes: 3,
    turns: [
      {
        turnNumber: 1,
        speakerName: 'Customer',
        speakerLine: 'I ordered this two days ago and received the wrong item!',
        goalHint: 'Reflect the mistake accurately and apologize sincerely without arguing.',
        guidedHintText: 'Try: "I\'m really sorry you received the wrong item. Let me check your order number and send the right one today."',
        sampleStrongResponse: "I'm sorry you received the wrong item after waiting two days. If you share your order number, I'll arrange the replacement right away.",
        reflectionCheckQuestion: 'Did you paraphrase the issue before offering the solution?',
        followUpProbe: 'What if the customer says they need the item by tomorrow morning?',
        expectedKeywords: ['sorry', 'wrong item', 'order', 'replace', 'check', 'fix', 'today', 'right away'],
        acknowledgementKeywords: ['sorry', 'understand', 'frustrating', 'wrong item'],
        actionKeywords: ['order', 'check', 'replace', 'send', 'arrange', 'refund', 'right away'],
      },
      {
        turnNumber: 2,
        speakerName: 'Customer',
        speakerLine: "Can you make sure this doesn't take another week?",
        goalHint: 'Give honest, clear timing and confirm how you will follow up.',
        guidedHintText: 'Try: "I\'ll confirm express shipping today and send you the tracking link within an hour."',
        sampleStrongResponse: "I'll confirm priority shipping today and send you the tracking link by email within the next hour.",
        reflectionCheckQuestion: 'Did you promise only what you can clearly follow through on?',
        followUpProbe: 'How would you close the call warmly?',
        expectedKeywords: ['confirm', 'shipping', 'tracking', 'email', 'today', 'hour', 'update'],
        acknowledgementKeywords: ['understand', 'make sure', 'fair', 'definitely'],
        actionKeywords: ['tracking', 'send', 'email', 'today', 'hour', 'confirm', 'update'],
      },
    ],
    keyPhrases: [
      {
        phrase: "I'm sorry you received the wrong item.",
        banglaMeaning: 'আপনি ভুল পণ্য পাওয়ায় আমি আন্তরিকভাবে দুঃখিত।',
        exampleUsage: "I'm sorry you received the wrong item—let's fix that now.",
      },
      {
        phrase: "I'll send you the tracking link within an hour.",
        banglaMeaning: 'এক ঘণ্টার মধ্যে আমি আপনাকে ট্র্যাকিং লিংক পাঠিয়ে দেব।',
        exampleUsage: "Once shipped, I'll send you the tracking link within an hour.",
      },
    ],
  },
  {
    id: 'empathy_parent_talk',
    title: 'Talking with parents about career plans',
    subtitle: 'Stay respectful, postpone quick reactions, and share your thinking.',
    category: 'EMPATHY',
    tone: 'neutral',
    skillFocus: 'Authenticity & Respect',
    frameworkLevelLabel: 'Calm Response',
    estimatedMinutes: 3,
    turns: [
      {
        turnNumber: 1,
        speakerName: 'Parent',
        speakerLine: "Why don't you choose a safer career path instead of design?",
        goalHint: 'Acknowledge their care for your future, then calmly explain your plan.',
        guidedHintText: 'Try: "I know you want me to be secure. I\'ve researched real job options in design—can I walk you through them?"',
        sampleStrongResponse: 'I know you want me to have a secure future, and I appreciate that. Can I show you the career plan and job options I researched?',
        reflectionCheckQuestion: 'Did you stay respectful and curious instead of defensive?',
        followUpProbe: 'How would you answer if they worry about income stability?',
        expectedKeywords: ['know', 'care', 'secure', 'appreciate', 'plan', 'research', 'show', 'future'],
        acknowledgementKeywords: ['know you', 'want', 'secure', 'appreciate', 'understand', 'care'],
        actionKeywords: ['can i show', 'walk you', 'plan', 'research', 'talk', 'options', '?'],
      },
    ],
    keyPhrases: [
      {
        phrase: 'I know you want me to have a secure future.',
        banglaMeaning: 'আমি জানি আপনারা আমার নিরাপদ ভবিষ্যৎ চান।',
        exampleUsage: 'I know you want me to have a secure future, and I value that.',
      },
      {
        phrase: 'Can I walk you through my plan?',
        banglaMeaning: 'আমি কি আমার পরিকল্পনাটা আপনাদের বুঝিয়ে বলতে পারি?',
        exampleUsage: 'Before deciding, can I walk you through my plan?',
      },
    ],
  },
  {
    id: 'interview_clarify_question',
    title: 'Job interview follow-up question',
    subtitle: 'Clarify the question cleanly and answer with structure.',
    category: 'INTERVIEW',
    tone: 'formal',
    skillFocus: 'Probes & Structured Answers',
    frameworkLevelLabel: 'Smart Questions',
    estimatedMinutes: 4,
    turns: [
      {
        turnNumber: 1,
        speakerName: 'Interviewer',
        speakerLine: 'Tell me about a time you handled a tough deadline on a team.',
        goalHint: 'Share situation, action you took, and clear outcome briefly.',
        guidedHintText: 'Try 3 short parts: what the deadline was, what you did to organize it, and the result.',
        sampleStrongResponse: 'In my last project, a client moved our launch up by three days. I split tasks with two teammates, checked progress twice a day, and we delivered on time.',
        reflectionCheckQuestion: 'Did your answer include a concrete action and outcome?',
        followUpProbe: 'What clarifying question could you ask the interviewer about this role?',
        expectedKeywords: ['project', 'deadline', 'team', 'split', 'organized', 'delivered', 'on time', 'result'],
        acknowledgementKeywords: ['project', 'time', 'deadline', 'last', 'once'],
        actionKeywords: ['split', 'coordinated', 'checked', 'delivered', 'finished', 'on time', 'result', 'prioritized'],
      },
      {
        turnNumber: 2,
        speakerName: 'Interviewer',
        speakerLine: 'What questions do you have for us?',
        goalHint: 'Ask an open, thoughtful question about priorities or collaboration.',
        guidedHintText: 'Try: "What does success look like in the first 90 days for this role?"',
        sampleStrongResponse: 'What would a strong first 90 days look like in this role, and how does the team prefer to share updates?',
        reflectionCheckQuestion: 'Was your question open-ended (starting with What/How) rather than yes/no?',
        followUpProbe: 'How would you thank the interviewer at the end?',
        expectedKeywords: ['what', 'how', '90 days', 'success', 'team', 'role', 'feedback', 'priority'],
        acknowledgementKeywords: ['thank', 'appreciate', 'wonder', 'like to'],
        actionKeywords: ['what', 'how', '?'],
      },
    ],
    keyPhrases: [
      {
        phrase: 'What does success look like in the first 90 days?',
        banglaMeaning: 'প্রথম ৯০ দিনে এই পদে সফলতা বলতে কী বোঝায়?',
        exampleUsage: 'What does success look like in the first 90 days for this role?',
      },
    ],
  },
  {
    id: 'daily_apology_misunderstanding',
    title: 'Apologizing after a misunderstanding',
    subtitle: 'Own your part clearly and check shared understanding.',
    category: 'DAILY',
    tone: 'casual',
    skillFocus: 'Reflection & Repair',
    frameworkLevelLabel: 'Clear Repair',
    estimatedMinutes: 3,
    turns: [
      {
        turnNumber: 1,
        speakerName: 'Colleague',
        speakerLine: 'I thought we were meeting at 2 PM. I waited twenty minutes for you.',
        goalHint: 'Apologize directly, check what caused the mix-up, and confirm the next step.',
        guidedHintText: 'Try: "I\'m really sorry you waited. I wrote down 3 PM by mistake—can we meet now for 15 minutes or reschedule?"',
        sampleStrongResponse: "I'm really sorry you waited twenty minutes. I had 3 PM written down by mistake—can we quickly catch up now or pick a better time for you?",
        reflectionCheckQuestion: 'Did you take responsibility clearly without making excuses?',
        followUpProbe: 'How can you confirm meeting times clearly next time?',
        expectedKeywords: ['sorry', 'waited', 'mistake', 'wrote', 'now', 'reschedule', 'time', 'confirm'],
        acknowledgementKeywords: ['sorry', 'waited', 'my mistake', 'fault', 'understand'],
        actionKeywords: ['now', 'reschedule', 'calendar', 'confirm', 'better time', '?'],
      },
    ],
    keyPhrases: [
      {
        phrase: "I'm really sorry you waited.",
        banglaMeaning: 'আপনাকে অপেক্ষা করতে হওয়ায় আমি সত্যিই দুঃখিত।',
        exampleUsage: "I'm really sorry you waited—I should have confirmed earlier.",
      },
      {
        phrase: 'I wrote down 3 PM by mistake.',
        banglaMeaning: 'ভুলবশত আমি বিকেল ৩টা লিখে রেখেছিলাম।',
        exampleUsage: "I wrote down 3 PM by mistake. Let's put it on the calendar now.",
      },
    ],
  },
];

export const ACTIVE_LISTENING_EXERCISES: ActiveListeningExercise[] = [
  {
    id: 'listen_english_confidence',
    title: 'Reading easily, nervous speaking',
    categoryLabel: 'University English',
    difficultyHint: 'Beginner–Intermediate',
    dialogue: [
      {
        speaker: 'Nadia',
        line: "I've been trying to improve my English for six months. I can understand written English, but I become nervous whenever I have to speak with someone.",
      },
    ],
    mainProblemPrompt: "What is Nadia's main challenge?",
    comprehensionOptions: [
      {
        id: 'a',
        text: 'She feels nervous speaking English even though she can read it.',
        isCorrect: true,
        rationale: 'Matches both details Nadia shared: reading comprehension is working, speaking confidence is the gap.',
      },
      {
        id: 'b',
        text: 'She cannot understand written English.',
        isCorrect: false,
        rationale: 'She explicitly said she can understand written English.',
      },
      {
        id: 'c',
        text: 'She wants to stop learning English.',
        isCorrect: false,
        rationale: 'She has been actively practicing for six months.',
      },
    ],
    paraphrasePrompt: "Paraphrase Nadia's situation in one clear sentence.",
    paraphraseKeywords: ['understand', 'read', 'written', 'nervous', 'speak', 'speaking', 'confident'],
    speakerIntentionHint: 'Reflect both what is going well (reading) and what feels hard (speaking).',
    sampleParaphrase: 'You understand English when reading, but speaking with others still makes you nervous.',
    keyPhrase: {
      phrase: 'I can understand written English, but I get nervous speaking.',
      banglaMeaning: 'আমি লেখা ইংরেজি বুঝতে পারি, কিন্তু কথা বলতে গেলে নার্ভাস হয়ে যাই।',
      exampleUsage: "I can understand written English, so now I'm practicing short spoken turns.",
    },
  },
  {
    id: 'listen_project_handoff',
    title: 'Two constraints on a group project',
    categoryLabel: 'University / Team',
    difficultyHint: 'Intermediate',
    dialogue: [
      {
        speaker: 'Tanvir',
        line: 'Our slides are almost done, but the data chart still has old numbers from last week.',
      },
      {
        speaker: 'Tanvir',
        line: "Also, Mehedi's laptop crashed yesterday, so he can't rehearse until this evening.",
      },
    ],
    mainProblemPrompt: 'Which summary captures all main points?',
    comprehensionOptions: [
      {
        id: 'a',
        text: 'The slides need updated numbers, and Mehedi can only rehearse this evening.',
        isCorrect: true,
        rationale: 'Captures both blockers Tanvir mentioned across the two turns.',
      },
      {
        id: 'b',
        text: "The group hasn't started making the slides yet.",
        isCorrect: false,
        rationale: 'Tanvir said the slides are almost done.',
      },
      {
        id: 'c',
        text: 'Everyone has already finished rehearsing.',
        isCorrect: false,
        rationale: "Mehedi couldn't rehearse yet because his laptop crashed.",
      },
    ],
    paraphrasePrompt: 'Summarize the two things your team still needs to handle.',
    paraphraseKeywords: ['update', 'chart', 'numbers', 'data', 'mehedi', 'rehearse', 'evening', 'slides', 'laptop'],
    speakerIntentionHint: 'Notice both updates across Turn 1 (data chart) and Turn 2 (rehearsal timing).',
    sampleParaphrase: 'We need to update the chart with new numbers and wait until evening to rehearse with Mehedi.',
    keyPhrase: {
      phrase: 'The slides are almost done, except for the updated numbers.',
      banglaMeaning: 'স্লাইডগুলো প্রায় তৈরি, শুধু নতুন তথ্য বসানো বাকি।',
      exampleUsage: 'Our presentation is almost done, except for updating the chart.',
    },
  },
  {
    id: 'listen_polite_uncertainty',
    title: 'Recognizing polite uncertainty',
    categoryLabel: 'Workplace',
    difficultyHint: 'Intermediate',
    dialogue: [
      {
        speaker: 'Manager',
        line: "Thanks for asking about extending the budget. I'll see what I can do, though approvals have been tight this month.",
      },
    ],
    mainProblemPrompt: 'What is the most accurate way to interpret this message?',
    comprehensionOptions: [
      {
        id: 'a',
        text: "Depending on the situation, the manager is open to checking but hasn't promised approval.",
        isCorrect: true,
        rationale: '"I\'ll see what I can do" paired with tight approvals signals uncertainty rather than a firm yes.',
      },
      {
        id: 'b',
        text: 'The budget extension is definitely approved.',
        isCorrect: false,
        rationale: 'No definite promise was made.',
      },
      {
        id: 'c',
        text: 'The manager is angry about being asked.',
        isCorrect: false,
        rationale: "They thanked the speaker calmly; there's no evidence of anger.",
      },
    ],
    paraphrasePrompt: "Paraphrase the manager's message politely without assuming a yes or no.",
    paraphraseKeywords: ['check', 'try', 'see', 'tight', 'approval', 'promise', 'budget', 'depends', 'possible'],
    speakerIntentionHint: "Keep your summary neutral: they'll check, though approval isn't guaranteed.",
    sampleParaphrase: "You'll check whether an extension is possible, even though approvals are tight right now.",
    keyPhrase: {
      phrase: "I'll see what I can do.",
      banglaMeaning: 'আমি চেষ্টা করে দেখব কী করা যায় (নিশ্চিত প্রতিশ্রুতি নয়)।',
      exampleUsage: 'Depending on the situation, "I\'ll see what I can do" often signals polite uncertainty.',
    },
  },
];

export const QUESTION_BUILDER_EXERCISES: QuestionBuilderExercise[] = [
  {
    id: 'q_university_change',
    title: 'Friend considering changing universities',
    situationContext: 'Everyday / University · Active Listening',
    speakerLine: "I'm thinking about changing my university next semester.",
    targetSkill: 'Open-Ended',
    instruction: 'Ask an open-ended question that invites your friend to share their reasons.',
    guidedHint: 'Start with "What" or "How" instead of "Do you" or "Are you".',
    sampleValidQuestions: [
      'What is making you consider changing your university?',
      'How are you feeling about your current program?',
      'What kind of university environment are you hoping for?',
    ],
    topicKeywords: ['making', 'consider', 'changing', 'university', 'program', 'reason', 'why', 'feeling', 'hoping'],
  },
  {
    id: 'q_clarify_assignment',
    title: 'Clarifying a confusing assignment',
    situationContext: 'University English · Clarification',
    speakerLine: 'Make sure the analysis focuses on the main user problem, not features.',
    targetSkill: 'Clarification',
    instruction: 'Ask a polite clarification question to confirm what you should include.',
    guidedHint: 'Try starting with "Could you explain..." or "What do you mean by...".',
    sampleValidQuestions: [
      'Could you explain what you mean by the main user problem?',
      'Could you share a short example of what a good analysis looks like?',
    ],
    topicKeywords: ['explain', 'mean', 'example', 'problem', 'analysis', 'focus', 'include', 'clarify'],
  },
  {
    id: 'q_follow_up_interview',
    title: 'Following up with a teammate',
    situationContext: 'Workplace · Follow-up Probe',
    speakerLine: 'The client call got really tense after we mentioned the new timeline.',
    targetSkill: 'Follow-Up',
    instruction: 'Ask a calm follow-up question that explores what happened next.',
    guidedHint: 'Try "What happened after..." or "What concerned the client most?".',
    sampleValidQuestions: [
      'What happened after you shared the new timeline?',
      'What part of the timeline worried the client the most?',
    ],
    topicKeywords: ['happened', 'after', 'timeline', 'client', 'concern', 'worried', 'next', 'say'],
  },
  {
    id: 'q_reflective_deadline',
    title: 'Checking you understood correctly',
    situationContext: 'Workplace · Reflective Question',
    speakerLine: "We're short two people this week, so Friday is going to be tight.",
    targetSkill: 'Reflective',
    instruction: 'Ask a reflective question to confirm the core concern you just heard.',
    guidedHint: 'Try "So you\'re saying..." or "It sounds like Friday feels risky—did I hear that right?".',
    sampleValidQuestions: [
      "So you're saying the team may need extra time because of staffing?",
      'It sounds like Friday feels tight without two teammates—is that right?',
    ],
    topicKeywords: ['saying', 'sounds like', 'friday', 'tight', 'team', 'short', 'time', 'right', 'staff'],
  },
  {
    id: 'q_polite_embedded_library',
    title: 'Polite embedded question on campus',
    situationContext: 'University / Everyday · Polite Request',
    speakerLine: 'You need directions to the central library from a professor.',
    targetSkill: 'Polite Embedded',
    instruction: 'Write a polite embedded question asking where the library is.',
    guidedHint: 'Remember word order: "Could you tell me where the library is?" (not "is the library").',
    sampleValidQuestions: [
      'Could you tell me where the library is?',
      'I was wondering whether you could show me where the library is?',
    ],
    topicKeywords: ['could you', 'would you', 'wondering', 'tell me', 'where', 'library'],
  },
];

export const GRAMMAR_LOOP_DRILLS = [
  {
    id: 'en.past_simple.regular_verbs',
    title: 'Past Simple: Regular Verbs',
    definition: 'Form finished past actions using regular -ed / -d / -ied verbs with clear past time framing.',
    prompt: 'Write one sentence about something you finished yesterday (e.g., "I studied Bangla yesterday.").',
    hint: 'Use a verb ending in -ed/-d/-ied plus a past time marker like yesterday or last week.',
    sample: 'I practiced English speaking for twenty minutes yesterday.',
    check: (input: string) => {
      const lower = input.toLowerCase();
      const hasEd = /\b[a-z]{3,}ed\b/.test(lower);
      const hasTime = /(yesterday|last |ago|earlier|morning|night)/.test(lower);
      return {
        passed: hasEd && hasTime,
        feedback:
          hasEd && hasTime
            ? 'Strong sentence: you paired a regular past-tense -ed verb with clear past time framing.'
            : !hasEd
            ? 'Try adding a regular past-tense verb ending in -ed (such as studied, practiced, finished, or worked).'
            : 'Good verb form! Add a finished past time phrase (like yesterday or last week).',
      };
    },
  },
  {
    id: 'en.subject_verb_agreement.present_simple',
    title: 'Present Simple: Subject-Verb Agreement',
    definition: 'Add -s / -es for third-person singular subjects (he, she, it, singular noun) and keep base verb for I/you/we/they.',
    prompt: 'Write one sentence describing a daily habit of a friend or family member (starting with He, She, or a name).',
    hint: 'Remember to add -s or -es to the verb after he/she/it (e.g., "She practices every morning.").',
    sample: 'She watches English news every evening to improve her listening.',
    check: (input: string) => {
      const lower = input.toLowerCase().trim();
      const starts3p = /^(he|she|it|my [a-z]+)\b/.test(lower);
      const hasSVerb = /^(he|she|it|my [a-z]+)\s+(always|usually|often|never)?\s*[a-z]+s\b/.test(lower);
      return {
        passed: starts3p && hasSVerb,
        feedback:
          starts3p && hasSVerb
            ? 'Clear third-person singular agreement! The -s/-es ending matches your subject.'
            : !starts3p
            ? 'Start with He, She, or a singular noun (like "My friend") to practice third-person agreement.'
            : 'Check the verb ending after he/she/it — add -s or -es (e.g. works, studies, speaks).',
      };
    },
  },
];

export function evaluateReplyLocally(
  scenario: CommunicationScenario,
  turn: CommunicationTurnPrompt,
  learnerReply: string,
  hintUsed: boolean
): CommunicationFeedback {
  const clean = learnerReply.trim();
  const lower = clean.toLowerCase();
  const words = clean.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const evidence = hintUsed ? 'HINTED' : 'INDEPENDENT';

  const hasAck = turn.acknowledgementKeywords.some((k) => lower.includes(k.toLowerCase()));
  const hasAction = turn.actionKeywords.some((k) => lower.includes(k.toLowerCase()));
  const keywordMatches = turn.expectedKeywords.filter((k) => lower.includes(k.toLowerCase())).length;
  const endsWithPunctuation = ['.', '?', '!'].includes(clean.slice(-1));
  const startsCapitalized = /^[A-Z]/.test(clean);
  const hasQuestion = clean.includes('?');
  const hasCasualSlang = ['gonna', 'wanna', 'bro', 'idk', 'nah', 'yeah'].some((s) => lower.includes(s));
  const toneAligned =
    scenario.tone === 'formal'
      ? !hasCasualSlang
      : scenario.tone === 'neutral'
      ? !['bro', 'idk', 'nah'].some((s) => lower.includes(s))
      : true;

  const toStatus = (score: number): DimensionEvaluation['status'] =>
    score >= 3 ? 'STRONG' : score === 2 ? 'DEVELOPING' : 'NEEDS_FOCUS';

  const grammarScore = wordCount < 3 ? 1 : startsCapitalized && endsWithPunctuation ? 4 : startsCapitalized || endsWithPunctuation ? 3 : 2;
  const vocabScore = keywordMatches >= 3 ? 4 : keywordMatches === 2 ? 3 : keywordMatches === 1 ? 2 : 1;
  const naturalnessScore = wordCount >= 6 && wordCount <= 32 && keywordMatches >= 2 ? 4 : wordCount >= 4 && keywordMatches >= 1 ? 3 : wordCount >= 3 ? 2 : 1;
  const toneScore = toneAligned && wordCount >= 4 ? 4 : toneAligned ? 3 : 1;
  const clarityScore = wordCount >= 5 && (hasAck || hasAction) ? 4 : wordCount >= 4 ? 3 : wordCount >= 2 ? 2 : 1;
  const contextScore = hasAck && hasAction ? 4 : hasAck || hasAction ? 3 : keywordMatches >= 1 ? 2 : 1;
  const listeningScore = hasAck && keywordMatches >= 2 ? 4 : hasAck || keywordMatches >= 1 ? 3 : 1;
  const responseQualityScore = hasAck && (hasAction || hasQuestion) ? 4 : hasAction || hasQuestion ? 3 : hasAck ? 2 : 1;

  const evaluations: DimensionEvaluation[] = [
    { dimension: 'Grammar', score: grammarScore, status: toStatus(grammarScore), note: grammarScore >= 3 ? 'Sentence structure looks clear and readable.' : 'Try a complete sentence with capital start and end punctuation.' },
    { dimension: 'Vocabulary', score: vocabScore, status: toStatus(vocabScore), note: vocabScore >= 3 ? 'Key words fit the situation well.' : "Include a specific phrase that mirrors the speaker's topic." },
    { dimension: 'Naturalness', score: naturalnessScore, status: toStatus(naturalnessScore), note: naturalnessScore >= 3 ? 'Reads like a natural spoken response.' : 'Adding one brief detail makes it sound more natural.' },
    { dimension: 'Tone', score: toneScore, status: toStatus(toneScore), note: toneScore >= 3 ? `Matches the ${scenario.tone} register.` : `Adjust casual wording to match a ${scenario.tone} setting.` },
    { dimension: 'Clarity', score: clarityScore, status: toStatus(clarityScore), note: clarityScore >= 3 ? 'Your main message is easy to follow.' : 'State your main point in one clear sentence.' },
    { dimension: 'Context', score: contextScore, status: toStatus(contextScore), note: contextScore >= 3 ? 'Fits the relationship and moment appropriately.' : `Connect directly to what ${turn.speakerName} just raised.` },
    { dimension: 'Listening', score: listeningScore, status: toStatus(listeningScore), note: listeningScore >= 3 ? "Shows you heard the speaker's message." : `Try acknowledging what ${turn.speakerName} said before answering.` },
    { dimension: 'Response Quality', score: responseQualityScore, status: toStatus(responseQualityScore), note: responseQualityScore >= 3 ? 'Moves the conversation forward helpfully.' : 'Pair empathy with an open question or concrete next step.' },
  ];

  const avgScore = evaluations.reduce((sum, e) => sum + e.score, 0) / evaluations.length;
  const verdictTitle =
    avgScore >= 3.4 ? 'Clear, active response' : avgScore >= 2.5 ? 'Understandable — sharpen one detail' : 'Good start — build on listening';
  const verdictSummary =
    hasAck && hasAction
      ? `You acknowledged ${turn.speakerName} and added a clear next step.`
      : hasAck
      ? 'Good acknowledgement. Adding a concrete next step or question makes it stronger.'
      : hasAction
      ? `Clear action step. Start by briefly acknowledging what ${turn.speakerName} said.`
      : `Keep going — try mirroring one detail from ${turn.speakerName}'s line first.`;

  const whyItWorks = `${
    toneAligned
      ? `Register matches a ${scenario.tone} conversation.`
      : `A slightly more ${scenario.tone} wording will fit this setting better.`
  } ${
    evidence === 'HINTED'
      ? 'Because you used a hint, this turn is saved as Guided practice rather than independent evidence.'
      : 'Because you answered without a hint, this counts toward independent communication evidence.'
  }`;

  return {
    verdictTitle,
    verdictSummary,
    whyItWorks,
    suggestedResponse: turn.sampleStrongResponse,
    followUpProbe: turn.followUpProbe,
    evaluations,
    evidence,
  };
}
