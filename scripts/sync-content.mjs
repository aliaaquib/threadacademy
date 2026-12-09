// Copies the published CMS content into the site before it runs or builds, checking every sub-topic with the CMS's own rules.
// Where the CMS comes from, in order:
//   CMS_DIR             a folder holding the CMS repo
//   ../thread academy cms   the CMS repo next to this one (local work)
//   CMS_GITHUB_TOKEN    a read-only token: the CMS repo (CMS_REPO, default aliaaquib/threadacademy-cms) is cloned (Vercel builds)
// Writes src/content/cms.json (everything, for the pages), src/content/cms-index.json (light, for the course lists)
// and src/content/cms-subjects.json (subjects whose teachers have started writing them, for the subjects page).
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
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

const all = [];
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
// A subject counts as being written once it has topics in the CMS. codes: the syllabus codes in its name, e.g. "(0610/0970)".
const courses = JSON.parse(readFileSync(join(cmsDir, "cms", "courses.json"), "utf8"));
const writing = courses
  .filter((c) => c.topics.length)
  .map((c) => ({ id: c.id, name: c.name, codes: (c.name.match(/\(([^)]*)\)\s*$/)?.[1] ?? "").split(/[^0-9A-Za-z]+/).filter(Boolean) }));
writeFileSync(join(out, "cms-subjects.json"), JSON.stringify(writing, null, 2));
console.log(`sync-content: ${all.length} sub-topic(s), ${writing.length} subject(s) being written, from ${cmsDir}`);
