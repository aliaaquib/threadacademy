import { LESSON_SUBJECTS } from "./freeLessons";
import { AI_ON } from "./site";

// shortcut: placeholder tool list for the Teacher Tool menu; tools without an href aren't built yet.
const PLANGEN = "https://plangen.aaquibali.com";
const TINTS = ["#eef7cf", "#e7f0fb", "#fbeee3", "#efebfb", "#e4f4ec", "#fde8ec", "#fdf3d6", "#e3f3f6", "#f1e9f7", "#e9f3dc"];

type Tool = { name: string; icon: string; ai: boolean; href?: string };

const CATEGORIES: { name: string; tools: Tool[] }[] = [
  {
    name: "Quizzes and checks",
    tools: [
      { name: "Starter Questions Generator", icon: "bulb", ai: true },
      { name: "Exit Ticket Generator", icon: "clipboard", ai: true },
      { name: "Word Search Generator", icon: "search", ai: true },
      { name: "Crossword Generator", icon: "grid", ai: true },
      { name: "Matching Activity Generator", icon: "link", ai: true },
      { name: "Keyword Bingo Generator", icon: "dice", ai: true },
      { name: "Reading Comprehension Generator", icon: "book", ai: true },
      { name: "Quiz Generator", icon: "quiz", ai: true },
    ],
  },
  {
    name: "Reports and parents",
    tools: [
      { name: "Report Comment Generator", icon: "pencil", ai: true },
      { name: "Parent Email Writer", icon: "mail", ai: true },
      { name: "Progress Summary", icon: "chart", ai: true },
      { name: "Behaviour Note", icon: "clipboard", ai: false },
    ],
  },
  {
    name: "In the classroom",
    tools: [
      { name: "Random Name Picker", icon: "dice", ai: false },
      { name: "Group Maker", icon: "grid", ai: false },
      { name: "Seating Plan", icon: "cards", ai: false },
      { name: "Classroom Timer", icon: "timer", ai: false },
    ],
  },
  {
    name: "Planning and resources",
    tools: [
      { name: "Lesson Plan Generator", icon: "book", ai: true, href: `${PLANGEN}/plans/new` },
      { name: "Worksheet Generator", icon: "scroll", ai: true },
      { name: "Unit Plan Generator", icon: "chart", ai: true, href: `${PLANGEN}/unit-plans` },
      { name: "Slide Outline Generator", icon: "video", ai: true },
    ],
  },
  {
    name: "Marking and exams",
    tools: [
      { name: "Mark Scheme Generator", icon: "clipboard", ai: true },
      { name: "Essay Feedback", icon: "pencil", ai: true },
      { name: "Grade Calculator", icon: "chart", ai: false },
      { name: "Exam Paper Builder", icon: "scroll", ai: true },
    ],
  },
];

let i = 0;
export const TOOLS = CATEGORIES.map((c) => ({
  ...c,
  tools: c.tools.map((t) => ({ ...t, tint: TINTS[i++ % TINTS.length] })).filter((t) => AI_ON || !t.ai),
})).filter((c) => c.tools.length);

export const TOOL_COUNT = TOOLS.reduce((n, c) => n + c.tools.length, 0);

/** A category's section on the Teacher tools page. */
export const groupId = (name: string) => name.toLowerCase().replace(/\W+/g, "-");
/** The Teacher Tool menu: free lessons by subject (lib/freeLessons.ts), then the tools. */
export const TOOL_CATEGORIES = [
  { name: "Free lessons", tools: LESSON_SUBJECTS.map((s) => ({ name: s.name, icon: s.icon, tint: s.tint, ai: false, href: `/teacher-tools/free-lessons#${groupId(s.name)}` })) },
  ...TOOLS,
];
export const toolsHref = (category: string) => `/teacher-tools#${groupId(category)}`;
