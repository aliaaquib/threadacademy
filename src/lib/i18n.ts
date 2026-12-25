// The language toggle. Pages stay in English in the code; when a visitor picks another language, the site's own words are
// swapped on the page from src/i18n/<lang>.json. Anything without a translation stays in English.
// Keys are the English text with straight apostrophes and # for each number; the numbers go back in the same order.
export const LANGS = [["en", "English"], ["ru", "Русский"], ["ky", "Кыргызча"], ["tr", "Türkçe"], ["hi", "हिन्दी"]] as const;
export type Lang = (typeof LANGS)[number][0];

const KEY = "ta:lang";
let lang: Lang = "en";
let dict: Record<string, string> = {};

// Courses whose lessons are translated too. Their text is in public/i18n/<lang>/<course>/, one file per sub-topic, and is only
// fetched when that language is on. Keys are the exact English text with its **bold**, *italic* and `code` marks.
// An English sentence edited later in the CMS shows in English until its key and translation are updated.
const LESSONS: Partial<Record<Lang, string[]>> = { ru: ["cambridge-igcse/geography"] };
const MARKS = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/;
// Plain text at even places, marked text (without its marks) at odd ones.
const split = (s: string) => s.split(MARKS).map((p, i) => (i % 2 ? p.replace(/^[*`]+|[*`]+$/g, "") : p));
const keyOf = (parts: string[]) => parts.join("\u0001").replace(/\s+/g, " ").trim();
let lessons = new Map<string, string[]>();

async function loadLessons(l: Lang) {
  const found = new Map<string, string[]>();
  const courses = LESSONS[l];
  if (!courses) return found;
  const [, course, slug] = location.pathname.match(/^\/learn\/([^/]+\/[^/]+)(?:\/([^/]+))?/) ?? [];
  const files = ["titles"];
  if (courses.includes(course)) {
    files.push(`${course}/key-terms`);
    if (slug && !["quiz", "flashcards", "key-terms"].includes(slug)) files.push(`${course}/${slug}`);
  }
  // A file that does not load leaves its text in English.
  const packs = await Promise.all(files.map((f) => fetch(`/i18n/${l}/${f}.json`).then((r) => (r.ok ? r.json() : {})).catch(() => ({}))));
  for (const pack of packs) for (const [en, own] of Object.entries<string>(pack)) found.set(keyOf(split(en)), split(own));
  return found;
}

/** Lesson text without marks, or a sub-topic's name with its code ("1.3 - Rivers"). */
export function plain(text: string) {
  const clean = keyOf([text]);
  const whole = lessons.get(clean);
  if (whole) return whole[0];
  const [, code, name] = clean.match(/^((?:.+ )?\d+\.\d+ (?:- )?)(.+)$/) ?? [];
  const own = name && lessons.get(name);
  return own ? code + own[0] : undefined;
}
const listeners = new Set<() => void>();
export const getLang = () => lang;
export const onLang = (f: () => void) => {
  listeners.add(f);
  return () => void listeners.delete(f);
};

/** The text in the visitor's language, or undefined when it has no translation. */
export function translate(text: string) {
  const clean = text.replace(/\s+/g, " ").trim();
  const found = dict[clean.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\d+/g, "#")];
  if (!found) return plain(clean);
  const numbers = clean.match(/\d+/g) ?? [];
  return found.replace(/#/g, () => numbers.shift() ?? "");
}
/** True if an item's name matches a search typed in English or in the visitor's language. */
export const matches = (name: string, q: string) => name.toLowerCase().includes(q) || !!translate(name)?.toLocaleLowerCase(lang).includes(q);

