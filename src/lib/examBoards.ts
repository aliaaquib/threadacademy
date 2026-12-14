import CMS from "@/content/cms-subjects.json";

// shortcut: syllabus codes typed from memory; check each against the board's website before launch.
// `base` is one of SUBJECTS (src/lib/subjects.ts) and gives the card its icon and colour.

export type BoardSubject = { name: string; code?: string; base: string };
// upcoming: being written now. wanted: not started. Both are shown under "Subjects that need contributors" on /subjects.
// grades: what the visitor picks after the curriculum; a level without grades can't be chosen yet.
export type Level = { id: string; name: string; grades?: string[]; subjects: BoardSubject[]; upcoming?: BoardSubject[]; wanted?: BoardSubject[] };
export type Board = { id: string; name: string; levels: Level[] };

const s = (name: string, code?: string, base = name): BoardSubject => ({ name, code, base });

const CAIE_A_LEVEL = [
  s("Biology", "9700"),
  s("Chemistry", "9701"),
  s("Physics", "9702"),
  s("Mathematics", "9709"),
  s("Computer Science", "9618"),
  s("Information Technology", "9626", "ICT"),
  s("Economics", "9708"),
  s("Business", "9609", "Business Studies"),
  s("Accounting", "9706"),
  s("Geography", "9696"),
  s("History", "9489"),
  s("English Language", "9093"),
  s("Sociology", "9699"),
  s("Psychology", "9990"),
  s("Design and Technology", "9705"),
];

