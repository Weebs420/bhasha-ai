export interface CourseWeekItem {
  week: number;
  stage: string;
  stageFilter: 'month_1' | 'b2' | 'c1' | 'c2_final';
  milestone: string;
  isSelectionMock: boolean;
  requiresMockPass: boolean;
  examGateLabel: string | null;
  minOverall: number | null;
  minPerSkill: number | null;
}

export const FULL_COURSE_WEEKS: CourseWeekItem[] = [
  {
    "week": 1,
    "stage": "Month 1: A1",
    "stageFilter": "month_1",
    "milestone": "Introduce yourself for 2 minutes",
    "isSelectionMock": false,
    "requiresMockPass": false,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 2,
    "stage": "Month 1: A2",
    "stageFilter": "month_1",
    "milestone": "Handle 3 daily situations in a 5-minute conversation",
    "isSelectionMock": false,
    "requiresMockPass": false,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 3,
    "stage": "Month 1: B1",
    "stageFilter": "month_1",
    "milestone": "Tell a past event for 3 minutes",
    "isSelectionMock": false,
    "requiresMockPass": false,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 4,
    "stage": "Selection mock test",
    "stageFilter": "month_1",
    "milestone": "70% overall, no skill below 60%, to enter the programme",
    "isSelectionMock": true,
    "requiresMockPass": false,
    "examGateLabel": "Selection mock gate",
    "minOverall": 70,
    "minPerSkill": 60
  },
  {
    "week": 5,
    "stage": "B2",
    "stageFilter": "b2",
    "milestone": "Summarise a 3-minute audio clip",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 6,
    "stage": "B2",
    "stageFilter": "b2",
    "milestone": "Write a 150-word opinion",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 7,
    "stage": "B2",
    "stageFilter": "b2",
    "milestone": "10-minute conversation on familiar topics",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 8,
    "stage": "B2",
    "stageFilter": "b2",
    "milestone": "Retell a news story in 3 minutes",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 9,
    "stage": "B2",
    "stageFilter": "b2",
    "milestone": "Follow a 5-minute interview and note main points",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 10,
    "stage": "B2",
    "stageFilter": "b2",
    "milestone": "Argue both sides of a topic for 4 minutes",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 11,
    "stage": "B2",
    "stageFilter": "b2",
    "milestone": "Read an 800-word article and summarise it",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 12,
    "stage": "B2",
    "stageFilter": "b2",
    "milestone": "Write a 250-word essay",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 13,
    "stage": "B2",
    "stageFilter": "b2",
    "milestone": "15-minute conversation on unfamiliar topics",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 14,
    "stage": "B2",
    "stageFilter": "b2",
    "milestone": "Follow a TV or podcast segment without subtitles",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 15,
    "stage": "B2",
    "stageFilter": "b2",
    "milestone": "B2 progress check: 65% overall",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": "B2 progress check",
    "minOverall": 65,
    "minPerSkill": null
  },
  {
    "week": 16,
    "stage": "C1",
    "stageFilter": "c1",
    "milestone": "Give a 5-minute presentation and answer questions",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 17,
    "stage": "C1",
    "stageFilter": "c1",
    "milestone": "Summarise a 10-minute lecture",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 18,
    "stage": "C1",
    "stageFilter": "c1",
    "milestone": "Write a 300-word argument essay",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 19,
    "stage": "C1",
    "stageFilter": "c1",
    "milestone": "Follow a fast group discussion",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 20,
    "stage": "C1",
    "stageFilter": "c1",
    "milestone": "Read a long opinion piece and judge its argument",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 21,
    "stage": "C1",
    "stageFilter": "c1",
    "milestone": "Debate for 10 minutes",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 22,
    "stage": "C1",
    "stageFilter": "c1",
    "milestone": "C1 progress check: 60% overall",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": "C1 progress check",
    "minOverall": 60,
    "minPerSkill": null
  },
  {
    "week": 23,
    "stage": "C2 introduction",
    "stageFilter": "c2_final",
    "milestone": "Explain idioms and implied meaning",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 24,
    "stage": "C2 introduction",
    "stageFilter": "c2_final",
    "milestone": "Combine 3 sources into one summary",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 25,
    "stage": "Final exam prep",
    "stageFilter": "c2_final",
    "milestone": "Full timed practice exam",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": null,
    "minOverall": null,
    "minPerSkill": null
  },
  {
    "week": 26,
    "stage": "Final exam",
    "stageFilter": "c2_final",
    "milestone": "70% overall, no skill below 60%",
    "isSelectionMock": false,
    "requiresMockPass": true,
    "examGateLabel": "Final exam gate",
    "minOverall": 70,
    "minPerSkill": 60
  }
];
