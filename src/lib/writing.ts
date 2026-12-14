import { CMS_SUBJECTS, LIVE_SUBJECTS } from "./subjects";

/** Subject names (as in SUBJECTS) that are being written on some level and not open on any, for the home page and menus. */
export const WRITING_SUBJECTS = CMS_SUBJECTS.map((x) => x.base).filter((n) => !LIVE_SUBJECTS.includes(n));

export const writingNote = (name: string) => ({
  title: `${name} is being written`,
  text: "Our teachers are writing its lessons now. It opens here as soon as the first ones are ready.",
  action: "Got it",
});
