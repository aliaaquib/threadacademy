import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { ExamCorner, ExamQuestion, NextUp, Recall } from "@/components/lesson/Blocks";
import { Check, KeyTerms, NotesFeedback, Summary } from "@/components/lesson/Interactive";
import { NextRow, NotesPage } from "@/components/lesson/NotesPage";
import { CS as COURSE } from "@/lib/courses";
import { NOTES, NumberSystemsNotes } from "./notes";

// Notes for sub-topic 1.1 Number systems: Cambridge IGCSE Computer Science 0478 (2026–2028), 1.1 points 1, 2(a) and 2(b)(i).
// shortcut: written without a teacher review yet; check every fact and mark scheme before launch.
export const metadata: Metadata = pageMeta(
  "1.1 Number systems · IGCSE Computer Science",
  "Why computers use binary, and how to convert between binary and denary, with notes, instant checks and exam-style questions.",
  "/learn/cambridge-igcse/computer-science/number-systems",
);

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
      minutes={12}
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
      </ExamCorner>
    </NotesPage>
  );
}
