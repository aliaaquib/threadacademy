import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import { Flashcards, type Flashcard } from "@/components/lesson/Flashcards";
import { CS as COURSE } from "@/lib/courses";
import { lessonMeta } from "@/lib/courses/meta";
import { NOTES, NumberSystemsNotes } from "../notes";

// Flashcards for sub-topic 1.1 Number systems: Cambridge IGCSE Computer Science 0478 (2026–2028), all of 1.1.
// shortcut: written without a teacher review yet; check every answer before launch.
export const metadata: Metadata = lessonMeta(COURSE, "flashcards", {
  slug: "number-systems",
  title: "Number systems",
  description: "How to convert between binary, denary and hexadecimal, add binary numbers, use logical shifts and write negative numbers in two's complement.",
});

const TOPIC = COURSE.papers[0].topics[0];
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
  { front: "What is hexadecimal?", back: "A base 16 number system that uses 0 to 9, then A (10) to F (15)." },
  { front: "How many bits does one hexadecimal digit stand for?", back: "4 bits (a nibble)." },
  { front: "How do you convert binary to hexadecimal?", back: "Split it into groups of 4 bits from the right, then swap each group for its hex digit." },
  { front: "How do you convert denary to hexadecimal?", back: "Keep dividing by 16, then read the remainders from last to first." },
  { front: "Why is hexadecimal used?", back: "It is shorter than binary, so people can read, understand and type it more easily." },
  { front: "Give three uses of hexadecimal.", back: "For example: MAC addresses, HTML colour codes, IPv6 addresses, error codes, memory dumps." },
  { front: "What is an overflow error?", back: "When a result is too big for the register to hold, such as more than 255 in 8 bits." },
  { front: "What does a logical left shift do?", back: "Moves bits left and fills with zeros on the right. It multiplies by 2 for each place." },
  { front: "What does a logical right shift do?", back: "Moves bits right and fills with zeros on the left. It divides by 2 for each place." },
  { front: "What is the left-most bit worth in 8-bit two's complement?", back: "-128" },
  { front: "What range can 8-bit two's complement hold?", back: "-128 to 127" },
  { front: "How do you make a number negative in two's complement?", back: "Write it in 8 bits, flip every bit, then add 1." },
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
        notes={{ lesson: "igcse-cs-binary-and-denary", subject: "Computer Science", minutes: 35, list: NOTES, body: <NumberSystemsNotes /> }}
      />
      <SiteFooter />
    </>
  );
}
