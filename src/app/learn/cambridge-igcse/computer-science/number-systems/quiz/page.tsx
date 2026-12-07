import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import SiteFooter from "@/components/SiteFooter";
import { Quiz, type QuizQuestion } from "@/components/lesson/Quiz";
import { COURSE, PAPERS } from "@/lib/courses/igcseComputerScience";
import { NOTES, NumberSystemsNotes } from "../notes";

// Quiz for sub-topic 1.1 Number systems: Cambridge IGCSE Computer Science 0478 (2026–2028), 1.1 points 1, 2(a) and 2(b)(i).
// shortcut: written without a teacher review yet; check every answer before launch.
export const metadata: Metadata = pageMeta(
  "1.1 Number systems quiz · IGCSE Computer Science · Thread Academy",
  "Test yourself on binary and denary: matching, gap fills, conversions and an exam-style question, marked as you go.",
  "/learn/cambridge-igcse/computer-science/number-systems/quiz",
);

const TOPIC = PAPERS[0].topics[0];
const SUBTOPICS = TOPIC.subtopics.map((s) => ({ code: s.code, title: s.title, href: s.lessons?.find((l) => l.href)?.href }));

const QUESTIONS: QuizQuestion[] = [
  {
    kind: "match",
    q: "Match each term with its description.",
    pairs: [
      ["Binary", "A base 2 number system that uses the digits 0 and 1"],
      ["Denary", "A base 10 number system that uses the digits 0 to 9"],
      ["Bit", "A single binary digit: one 0 or 1"],
    ],
  },
  {
    kind: "gaps",
    text: ["Computers use binary because they are made of ", ["transistors", "switches"], " that have two states: on (1) and ", ["off"], " (0)."],
    bank: ["pixels", "transistors", "open", "off", "registers", "high"],
  },
  { kind: "choice", q: "What is the binary number 00001101 in denary?", options: ["11", "13", "15", "26"], answer: [1] },
  { kind: "gaps", q: "What is the name for a single binary digit?", text: [["bit"]], bank: ["byte", "nibble", "bit", "digit", "register"] },
  { kind: "choice", q: "8 bits can hold denary values from 0 to 256.", options: ["True", "False"], answer: [1] },
  { kind: "choice", q: "What is 99 in 8-bit binary?", options: ["1100011", "01100110", "01100011", "10011001"], answer: [2] },
  {
    kind: "choice",
    q: "Which of these statements about binary are true? Select all that apply.",
    options: [
      "Each column is worth double the column to its right",
      "The right-most column is always worth 1",
      "Binary uses the digits 0, 1 and 2",
      "Logic gates process data as 1s and 0s",
    ],
    answer: [0, 1, 3],
  },
  {
    kind: "written",
    q: "Describe how to convert the denary number 37 into 8-bit binary. [2 marks]",
    scheme: [
      "Write the place values 128 to 1; working from the left, write 1 where a value fits into what is left and subtract it, otherwise write 0",
      "Gives 00100101 (32 + 4 + 1 = 37)",
    ],
  },
  { kind: "choice", q: "What is the largest denary number that can be stored in 16 bits?", options: ["255", "32 768", "65 535", "65 536"], answer: [2] },
  {
    kind: "gaps",
    text: ["In an 8-bit binary number, the left-most bit is worth ", ["128"], " and the right-most bit is worth ", ["1"], "."],
    bank: ["256", "128", "64", "2", "1", "0"],
  },
];

export default function NumberSystemsQuiz() {
  return (
    <>
      <Quiz
        id="igcse-cs-1.1"
        title="IGCSE Computer Science 1.1 Number systems"
        backHref={SUBTOPICS[0].href ?? COURSE.href}
        current={SUBTOPICS[0]}
        topic={{ n: TOPIC.n, title: TOPIC.title, subtopics: SUBTOPICS }}
        questions={QUESTIONS}
        next={{ title: `${SUBTOPICS[1].code} - ${SUBTOPICS[1].title}`, href: SUBTOPICS[1].href && `${SUBTOPICS[1].href}/quiz` }}
        notes={{ lesson: "igcse-cs-binary-and-denary", subject: "Computer Science", minutes: 12, list: NOTES, body: <NumberSystemsNotes /> }}
      />
      <SiteFooter />
    </>
  );
}
