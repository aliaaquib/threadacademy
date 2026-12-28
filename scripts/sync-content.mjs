// Copies the published CMS content into the site before it runs or builds, checking every sub-topic with the CMS's own rules.
// Where the CMS comes from, in order:
//   CMS_DIR             a folder holding the CMS repo
//   ../thread academy cms   the CMS repo next to this one (local work)
//   CMS_GITHUB_TOKEN    a read-only token: the CMS repo (CMS_REPO, default aliaaquib/threadacademy-cms) is cloned (Vercel builds)
// Writes src/content/cms.json (everything, for the pages), src/content/cms-index.json (light, for the course lists)
// src/content/cms-subjects.json (every subject added in the CMS) and src/content/cms-topics.json (their topic lists).
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const sibling = join(root, "..", "thread academy cms");
let cmsDir = process.env.CMS_DIR ? resolve(process.env.CMS_DIR) : sibling;

if (!process.env.CMS_DIR && !existsSync(sibling) && process.env.CMS_GITHUB_TOKEN) {
  cmsDir = join(root, ".cms-cache");
  rmSync(cmsDir, { recursive: true, force: true });
  const repo = process.env.CMS_REPO ?? "aliaaquib/threadacademy-cms";
  // The token goes in a header, not the URL, so it is never saved in the clone's git config.
  const auth = Buffer.from(`x-access-token:${process.env.CMS_GITHUB_TOKEN}`).toString("base64");
  execFileSync("git", ["-c", `http.extraHeader=Authorization: Basic ${auth}`, "clone", "--depth", "1", `https://github.com/${repo}.git`, cmsDir], { stdio: ["ignore", "ignore", "inherit"] });
}

const contentDir = join(cmsDir, "content");
if (!existsSync(contentDir)) {
  console.error(`sync-content: no CMS content at ${contentDir}. Set CMS_DIR, or CMS_GITHUB_TOKEN to clone it from GitHub.`);
  process.exit(1);
}
const { validateSubtopic } = await import(pathToFileURL(join(cmsDir, "lib", "validate.mjs")).href);

const problems = [];
const read = (dir, file) => {
  const path = join(dir, file);
  if (!existsSync(path)) return problems.push(`${path}: missing`), null;
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (e) {
    return problems.push(`${path}: not valid JSON (${e.message})`), null;
  }
};
const dirs = (path) => readdirSync(path, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);

// Writers tend to put the right answer second (or first and third), so students could guess it. This moves the right answers to
// places picked from the question's own words: evenly spread, and the same on every build. The other options keep their order.
// Left alone: picture letters, and options such as "Both" or "None of them" that only make sense in their place.
const FIXED = /^(both|neither|either|all of|none of|no answer|cannot tell)\b|^none$|\b(both|all) (equal|the same)$/i;
const spread = (q) => {
  if (!q.options || q.options.every((o) => /^[A-H]$/.test(o)) || q.options.some((o) => FIXED.test(o))) return;
  const right = new Set([q.answer].flat());
  const rank = (i) => createHash("sha256").update(`${q.question ?? q.q}|${i}`).digest("hex");
  const places = new Set(q.options.map((_, i) => i).sort((a, b) => (rank(a) < rank(b) ? -1 : 1)).slice(0, right.size));
  const rights = q.options.filter((_, i) => right.has(i));
  const wrongs = q.options.filter((_, i) => !right.has(i));
  q.options = q.options.map((_, i) => (places.has(i) ? rights : wrongs).shift());
  q.answer = Array.isArray(q.answer) ? [...places].sort((a, b) => a - b) : [...places][0];
};

