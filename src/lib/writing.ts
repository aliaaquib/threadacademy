import { BOARDS, type BoardSubject } from "./examBoards";
import { LIVE_SUBJECTS } from "./subjects";
import CMS_SUBJECTS from "@/content/cms-subjects.json";

// CMS subject ids start with the board folder; this is which board and level of this site each one belongs to.
const CMS_LEVEL: Record<string, string> = { "cambridge-igcse": "caie/igcse", "cambridge-lower-secondary": "caie/lower-secondary" };
const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Subjects of one level whose teachers have started writing them in the CMS: matched by syllabus code or name, else shown under the CMS's own name. */
export function beingWritten(boardId: string, levelId: string, listed: BoardSubject[]): BoardSubject[] {
  return CMS_SUBJECTS.filter((c) => CMS_LEVEL[c.id.split("/")[0]] === `${boardId}/${levelId}`).map(
    (c) =>
      listed.find((x) => (x.code && c.codes.includes(x.code)) || slug(x.name) === c.id.split("/")[1]) ?? {
        name: c.name.replace(/^cambridge (igcse|lower secondary)\s*/i, "").replace(/\s*\(.*\)\s*$/, ""),
        code: c.codes.join("/") || undefined,
        base: "",
      },
  );
}

/** Subject names (as in SUBJECTS) that a teacher has started writing on any level, for the home page and menus. */
export const WRITING_SUBJECTS: string[] = [
  ...new Set(
    BOARDS.flatMap((b) =>
      b.levels.flatMap((l) => beingWritten(b.id, l.id, [...l.subjects, ...(l.upcoming ?? []), ...(l.wanted ?? [])]).map((x) => x.base)),
    ),
  ),
].filter((n) => n && !LIVE_SUBJECTS.includes(n));

export const writingNote = (name: string) => ({
  title: `${name} is being written`,
  text: "Our teachers are writing its lessons now. It opens here as soon as the first ones are ready.",
  action: "Got it",
});
