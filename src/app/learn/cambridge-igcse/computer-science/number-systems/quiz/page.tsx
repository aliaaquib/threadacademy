import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import { Quiz, type QuizQuestion } from "@/components/lesson/Quiz";
import { CS as COURSE } from "@/lib/courses";
import { lessonMeta } from "@/lib/courses/meta";
import { NOTES, NumberSystemsNotes } from "../notes";

// Quiz for sub-topic 1.1 Number systems: Cambridge IGCSE Computer Science 0478 (2026–2028), all of 1.1.
// shortcut: written without a teacher review yet; check every answer before launch.
export const metadata: Metadata = lessonMeta(COURSE, "quiz", {
  slug: "number-systems",
  title: "Number systems",
  description: "How to convert between binary, denary and hexadecimal, add binary numbers, use logical shifts and write negative numbers in two's complement.",
});

const TOPIC = COURSE.papers[0].topics[0];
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
  { kind: "match", q: "Match each binary number with its hexadecimal value.", pairs: [["00001111", "0F"], ["10100001", "A1"], ["11001100", "CC"], ["01111110", "7E"]] },
  { kind: "choice", q: "What is the denary number 250 in hexadecimal?", options: ["AF", "FA", "F9", "250"], answer: [1] },
  { kind: "choice", q: "What is the hexadecimal number 2F in denary?", options: ["17", "32", "47", "215"], answer: [2] },
  { kind: "choice", q: "Which of these are written in hexadecimal? Select all that apply.", options: ["MAC addresses", "HTML colour codes", "IPv6 addresses", "The data inside a register"], answer: [0, 1, 2] },
  { kind: "choice", q: "What is 00111010 + 00001110?", options: ["01001000", "00110100", "01001100", "00111110"], answer: [0] },
  { kind: "gaps", text: ["An ", ["overflow"], " error happens when the result is greater than ", ["255"], " in an 8-bit register."], bank: ["overflow", "syntax", "255", "127", "256"] },
  { kind: "choice", q: "What does a logical left shift of 2 places do to a positive binary number, if no 1s are lost?", options: ["Multiplies it by 2", "Multiplies it by 4", "Divides it by 4", "Adds 2"], answer: [1] },
  { kind: "choice", q: "What is 10011000 after a logical right shift of 3 places?", options: ["11000000", "00010011", "00110010", "10010011"], answer: [1] },
  { kind: "choice", q: "What is the two's complement number 11110001 in denary?", options: ["-15", "-14", "-113", "241"], answer: [0] },
  { kind: "written", q: "Describe how to write -9 in 8-bit two's complement. [3 marks]", scheme: ["Write 9 in 8 bits: 00001001", "Flip every bit: 11110110", "Add 1: 11110111"] },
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
        notes={{ lesson: "igcse-cs-binary-and-denary", subject: "Computer Science", minutes: 35, list: NOTES, body: <NumberSystemsNotes /> }}
      />
      <SiteFooter />
    </>
  );
}