const all = [];
// Pictures and recordings in notes are copied to public/lesson-images/<course>/<slug>/, which is rebuilt each time.
const images = join(root, "public", "lesson-images");
rmSync(images, { recursive: true, force: true });
for (const board of dirs(contentDir)) {
  for (const subject of dirs(join(contentDir, board))) {
    for (const folder of dirs(join(contentDir, board, subject))) {
      const dir = join(contentDir, board, subject, folder);
      const m = folder.match(/^(\d+(?:\.\d+)?)-([a-z0-9]+(?:-[a-z0-9]+)*)$/);
      if (!m) {
        problems.push(`${dir}: folder name must be "<code>-<slug>", e.g. 1.2-text-sound-and-images`);
        continue;
      }
      const [, code, slug] = m;
      const files = { meta: read(dir, "meta.json"), notes: read(dir, "notes.json"), quiz: read(dir, "quiz.json"), flashcards: read(dir, "flashcards.json"), keyTerms: read(dir, "key-terms.json") };
      if (Object.values(files).some((f) => f === null)) continue;
      for (const p of validateSubtopic(files, code)) problems.push(`${dir}: ${p.where}: ${p.message}`);
      const { meta, notes, quiz, flashcards, keyTerms } = files;
      for (const b of (notes.notes ?? []).flatMap((n) => n.blocks ?? []).filter((b) => b?.type === "image" || b?.type === "audio")) {
        if (!existsSync(join(dir, b.src ?? ""))) {
          problems.push(`${dir}: ${b.type} ${b.src} is not in the folder`);
          continue;
        }
        const to = join(images, board, subject, slug);
        mkdirSync(to, { recursive: true });
        copyFileSync(join(dir, b.src), join(to, b.src));
        b.src = `/lesson-images/${board}/${subject}/${slug}/${b.src}`;
      }
      if (!problems.length) [...notes.notes.flatMap((n) => n.blocks.filter((b) => b.type === "check")), ...(notes.recall ?? []), ...quiz.questions].forEach(spread);
      all.push({ course: `${board}/${subject}`, code, slug, ...meta, steps: notes.notes.map((n) => n.id), terms: keyTerms.terms.map((t) => [t.term, t.definition]), notes, quiz: quiz.questions, cards: flashcards.cards });
    }
  }
}

if (problems.length) {
  console.error(`sync-content: ${problems.length} problem(s) in the CMS content:\n- ${problems.join("\n- ")}`);
  process.exit(1);
}

const out = join(root, "src", "content");
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "cms.json"), JSON.stringify(all, null, 2));
writeFileSync(join(out, "cms-index.json"), JSON.stringify(all.map(({ notes, quiz, cards, ...rest }) => rest), null, 2));
// Every subject an admin has added. live: it has published lessons, so it gets a course page; the others show as being written.
// codes: the syllabus codes in its name, e.g. "(0610/0970)".
const cmsJson = (file) => JSON.parse(readFileSync(join(cmsDir, "cms", file), "utf8"));
const courses = cmsJson("courses.json");
const levels = new Map(cmsJson("levels.json").map((l) => [l.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), l]));
const CODES = /\s*\(([^)]*\d[^)]*)\)\s*$/;
const subjects = courses.map(({ id, name, board }) => {
  const prefix = id.split("/")[0];
  // An exam board the admin typed in becomes one of its own on the site ("cms-": never mixed up with a listed one).
  const level = levels.get(prefix) ?? (board && { name: board, site: `cms-${prefix}/all` });
  if (!level) {
    console.error(`sync-content: the curriculum of "${name}" (${id}) is not in the CMS's cms/levels.json and it has no board name`);
    process.exit(1);
  }
  const bare = name.replace(CODES, "").trim();
  const title = (bare.toLowerCase().startsWith(level.name.toLowerCase()) && bare.slice(level.name.length).trim()) || bare;
  const codes = (name.match(CODES)?.[1] ?? "").split(/[^0-9A-Za-z]+/).filter(Boolean);
  return { id, title, codes, board: level.name, level: level.site, live: all.some((s) => s.course === id) };
});
writeFileSync(join(out, "cms-subjects.json"), JSON.stringify(subjects, null, 2));
writeFileSync(join(out, "cms-topics.json"), JSON.stringify(Object.fromEntries(courses.map((c) => [c.id, c.topics.map((t) => ({ n: t.n, title: t.title, subtopics: t.subtopics.map(({ code, title }) => ({ code, title })) }))])), null, 2));
console.log(`sync-content: ${all.length} sub-topic(s), ${subjects.length} subject(s), from ${cmsDir}`);
