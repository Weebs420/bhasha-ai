export interface DiagnosticQuestionItem {
  id: string;
  skill: 'listening' | 'reading';
  prompt: string;
  contextCue: string | null;
  options: string[];
  correctIndex: number;
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestionItem[] = [
  {
    "id": "l1",
    "skill": "listening",
    "prompt": "Why is the speaker requesting a schedule change?",
    "contextCue": "Cue: \"Could we push Thursday's briefing to Friday morning so QA finishes testing?\"",
    "options": [
      "To give QA more time to finish testing",
      "Because the venue is closed Thursday",
      "To shorten the briefing agenda"
    ],
    "correctIndex": 0
  },
  {
    "id": "l2",
    "skill": "listening",
    "prompt": "What does the speaker want before approval?",
    "contextCue": "Cue: \"I'd rather confirm the budget in writing before we sign off.\"",
    "options": [
      "A phone call with finance",
      "Written confirmation of the budget",
      "A revised delivery date"
    ],
    "correctIndex": 1
  },
  {
    "id": "l3",
    "skill": "listening",
    "prompt": "What tone does the speaker show?",
    "contextCue": "Cue: \"Thanks for flagging that early — I'll update the slide deck tonight.\"",
    "options": [
      "Defensive and annoyed",
      "Uncertain and hesitant",
      "Appreciative and proactive"
    ],
    "correctIndex": 2
  },
  {
    "id": "r1",
    "skill": "reading",
    "prompt": "Which summary is most accurate?",
    "contextCue": "Passage: \"Although the pilot reached fewer campuses than planned, completion rates exceeded our benchmark.\"",
    "options": [
      "Reach was smaller than planned, yet completion beat the target",
      "The pilot failed to meet both reach and completion goals",
      "More campuses joined than originally expected"
    ],
    "correctIndex": 0
  },
  {
    "id": "r2",
    "skill": "reading",
    "prompt": "What is the writer asking readers to do?",
    "contextCue": "Passage: \"Please avoid replying with 'ok' only; state the deadline and owner clearly.\"",
    "options": [
      "Reply immediately without details",
      "Include clear ownership and timing in replies",
      "Wait until the meeting to respond"
    ],
    "correctIndex": 1
  },
  {
    "id": "r3",
    "skill": "reading",
    "prompt": "Why should the reader verify the figures?",
    "contextCue": "Passage: \"You should double-check the figures, as automated summaries can occasionally misread tables.\"",
    "options": [
      "Tables cannot be shared online",
      "The report is already overdue",
      "Automated summaries can misread tabular data"
    ],
    "correctIndex": 2
  }
];
