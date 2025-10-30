export interface Question {
  id: number;
  text: string;
}
export interface WeekForum {
  id: number;
  title: string;
  dateRange: string;
  questions: Question[];
}

export const sampleWeeks: WeekForum[] = [
  {
    id: 1,
    title: "Week of Oct 7, 2025",
    dateRange: "Oct 7 – Oct 13",
    questions: [
      { id: 1, text: "What made you laugh this week?" },
      { id: 2, text: "Something you’re grateful for?" },
      { id: 3, text: "What’s one thing you’re looking forward to?" },
    ],
  },
];