const LISTED: Board[] = [
  {
    id: "caie",
    name: "Cambridge (CAIE)",
    levels: [
      {
        id: "igcse",
        name: "IGCSE",
        grades: ["Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"],
        subjects: [
          s("Biology", "0610"),
          s("Chemistry", "0620"),
          s("Physics", "0625"),
          s("Mathematics", "0580"),
          s("Additional Mathematics", "0606", "Mathematics"),
          s("Computer Science", "0478"),
          s("ICT", "0417"),
          s("Economics", "0455"),
          s("Business Studies", "0450"),
          s("Accounting", "0452"),
          s("Geography", "0460"),
          s("History", "0470"),
          s("First Language English", "0500", "English Language"),
          s("Sociology", "0495"),
          s("Design and Technology", "0445"),
        ],
        // shortcut: example statuses; replace with the real list of what is being written and what needs help.
        upcoming: [s("Co-ordinated Sciences", "0654", "Physics"), s("Combined Science", "0653", "Physics"), s("Environmental Management", "0680", "Geography")],
        wanted: [
          s("French - First Language", "0501", "English Language"),
          s("Hindi as a Second Language", "0549", "English Language"),
          s("Marine Science", "0697", "Biology"),
          s("Global Perspectives", "0457", "Sociology"),
        ],
      },
      { id: "as", name: "AS Level", subjects: CAIE_A_LEVEL },
      { id: "a2", name: "A2 Level", subjects: CAIE_A_LEVEL },
      {
        id: "lower-secondary",
        name: "Lower Secondary",
        grades: ["Stage 7", "Stage 8", "Stage 9"],
        subjects: [s("Computing", "0860"), s("English", "1111", "English Language"), s("Mathematics", "1112"), s("Science", "1113", "Physics")],
      },
      {
        id: "o-level",
        name: "O Level",
        subjects: [
          s("Biology", "5090"),
          s("Chemistry", "5070"),
          s("Physics", "5054"),
          s("Mathematics D", "4024", "Mathematics"),
          s("Computer Science", "2210"),
          s("Economics", "2281"),
          s("Business Studies", "7115"),
          s("Principles of Accounts", "7110", "Accounting"),
          s("Geography", "2217"),
          s("History", "2147"),
          s("English Language", "1123"),
          s("Sociology", "2251"),
        ],
      },
    ],
  },
  {
    id: "edexcel",
    name: "Pearson Edexcel",
    levels: [
      {
        id: "igcse",
        name: "International GCSE",
        subjects: [
          s("Biology", "4BI1"),
          s("Chemistry", "4CH1"),
          s("Physics", "4PH1"),
          s("Mathematics A", "4MA1", "Mathematics"),
          s("Computer Science", "4CP0"),
          s("Economics", "4EC1"),
          s("Business", "4BS1", "Business Studies"),
          s("Accounting", "4AC1"),
          s("Geography", "4GE1"),
          s("History", "4HI1"),
          s("English Language A", "4EA1", "English Language"),
        ],
      },
      {
        id: "gcse",
        name: "GCSE",
        subjects: [
          s("Biology", "1BI0"),
          s("Chemistry", "1CH0"),
          s("Physics", "1PH0"),
          s("Mathematics", "1MA1"),
          s("Computer Science", "1CP2"),
          s("Business", "1BS0", "Business Studies"),
          s("English Language", "1EN0"),
        ],
      },
      {
        id: "ial",
        name: "International A Level",
        subjects: [
          s("Biology", undefined),
          s("Chemistry", undefined),
          s("Physics", undefined),
          s("Mathematics", undefined),
          s("Economics", undefined),
          s("Business", undefined, "Business Studies"),
          s("Accounting", undefined),
          s("Psychology", undefined),
        ],
      },
    ],
  },
  {
    id: "aqa",
    name: "AQA",
    levels: [
      {
        id: "gcse",
        name: "GCSE",
        subjects: [
          s("Biology", "8461"),
          s("Chemistry", "8462"),
          s("Physics", "8463"),
          s("Mathematics", "8300"),
          s("Computer Science", "8525"),
          s("Economics", "8136"),
          s("Business", "8132", "Business Studies"),
          s("Geography", "8035"),
          s("History", "8145"),
          s("English Language", "8700"),
          s("Sociology", "8192"),
          s("Psychology", "8182"),
          s("Design and Technology", "8552"),
        ],
      },
      {
        id: "a-level",
        name: "A Level",
        subjects: [
          s("Biology", "7402"),
          s("Chemistry", "7405"),
          s("Physics", "7408"),
          s("Mathematics", "7357"),
          s("Computer Science", "7517"),
          s("Economics", "7136"),
          s("Business", "7132", "Business Studies"),
          s("Accounting", "7127"),
          s("Geography", "7037"),
          s("History", "7042"),
          s("English Language", "7702"),
          s("Sociology", "7192"),
          s("Psychology", "7182"),
          s("Design and Technology", "7552"),
        ],
      },
    ],
  },
  {
    id: "ib",
    name: "IB",
    levels: [
      {
        id: "myp",
        name: "Middle Years Programme",
        subjects: [s("Sciences", undefined, "Physics"), s("Mathematics"), s("Individuals and Societies", undefined, "Geography"), s("Language and Literature", undefined, "English Language"), s("Design", undefined, "Design and Technology")],
      },
      {
        id: "dp",
        name: "Diploma Programme",
        subjects: [
          s("Biology"),
          s("Chemistry"),
          s("Physics"),
          s("Mathematics: Analysis and Approaches", undefined, "Mathematics"),
          s("Computer Science"),
          s("Economics"),
          s("Business Management", undefined, "Business Studies"),
          s("Geography"),
          s("History"),
          s("Psychology"),
          s("Design Technology", undefined, "Design and Technology"),
        ],
      },
    ],
  },
  {
    id: "college-board",
    name: "College Board",
    levels: [
      {
        id: "ap",
        name: "AP",
        subjects: [
          s("AP Biology", undefined, "Biology"),
          s("AP Chemistry", undefined, "Chemistry"),
          s("AP Physics 1", undefined, "Physics"),
          s("AP Calculus AB", undefined, "Mathematics"),
          s("AP Computer Science A", undefined, "Computer Science"),
          s("AP Macroeconomics", undefined, "Economics"),
          s("AP Human Geography", undefined, "Geography"),
          s("AP World History", undefined, "History"),
          s("AP English Language", undefined, "English Language"),
          s("AP Psychology", undefined, "Psychology"),
        ],
      },
    ],
  },
  {
    id: "cbse",
    name: "CBSE",
    levels: [
      {
        id: "class-10",
        name: "Class X",
        subjects: [s("Mathematics", "041"), s("Science", "086", "Physics"), s("Social Science", "087", "Geography"), s("English", "184", "English Language"), s("Information Technology", "402", "ICT")],
      },
      {
        id: "class-12",
        name: "Class XII",
        subjects: [
          s("Physics", "042"),
          s("Chemistry", "043"),
          s("Biology", "044"),
          s("Mathematics", "041"),
          s("Computer Science", "083"),
          s("Economics", "030"),
          s("Business Studies", "054"),
          s("Accountancy", "055", "Accounting"),
          s("Geography", "029"),
          s("History", "027"),
          s("Psychology", "037"),
          s("Sociology", "039"),
          s("English Core", "301", "English Language"),
        ],
      },
    ],
  },
];

// Exam boards an admin typed in the CMS follow the listed ones, each with one level holding all its subjects.
const ADDED = new Map(CMS.filter((c) => c.level.startsWith("cms-")).map((c) => [c.level.split("/")[0], c.board]));
export const BOARDS: Board[] = [...LISTED, ...[...ADDED].map(([id, name]) => ({ id, name, levels: [{ id: "all", name: "All levels", subjects: [] }] }))];
