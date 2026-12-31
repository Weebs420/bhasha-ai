export interface CoachEarningStream {
  id: string;
  title: string;
  summary: string;
  netShareLabel: string;
}

export const COACH_EARNING_STREAMS: CoachEarningStream[] = [
  {
    "id": "val id: String",
    "title": "val title: String",
    "summary": "val summary: String",
    "netShareLabel": "val netShareLabel: String"
  },
  {
    "id": "one_on_one",
    "title": "1:1 Private Sessions",
    "summary": "Set your own hourly rate inside language standards.",
    "netShareLabel": "85% net"
  },
  {
    "id": "group_circles",
    "title": "Group Speaking Circles",
    "summary": "Host 4–6 learners together for higher hourly yield (~1.8×).",
    "netShareLabel": "85% net"
  },
  {
    "id": "async_reviews",
    "title": "Async Feedback Reviews",
    "summary": "Quick pronunciation & honorific voice notes between classes.",
    "netShareLabel": "85% net"
  },
  {
    "id": "referrals",
    "title": "Learner Referrals",
    "summary": "Earn recurring bonuses for active learners you invite.",
    "netShareLabel": "Bonus"
  }
];
