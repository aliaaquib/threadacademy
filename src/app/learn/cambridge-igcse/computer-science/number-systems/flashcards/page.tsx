import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import SiteFooter from "@/components/SiteFooter";
import { Flashcards, type Flashcard } from "@/components/lesson/Flashcards";
import { COURSE, PAPERS } from "@/lib/courses/igcseComputerScience";
import { NOTES, NumberSystemsNotes } from "../notes";

// Flashcards for sub-topic 1.1 Number systems: Cambridge IGCSE Computer Science 0478 (2026–2028), 1.1 points 1, 2(a) and 2(b)(i).
// shortcut: written without a teacher review yet; check every answer before launch.
export const metadata: Metadata = pageMeta(
  "1.1 Number systems flashcards · IGCSE Computer Science · Thread Academy",
  "Flip through binary and denary flashcards: key terms, place values and conversions, and mark the ones you're still learning.",
  "/learn/cambridge-igcse/computer-science/number-systems/flashcards",
);

const TOPIC = PAPERS[0].topics[0];
const SUBTOPICS = TOPIC.subtopics.map((s) => ({ code: s.code, title: s.title, href: s.lessons?.find((l) => l.href)?.href }));

const CARDS: Flashcard[] = [
  { front: "What is binary?", back: "A base 2 number system that uses only the digits 0 and 1." },
  { front: "What is denary?", back: "A base 10 number system that uses the digits 0 to 9: the numbers we use every day." },
  { front: "What is a bit?", back: "A single binary digit: one 0 or 1." },
  { front: "Why do computers use binary?", back: "They are made of switches (transistors) that only have two states: on (1) and off (0)." },
  { front: "What must happen to text, images and sound before a computer can process them?", back: "They must be converted to binary." },
  { front: "Which parts of a computer process and store binary data?", back: "Logic gates process it, and registers store it while it is being used." },
  { front: "What are the place values of an 8-bit binary number?", back: "128, 64, 32, 16, 8, 4, 2, 1" },
  { front: "How do you convert binary to denary?", back: "Add up the place values that have a 1 under them." },
  { front: "How do you convert denary to binary?", back: "Work from the left: write 1 where the place value fits into what is left and subtract it, otherwise write 0." },
  { front: "Convert 01001010 to denary.", back: "74 (64 + 8 + 2)" },
  { front: "Convert 157 to 8-bit binary.", back: "10011101 (128 + 16 + 8 + 4 + 1)" },
  { front: "What range of denary numbers can 8 bits hold?", back: "0 to 255" },
  { front: "What is the largest denary number 16 bits can hold?", back: "65 535" },
  { front: "A question asks for 45 as an 8-bit binary number. What do you write?", back: "00101101: keep the leading zeros so there are 8 bits." },
];

export default function NumberSystemsFlashcards() {
  return (
    <>
      <Flashcards
        id="igcse-cs-1.1"
        title="IGCSE Computer Science 1.1 Number systems"
        backHref={SUBTOPICS[0].href ?? COURSE.href}
        current={SUBTOPICS[0]}
        topic={{ n: TOPIC.n, title: TOPIC.title, subtopics: SUBTOPICS }}
        cards={CARDS}
        next={{ title: `${SUBTOPICS[1].code} - ${SUBTOPICS[1].title}`, href: SUBTOPICS[1].href && `${SUBTOPICS[1].href}/flashcards` }}
        notes={{ lesson: "igcse-cs-binary-and-denary", subject: "Computer Science", minutes: 12, list: NOTES, body: <NumberSystemsNotes /> }}
      />
      <SiteFooter />
    </>
  );
}
