// The language toggle. Pages stay in English in the code; when a visitor picks another language, the site's own words are
// swapped on the page from src/i18n/<lang>.json. Anything without a translation stays in English.
// Keys are the English text with straight apostrophes and # for each number; the numbers go back in the same order.
export const LANGS = [["en", "English"], ["ru", "Русский"], ["ky", "Кыргызча"], ["tr", "Türkçe"], ["hi", "हिन्दी"]] as const;
export type Lang = (typeof LANGS)[number][0];

const KEY = "ta:lang";
let lang: Lang = "en";
let dict: Record<string, string> = {};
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
  if (!found) return;
  const numbers = clean.match(/\d+/g) ?? [];
  return found.replace(/#/g, () => numbers.shift() ?? "");
}
/** True if an item's name matches a search typed in English or in the visitor's language. */
export const matches = (name: string, q: string) => name.toLowerCase().includes(q) || !!translate(name)?.toLocaleLowerCase(lang).includes(q);

// Lesson text is English-only, so single words in it must not be swapped; the labels around it (HINTS) still are.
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

// React splits "Step {n} of {m}" into neighbouring text nodes, so they are translated together, then one by one.
function swapText(node: Text) {
  const el = node.parentElement;
  if (!el || (el.closest(LESSON) && !el.closest(HINTS))) return;
  let first = node;
  for (let p = near(first, "previousSibling"); isText(p); p = near(first, "previousSibling")) first = p;
  const run: Text[] = [first];
  for (let n = near(first, "nextSibling"); isText(n); n = near(n, "nextSibling")) run.push(n);
  const src = run.map((t) => english(t.data, nodes.get(t)));
  const pad = (from: string, to: string) => from.match(/^\s*/)![0] + to + from.match(/\s*$/)![0];
  const whole = translate(src.join(""));
  run.forEach((t, i) => {
    const one = whole === undefined ? translate(src[i]) : undefined;
    const out = whole !== undefined ? (i ? "" : pad(src.join(""), whole)) : one !== undefined ? pad(src[i], one) : src[i];
    nodes.set(t, { src: src[i], out });
    if (t.data !== out) t.data = out;
  });
}

function swapAttrs(el: Element) {
  for (const a of ATTRS) {
    const now = el.getAttribute(a);
    if (!now) continue;
    const kept = attrs.get(el) ?? {};
    const src = english(now, kept[a]);
    const out = translate(src) ?? src;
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
export async function setLang(next: Lang) {
  wanted = next;
  const words = next === "en" ? {} : (await import(`@/i18n/${next}.json`)).default;
  if (wanted !== next) return; // another language was picked while this one loaded
  dict = words;
  lang = next;
  document.documentElement.lang = next;
  try {
    localStorage.setItem(KEY, next);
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

/** Turns on the language kept from an earlier visit, once per page load. */
export function restoreLang() {
  if (lang !== "en") return;
  try {
    const kept = localStorage.getItem(KEY);
    if (kept && kept !== "en" && LANGS.some(([l]) => l === kept)) setLang(kept as Lang).catch(() => {});
  } catch {
    // storage blocked: stay in English
  }
}
