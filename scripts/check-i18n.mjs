// After a build: every language in src/i18n has the same phrases, each with as many numbers (#) as the English.
import { readdirSync, readFileSync } from "node:fs";

const count = (s) => s.split("#").length;
const files = readdirSync("src/i18n").map((f) => [f, JSON.parse(readFileSync(`src/i18n/${f}`, "utf8"))]);
const all = new Set(files.flatMap(([, d]) => Object.keys(d)));
const bad = files.flatMap(([f, d]) => [...all].filter((k) => !d[k] || count(d[k]) !== count(k)).map((k) => `${f}: ${k}`));
if (bad.length) {
  console.error(`check-i18n: missing translation, or a different number of #:\n- ${bad.join("\n- ")}`);
  process.exit(1);
}
console.log(`check-i18n: ${all.size} phrases in ${files.length} languages`);
