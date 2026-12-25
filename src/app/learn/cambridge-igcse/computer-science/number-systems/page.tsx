import type { Metadata } from "next";
import { ExamCorner, ExamQuestion, NextUp, Recall } from "@/components/lesson/Blocks";
import { Check, KeyTerms, NotesFeedback, Summary } from "@/components/lesson/Interactive";
import { NextRow, NotesPage } from "@/components/lesson/NotesPage";
import { CS as COURSE } from "@/lib/courses";
import { lessonMeta } from "@/lib/courses/meta";
import { NOTES, NumberSystemsNotes } from "./notes";

// Notes for sub-topic 1.1 Number systems: Cambridge IGCSE Computer Science 0478 (2026–2028), all of 1.1.
// shortcut: written without a teacher review yet; check every fact and mark scheme before launch.
export const metadata: Metadata = lessonMeta(COURSE, "notes", {
  slug: "number-systems",
  title: "Number systems",
  description: "How to convert between binary, denary and hexadecimal, add binary numbers, use logical shifts and write negative numbers in two's complement.",
  exam: true,
});

const TOPIC = COURSE.papers[0].topics[0];
const SUBTOPICS = TOPIC.subtopics.map((s) => ({ code: s.code, title: s.title, href: s.lessons?.find((l) => l.href)?.href }));

export default function NumberSystems() {
  return (
    <NotesPage
      id="igcse-cs-binary-and-denary"
      subject="Computer Science"
      backHref={COURSE.href}
      current={SUBTOPICS[0]}
      topic={{ n: TOPIC.n, title: TOPIC.title, subtopics: SUBTOPICS }}
      minutes={35}
      notes={NOTES}
      quizHref="/learn/cambridge-igcse/computer-science/number-systems/quiz"
      flashcardsHref="/learn/cambridge-igcse/computer-science/number-systems/flashcards"
      end={
        <>
          <KeyTerms terms={TOPIC.subtopics[0].terms!} />

          <Summary
            id="key-points"
            points={[
              "Computers use binary because their switches (transistors) have two states: on = 1, off = 0.",
              "All data (numbers, text, images and sound) must be converted to binary to be processed.",
              "Denary is base 10; binary is base 2, and each binary column is double the one to its right.",
              "Binary to denary: add the place values that have a 1.",
              "Denary to binary: work left to right, writing 1 when a place value fits and subtracting it.",
              "8 bits hold 0 to 255; give all 8 bits when a question asks for 8-bit binary.",
              "Hexadecimal is base 16 (0 to 9, then A to F). One hex digit is 4 bits.",
              "Hexadecimal is used because it is shorter and easier for people to read than binary.",
              "Overflow happens when an answer is too big for the register: more than 255 in 8 bits.",
              "A left shift multiplies by 2 for each place; a right shift divides by 2 for each place. Bits off the end are lost.",
              "In 8-bit two's complement the left-most bit is worth −128, so the range is −128 to 127.",
              "To make a number negative: write it in 8 bits, flip every bit, then add 1.",
            ]}
          >
            <NextRow quizHref="/learn/cambridge-igcse/computer-science/number-systems/quiz" flashcardsHref="/learn/cambridge-igcse/computer-science/number-systems/flashcards">
              <NextUp title={`${SUBTOPICS[1].code} - ${SUBTOPICS[1].title}`} href={SUBTOPICS[1].href} />
            </NextRow>
            <NotesFeedback id="igcse-cs-1.1" title="IGCSE Computer Science 1.1 Number systems" />
          </Summary>
        </>
      }
    >
      <Recall>
        <Check
          id="recall-1"
          save={false}
          question="In the number 4 706, what is the 7 worth?"
          options={["7", "70", "700", "7 000"]}
          answer={2}
          explain="The 7 is in the hundreds column, so it is worth 7 × 100 = 700."
        />
        <Check
          id="recall-2"
          save={false}
          question="What is 2 × 2 × 2 × 2?"
          options={["8", "16", "32", "6"]}
          answer={1}
          explain="2 × 2 = 4, × 2 = 8, × 2 = 16. Doubling like this is the key to binary."
        />
      </Recall>

      <NumberSystemsNotes />


      <ExamCorner>
        <ExamQuestion
          question="Explain why computers use binary to represent data."
          marks={2}
          scheme={[
            "Computers are made of switches / transistors / logic gates (1 mark)",
            "…that only have two states, on and off, which are represented by 1 and 0 (1 mark)",
          ]}
          note={<>&ldquo;Explain&rdquo; means give the reason <i>and</i> how it links. &ldquo;Because it is easier&rdquo; scores nothing.</>}
        />
        <ExamQuestion
          question="Convert the denary number 201 into 8-bit binary."
          marks={1}
          scheme={[<><code>11001001</code> (128 + 64 + 8 + 1)</>]}
          note="All 8 bits are needed for the mark. Show your working, so a slip still shows your method."
        />
        <ExamQuestion
          question="A technician writes MAC addresses in hexadecimal. Explain why hexadecimal is used instead of binary."
          marks={2}
          scheme={[
            "Hexadecimal is a shorter representation of the same value; one hex digit replaces 4 bits (1 mark)",
            "…so it is easier for people to read / understand / type without mistakes (1 mark)",
          ]}
          note="Don't say it saves storage or runs faster: the computer still uses binary."
        />
        <ExamQuestion
          question={<>Add the 8-bit binary integers <code>01101011</code> and <code>10011010</code>. Show your working, and name the error that occurs when the answer is stored in an 8-bit register.</>}
          marks={3}
          scheme={[
            "Correct carries shown (1 mark)",
            <>Correct answer: <code>1 00000101</code> (1 mark)</>,
            "Overflow (error) (1 mark)",
          ]}
          note="Check in denary: 107 + 154 = 261, which is greater than 255."
        />
        <ExamQuestion
          question={<>Perform a logical right shift of 2 places on <code>10110100</code>. State the effect this has on the number.</>}
          marks={2}
          scheme={[<><code>00101101</code> (1 mark)</>, "The number is divided by 4 (1 mark)"]}
          note="180 ÷ 4 = 45. Only zeros were lost, so the answer is exact."
        />
        <ExamQuestion
          question="Convert the denary number −37 into an 8-bit two's complement integer. Show your working."
          marks={2}
          scheme={[<>Working: <code>00100101</code> flipped to <code>11011010</code>, then add 1 (1 mark)</>, <><code>11011011</code> (1 mark)</>]}
          note="Check: −128 + 64 + 16 + 8 + 2 + 1 = −37."
        />
      </ExamCorner>
    </NotesPage>
  );
}