// Lesson text is only swapped from its own course's files (swapLesson), never word by word; the labels around it (HINTS) are.
const LESSON = ".lesson-body, .check-opt, .quiz-q, .quiz-match, .quiz-words, .quiz-scheme label, .fc-text, .kt-section, .lang, pre, code, kbd, script, style, textarea";
const HINTS = ".card-tag, .check-label, .check-feedback, .worked-label, .callout-title, .reveal-row, .recall-note, #recall-h, #exam-h, .exam-marks, summary, .summary-tools, .lesson-summary > h2, .terms-headrow, .terms-hint, .terms-all, .terms-def .sr-only, .next-up small, .soon-tag, .notes-more, .notes-feedback";
const ATTRS = ["aria-label", "placeholder", "title"];

// What each text node or attribute said in English, and what we changed it to. If it now says something else, React updated it.
type Kept = { src: string; out: string };
const nodes = new WeakMap<Text, Kept>();
const attrs = new WeakMap<Element, Record<string, Kept>>();
const english = (now: string, kept?: Kept) => (kept && kept.out === now ? kept.src : now);

const isText = (n: Node | null): n is Text => n?.nodeType === 3;
const near = (n: Node, side: "previousSibling" | "nextSibling") => {
  let s = n[side];
  while (s?.nodeType === 8) s = s[side];
  return s;
};

const pad = (from: string, to: string) => from.match(/^\s*/)![0] + to.trim() + from.match(/\s*$/)![0];
function put(t: Text, out: string) {
  nodes.set(t, { src: english(t.data, nodes.get(t)), out });
  if (t.data !== out) t.data = out;
}

const MARK = "b, i, code";
const isMark = (n: Node | null) => n instanceof Element && n.matches(MARK) && n.childNodes.length === 1 && isText(n.firstChild);

// A lesson sentence is text with bold, italic or code pieces in it: read it whole, then write each piece back in its own place.
// Returns false if this node is not part of a translated sentence.
function swapLesson(node: Text) {
  if (!lessons.size) return false;
  const el = node.parentElement!;
  let first: Node = isMark(el) ? el : node;
  for (let p = near(first, "previousSibling"); isText(p) || isMark(p); p = near(first, "previousSibling")) first = p!;
  const slots: Text[][] = [[]];
  for (let n: Node | null = first; isText(n) || isMark(n); n = near(n!, "nextSibling")) {
    if (isText(n)) slots.at(-1)!.push(n);
    else slots.push([n!.firstChild as Text], []);
  }
  const own = (t: Text) => english(t.data, nodes.get(t));
  const src = slots.map((s) => s.map(own).join(""));
  // From the start, then without the label in front of it ("Correct." before an explanation).
  for (let i = 0; i < slots.length; i += 2) {
    const rest = slots.slice(i);
    const out = lessons.get(keyOf(src.slice(i)));
    if (!out || out.length !== rest.length || out.some((o, j) => o.trim() && !rest[j].length)) continue;
    if (!rest.some((s) => s.includes(node))) return false;
    rest.forEach((s, j) => {
      let to = out[j];
      if (j === 0) to = src[i].match(/^\s*/)![0] + to.trimStart();
      if (j === rest.length - 1) to = to.trimEnd() + (src[i + j].trim() ? src[i + j].match(/\s*$/)![0] : "");
      s.forEach((t, k) => put(t, k ? "" : to));
    });
    return true;
  }
  // A name in bold on its own, or beside other words ("1.3 - " and its title, a mark scheme point and "(1 mark)").
  const beside = slots.find((s) => s.includes(node))!;
  if (!beside.some((t) => plain(own(t)) !== undefined) || src.some((s, i) => s.trim() && slots[i] !== beside)) return false;
  put(node, pad(own(node), translate(own(node)) ?? own(node)));
  return true;
}

