import type { Paper } from "./types";

// Cambridge Lower Secondary Physics: the physics strand of Lower Secondary Science, in our teacher's own outline.
// Only Stage 7 is planned so far; Stages 8 and 9 show as coming soon. Codes must match cms/courses.json in the CMS once it is added there.
// A sub-topic's `tag` marks one taught briefly ("Brief coverage") or through a class practical ("Practical activity").
const BRIEF = "Brief coverage";
const PRACTICAL = "Practical activity";
const t = (n: number, title: string, ...subs: (string | [string, string])[]) => ({
  n,
  stage: "Stage 7",
  title,
  subtopics: subs.map((s, i) => (typeof s === "string" ? { code: `${n}.${i + 1}`, title: s } : { code: `${n}.${i + 1}`, title: s[0], tag: s[1] })),
});

export const PAPERS: Paper[] = [
  {
    title: "Stage 7",
    topics: [
      t(1, "Energy",
        "What is energy?",
        ["Asking questions about energy", BRIEF],
        "Energy types",
        "Energy transfer and dissipation",
        "Gravitational potential energy and kinetic energy",
        ["Planning: pendulum motion", PRACTICAL],
        "Elastic potential energy",
      ),
      t(2, "Forces",
        "Introduction to forces",
        "Gravity",
        ["How 'old' is gravity?", BRIEF],
        "Air resistance",
        ["Planning fair tests: streamlining", PRACTICAL],
        "Round in circles",
      ),
      t(3, "Sound",
        "Sound waves and how they travel",
        "Detecting sounds",
        "Echoes",
      ),
      t(4, "Electricity",
        "Charging up",
        "Electric circuits",
        "Electric current",
        "Modelling electric circuits",
        "Dangers of electricity",
      ),
      t(5, "The Earth in space",
        "Our planet: day and night",
        "Our planet: seasons",
        "The night sky",
        "Our Solar System",
        "The Moon",
        ["Changing ideas 1: ancient astronomy", BRIEF],
        ["Changing ideas 2: geocentric model", BRIEF],
        ["Changing ideas 3: modern astronomy", BRIEF],
        "Using planetary data",
      ),
    ],
  },
  { title: "Stage 8", topics: [] },
  { title: "Stage 9", topics: [] },
];
