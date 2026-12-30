import { AI_ON } from "./site";

// The Features menu and the /features page. Without an href, a feature isn't built yet; lessons' own parts (notes, quizzes…) start from picking a subject.
export const FEATURE_GROUPS: { title: string; items: { name: string; icon: string; tint: string; href?: string }[] }[] = [
  {
    title: "Learn & understand",
    items: [
      { name: "Video lessons", icon: "video", tint: "#eef7cf" },
      { name: "Revision notes", icon: "book", tint: "#e7f0fb", href: "/subjects" },
      { name: "Cheat sheets", icon: "clipboard", tint: "#fbeee3" },
      { name: "Flashcards", icon: "cards", tint: "#efebfb", href: "/subjects" },
      { name: "All features", icon: "grid", tint: "#e4f4ec", href: "/features" },
    ],
  },
  {
    title: "Practise & prepare",
    items: [
      { name: "Labs", icon: "flask", tint: "#e3efe6", href: "/labs" },
      { name: "Quizzes", icon: "quiz", tint: "#fde8ec", href: "/subjects" },
      { name: "Exam questions", icon: "pencil", tint: "#fdf3d6", href: "/subjects" },
      { name: "Past papers", icon: "scroll", tint: "#e3f3f6" },
      ...(AI_ON ? [{ name: "AI marking", icon: "wand", tint: "#f1e9f7" }] : []),
      { name: "Revision sessions", icon: "timer", tint: "#e9f3dc" },
    ],
  },
];
