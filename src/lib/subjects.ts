export const SUBJECTS = [
  { name: "Computer Science", icon: "›_", tint: "#eef7cf" },
  { name: "Computing", icon: "</>", tint: "#e0f5ee" },
  { name: "Mathematics", icon: "÷", tint: "#e7f0fb" },
  { name: "Physics", icon: "λ", tint: "#efebfb" },
  { name: "Chemistry", icon: "⌬", tint: "#fbeee3" },
  { name: "Biology", icon: "✿", tint: "#e4f4ec" },
  { name: "ICT", icon: "⌘", tint: "#fde8ec" },
  { name: "Economics", icon: "%", tint: "#fdf3d6" },
  { name: "Business Studies", icon: "▤", tint: "#e3f3f6" },
  { name: "Accounting", icon: "±", tint: "#f1e9f7" },
  { name: "Geography", icon: "◎", tint: "#e9f3dc" },
  { name: "History", icon: "Ⅲ", tint: "#f6ece1" },
  { name: "English Language", icon: "Aa", tint: "#e8ecfb" },
  { name: "Sociology", icon: "⁂", tint: "#fbe9e2" },
  { name: "Psychology", icon: "Ψ", tint: "#e4f1fb" },
  { name: "Design and Technology", icon: "△", tint: "#eef4d9" },
];

// shortcut: only these subjects are open; the rest stay listed but disabled. Add names as their lessons are ready.
export const LIVE_SUBJECTS = ["Computer Science", "Computing"];
// Where a live subject's links go; any other subject links to /subjects.
export const SUBJECT_HREF: Record<string, string> = { "Computer Science": "/learn/cambridge-igcse/computer-science", Computing: "/learn/cambridge-lower-secondary/computing" };
export const subjectHref = (name: string) => SUBJECT_HREF[name] ?? "/subjects";

export const POPULAR = ["Computer Science", "Mathematics", "Physics", "Chemistry", "Biology", "Economics"];
