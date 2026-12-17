import { BOARDS, type BoardSubject } from "./examBoards";
import CMS from "@/content/cms-subjects.json";

const LISTED = [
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

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/** A level's subjects as listed in examBoards.ts. */
export const listedOn = (boardId: string, levelId: string): BoardSubject[] => {
  const l = BOARDS.find((b) => b.id === boardId)?.levels.find((x) => x.id === levelId);
  if (!l) throw new Error(`No level "${boardId}/${levelId}" in examBoards.ts`);
  return [...l.subjects, ...(l.upcoming ?? []), ...(l.wanted ?? [])];
};

// Every subject an admin has added in the CMS: matched to a listed one by syllabus code or name (once each), else shown under the CMS's own name.
// It has an href once it has published lessons; until then it is being written.
const taken = new Set<string>();
export const CMS_SUBJECTS = CMS.map((c) => {
  const [boardId, levelId] = c.level.split("/");
  const id = c.id.split("/")[1];
  const listed = listedOn(boardId, levelId).find((x) => !taken.has(`${c.level}/${x.name}`) && ((x.code && c.codes.includes(x.code)) || slug(x.name) === id));
  if (listed) taken.add(`${c.level}/${listed.name}`);
  const base = listed?.base ?? LISTED.find((x) => [id, slug(c.title)].includes(slug(x.name)))?.name ?? c.title;
  return { name: listed?.name ?? c.title, code: listed?.code ?? (c.codes.join("/") || undefined), base, listed: listed?.name, level: c.level, href: c.live ? `/learn/${c.id}` : undefined };
});

/** A board can be opened once an admin has added a subject to it in the CMS. */
export const isLiveBoard = (boardId: string) => CMS_SUBJECTS.some((x) => x.level.startsWith(`${boardId}/`));

/** Every subject of a level in examBoards.ts order, then any the CMS added that aren't listed; no href = no lessons yet. */
export const levelSubjects = (boardId: string, levelId: string) => {
  const added = CMS_SUBJECTS.filter((x) => x.level === `${boardId}/${levelId}`);
  return [...listedOn(boardId, levelId).map((x) => ({ ...x, href: added.find((a) => a.listed === x.name)?.href ?? x.href })), ...added.filter((a) => !a.listed)];
};

const TINTS = LISTED.map((x) => x.tint);
// Subjects added in the CMS that aren't in the list above join it, with their first letters as the icon.
export const SUBJECTS = [
  ...LISTED,
  ...[...new Set(CMS_SUBJECTS.map((x) => x.base))].filter((n) => !LISTED.some((x) => x.name === n)).map((name, i) => ({ name, icon: name.slice(0, 2), tint: TINTS[i % TINTS.length] })),
];
export const styleOf = (base: string) => SUBJECTS.find((x) => x.name === base)!;

/** Subjects with published lessons on any level. */
export const LIVE_SUBJECTS = SUBJECTS.map((x) => x.name).filter((n) => CMS_SUBJECTS.some((c) => c.base === n && c.href));
// Where a subject's links go: its course, or /subjects when it isn't open yet or is open on more than one level.
export const subjectHref = (name: string) => {
  const open = CMS_SUBJECTS.filter((c) => c.base === name && c.href);
  return open.length === 1 ? open[0].href! : "/subjects";
};

export const POPULAR = ["Computer Science", "Mathematics", "Physics", "Chemistry", "Biology", "Economics"];
