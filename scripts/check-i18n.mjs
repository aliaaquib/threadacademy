// After a build: every language in src/i18n has the same phrases, each with as many numbers (#) as the English.
import { existsSync, readdirSync, readFileSync } from "node:fs";

const count = (s) => s.split("#").length;
const files = readdirSync("src/i18n").map((f) => [f, JSON.parse(readFileSync(`src/i18n/${f}`, "utf8"))]);
const all = new Set(files.flatMap(([, d]) => Object.keys(d)));
const bad = files.flatMap(([f, d]) => [...all].filter((k) => !d[k] || count(d[k]) !== count(k)).map((k) => `${f}: ${k}`));
if (bad.length) {
  console.error(`check-i18n: missing translation, or a different number of #:\n- ${bad.join("\n- ")}`);
  process.exit(1);
}
console.log(`check-i18n: ${all.size} phrases in ${files.length} languages`);

// Translated lessons (public/i18n/<lang>/<course>/<slug>.json): a translation needs the same **bold**, *italic* and `code` pieces
// as its English, or the page keeps the English. English with no translation is only listed, so an edit in the CMS never stops a build.
const MARKS = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/;
const shape = (s) => s.split(MARKS).map((p, i) => (i % 2 ? p[0] + (p[1] === "*" ? "*" : "") : ""));
const fits = (en, own) => shape(en).join() === shape(own).join() && own.split(MARKS).every((p, i) => i % 2 || !p.trim() || en.split(MARKS)[i]);
const read = (f) => (existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : {});
const SKIP = new Set(["type", "kind", "id", "src", "slug", "code", "course"]);
const strings = (o) => (typeof o === "string" ? (/[a-z]/i.test(o) ? [o] : []) : o && typeof o === "object" ? Object.entries(o).flatMap(([k, v]) => (SKIP.has(k) ? [] : strings(v))) : []);
const cms = JSON.parse(readFileSync("src/content/cms.json", "utf8"));
for (const [lang, course] of [["ru", "cambridge-igcse/geography"]]) {
  const dir = `public/i18n/${lang}`;
  const shared = { ...read(`${dir}/titles.json`), ...read(`${dir}/${course}/key-terms.json`) };
  const wrong = [];
  const missing = [];
  for (const x of cms.filter((c) => c.course === course)) {
    const own = { ...shared, ...read(`${dir}/${course}/${x.slug}.json`) };
    for (const [en, to] of Object.entries(own)) if (!fits(en, to)) wrong.push(`${x.slug}: ${en}`);
    for (const s of new Set(strings([x.title, x.notes, x.quiz, x.cards, x.terms]))) if (!own[s]) missing.push(`${x.slug}: ${s}`);
  }
  if (missing.length) console.warn(`check-i18n: no ${lang} translation, so shown in English:\n- ${missing.join("\n- ")}`);
  if (wrong.length) {
    console.error(`check-i18n: ${lang} text whose bold, italic or code does not match the English:\n- ${wrong.join("\n- ")}`);
    process.exit(1);
  }
  console.log(`check-i18n: ${course} lessons in ${lang}, ${missing.length} strings missing`);
}
