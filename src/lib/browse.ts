import { SHOWN_BOARDS as BOARDS } from "./examBoards";
import { isLiveBoard, levelSubjects } from "./subjects";
import { COURSES } from "./courses";
import { soonHref } from "./site";

// The two /browse trees. Only import this from server pages: it holds every course's topic list.
// A node with children folds open; one without is a link, or plain text marked Soon when it has no page yet.
export type BrowseNode = { name: string; note?: string; href?: string; soon?: boolean; children?: BrowseNode[] };

// A subject's Stage → Unit → Topic list from its course. A course with one paper (CMS subjects) has no Stage step.
function subjectNode(level: string, x: { name: string; code?: string; href?: string }): BrowseNode {
  const course = COURSES.find((c) => c.href === x.href);
  if (!course) return { name: x.name, note: x.code, href: soonHref(`${level} ${x.name}`), soon: true };
  const units = (topics: (typeof course.papers)[number]["topics"]): BrowseNode[] =>
    topics.map((t) => ({
      name: `${course.topicWord ?? "Topic"} ${t.no ?? t.n}: ${t.title}`,
      children: t.subtopics.map((s) => {
        const href = s.lessons?.find((l) => l.href)?.href;
        return { name: `${s.no ?? s.code} ${s.title}`, note: s.tag, href, soon: !href };
      }),
    }));
  const children = course.papers.length === 1 ? units(course.papers[0].topics) : course.papers.map((p) => (p.topics.length ? { name: p.title, children: units(p.topics) } : { name: p.title, soon: true }));
  return { name: x.name, note: x.code, href: course.href, children };
}

/** Curriculum → Programme → Subject → Stage → Unit → Topic. */
export const BY_CURRICULUM: BrowseNode[] = BOARDS.filter((b) => isLiveBoard(b.id)).map((b) => ({
  name: b.name,
  children: b.levels.map((l) => ({ name: l.name, children: levelSubjects(b.id, l.id).map((x) => subjectNode(l.name, x)) })),
}));

/** Subject → Curriculum → Programme → Stage → Unit → Topic: the same tree, regrouped by subject name. */
export const BY_SUBJECT: BrowseNode[] = (() => {
  const subjects = new Map<string, BrowseNode[]>();
  for (const board of BY_CURRICULUM)
    for (const level of board.children!)
      for (const s of level.children!) {
        const boards = subjects.get(s.name) ?? subjects.set(s.name, []).get(s.name)!;
        let b = boards.find((x) => x.name === board.name);
        if (!b) boards.push((b = { name: board.name, children: [] }));
        b.children!.push({ ...s, name: level.name });
      }
  return [...subjects].sort(([a], [b]) => a.localeCompare(b)).map(([name, children]) => ({ name, children }));
})();