// React splits "Step {n} of {m}" into neighbouring text nodes, so they are translated together, then one by one.
function swapText(node: Text) {
  const el = node.parentElement;
  if (!el) return;
  if (el.closest(LESSON) && !el.closest(HINTS)) {
    const done = swapLesson(node);
    if (!done && nodes.has(node)) put(node, english(node.data, nodes.get(node)));
    // The page says lesson text is English, so a translated sentence says otherwise for screen readers.
    const block = el.matches(MARK) ? el.parentElement! : el;
    if (done) block.lang = lang;
    else if (block.lang && nodes.has(node)) block.lang = "en";
    return;
  }
  let first = node;
  for (let p = near(first, "previousSibling"); isText(p); p = near(first, "previousSibling")) first = p;
  const run: Text[] = [first];
  for (let n = near(first, "nextSibling"); isText(n); n = near(n, "nextSibling")) run.push(n);
  const src = run.map((t) => english(t.data, nodes.get(t)));
  const whole = translate(src.join(""));
  if (whole === undefined && swapLesson(node)) return;
  run.forEach((t, i) => {
    const one = whole === undefined ? translate(src[i]) : undefined;
    const out = whole !== undefined ? (i ? "" : pad(src.join(""), whole)) : one !== undefined ? pad(src[i], one) : src[i];
    nodes.set(t, { src: src[i], out });
    if (t.data !== out) t.data = out;
  });
}

// Labels with lesson text inside them: the words around it are translated with 0 in its place, which must come first.
const AROUND = [/^(Question: |Answer: )(.+)(\. Tap to show the (?:answer|question)\.)$/, /^(Where )(.+)( is taught: \d+ sub-topics?)$/];
function around(label: string) {
  const [, start, text, end] = AROUND.map((r) => label.match(r)).find(Boolean) ?? [];
  return text && translate(`${start}0${end}`)?.replace("0", () => (plain(text) ?? text).replace(/\.$/, ""));
}

function swapAttrs(el: Element) {
  for (const a of ATTRS) {
    const now = el.getAttribute(a);
    if (!now) continue;
    const kept = attrs.get(el) ?? {};
    const src = english(now, kept[a]);
    const out = translate(src) ?? around(src) ?? src;
    attrs.set(el, { ...kept, [a]: { src, out } });
    if (now !== out) el.setAttribute(a, out);
  }
}

function swapAll(root: Node) {
  if (isText(root)) return swapText(root);
  if (!(root instanceof Element)) return;
  swapAttrs(root);
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const n = walk.currentNode;
    if (isText(n)) swapText(n);
    else swapAttrs(n as Element);
  }
}

let observer: MutationObserver | undefined;
let wanted: Lang = "en";
/** Switches the page to a language. It is kept for the next visit unless `keep` is false. */
export async function setLang(next: Lang, keep = true) {
  wanted = next;
  const [words, texts] = await Promise.all([next === "en" ? {} : import(`@/i18n/${next}.json`).then((m) => m.default), loadLessons(next)]);
  if (wanted !== next) return; // another language was picked while this one loaded
  dict = words;
  lessons = texts;
  lang = next;
  document.documentElement.lang = next;
  try {
    if (keep) localStorage.setItem(KEY, next);
  } catch {
    // storage blocked: the choice lasts until the page is left
  }
  swapAll(document.body);
  // Text React adds or changes later (opened menus, quiz answers) is translated as it appears.
  observer ??= new MutationObserver((changes) => {
    for (const c of changes) {
      if (c.type === "childList") {
        c.addedNodes.forEach(swapAll);
        // Text taken out of a sentence: what is left of it is translated again.
        if ([...c.removedNodes].some(isText)) [...c.target.childNodes].filter(isText).forEach(swapText);
      }
      else if (c.type === "attributes") swapAttrs(c.target as Element);
      else swapAll(c.target);
    }
  });
  observer.observe(document.body, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ATTRS });
  listeners.forEach((f) => f());
}

/** Turns on the language picked on an earlier visit, once per page load. With none picked, a Russian browser gets Russian. */
export function restoreLang() {
  if (lang !== "en") return;
  let kept: string | null = null;
  try {
    kept = localStorage.getItem(KEY);
  } catch {
    // storage blocked: go by the browser's language
  }
  if (!kept && /^ru\b/i.test(navigator.language)) setLang("ru", false).catch(() => {});
  else if (kept && kept !== "en" && LANGS.some(([l]) => l === kept)) setLang(kept as Lang).catch(() => {});
}
