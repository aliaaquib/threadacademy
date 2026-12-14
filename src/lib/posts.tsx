import { AAQUIB_ALI, type Author } from "./authors";

// Blog posts, newest first. To add one, copy an entry: the blog page, its own page, the sitemap and its poster pick it up by themselves.
// `key` is optional: the words of the title shown large and red on the poster (else the longest word is used).
// The poster's drawing comes from the body: a small table, "Week 1: ..." headings, a program, a table of stages, or a notebook of the headings.
export type Post = { slug: string; title: string; summary: string; date: string; minutes: number; tag: string; key?: string; author: Author; body: React.ReactNode };

const CS = "/learn/cambridge-igcse/computer-science";
const LS = "/learn/cambridge-lower-secondary/computing";

export const POSTS: Post[] = [
  {
    slug: "how-to-revise-igcse-computer-science",
    title: "How to revise for IGCSE Computer Science",
    summary: "A simple four-week plan for Cambridge IGCSE Computer Science (0478), with what to do for each paper.",
    date: "2026-12-14",
    minutes: 4,
    tag: "Exam skills",
    key: "revise",
    author: AAQUIB_ALI,
    body: (
      <>
        <p>Reading your notes again feels like revision, but it&rsquo;s easy to read a page and remember very little. You learn more when you close the book and try to answer a question.</p>
        <p>This plan uses that idea. It takes four weeks, with about 30 minutes a day, five days a week.</p>
        <h2>Know the two papers</h2>
        <div className="cms-table" tabIndex={0} role="region" aria-label="The two exam papers">
          <table>
            <thead><tr><th scope="col">Paper</th><th scope="col">What it tests</th><th scope="col">Length and marks</th></tr></thead>
            <tbody>
              <tr><th scope="row">1. Computer systems</th><td>Topics 1 to 6: data, hardware, software, the internet and new technologies</td><td>1 hour 45 minutes, 75 marks</td></tr>
              <tr><th scope="row">2. Algorithms, programming and logic</th><td>Topics 7 to 10: algorithms, programming, databases and Boolean logic</td><td>1 hour 45 minutes, 75 marks</td></tr>
            </tbody>
          </table>
        </div>
        <p>Each paper is worth half of your grade, so don&rsquo;t spend all your time on the one you like. You can&rsquo;t use a calculator in either paper, so practise your binary and hexadecimal by hand.</p>
        <h2>Week 1: find your gaps</h2>
        <p>Take the <a href={`${CS}/quiz`}>quiz</a> for each topic before you read anything. Write down every topic where you got questions wrong. This list is your plan.</p>
        <h2>Week 2: fix the Paper 1 topics</h2>
        <p>Start with the weakest topic on your list. Read one section, close it, and explain it out loud in your own words. If you get stuck, that&rsquo;s the part to read again.</p>
        <p>Learn the <a href={`${CS}/key-terms`}>key terms</a> exactly. A question that asks you to define a word needs a clear, complete answer. &ldquo;It makes files smaller&rdquo; isn&rsquo;t a full definition of lossy compression.</p>
        <h2>Week 3: practise Paper 2 by hand</h2>
        <p>You write your answers on paper, so practise on paper. Every day, do one of these:</p>
        <ul>
          <li>Write a short algorithm in pseudocode.</li>
          <li>Complete a <a href="/blog/how-to-fill-in-a-trace-table">trace table</a>.</li>
          <li>Draw a <a href={`${CS}/boolean-logic`}>logic circuit</a> and its truth table.</li>
          <li>Write an SQL query for a <a href={`${CS}/databases`}>database</a> table.</li>
        </ul>
        <p>Paper 2 ends with a longer question about a scenario. Practise planning one before you write it: list the inputs, the outputs and the steps in between.</p>
        <h2>Week 4: past papers with a timer</h2>
        <p>Do a full paper in 1 hour 45 minutes. Mark it with the official mark scheme, and look closely at the words that earn the marks. Then go back to your list and cross off what you now know.</p>
        <h2>Three habits that help</h2>
        <ul>
          <li><b>Look at the marks.</b> A 3-mark question usually needs three separate points.</li>
          <li><b>Read the command word.</b> &ldquo;State&rdquo; needs a short answer. &ldquo;Explain&rdquo; needs a reason too.</li>
          <li><b>Come back to it.</b> Test yourself on a topic again after a day, then after a week.</li>
        </ul>
        <p>Starting late? Do week 1 today and fix your two weakest topics first. A short plan that you follow beats a perfect one that you don&rsquo;t.</p>
      </>
    ),
  },
  {
    slug: "how-to-fill-in-a-trace-table",
    title: "How to fill in a trace table without losing marks",
    summary: "Follow one algorithm line by line, then check your table against four common mistakes.",
    date: "2026-12-14",
    minutes: 4,
    tag: "Exam skills",
    key: "trace table",
    author: AAQUIB_ALI,
    body: (
      <>
        <p>A trace table shows the value of every variable as an algorithm runs. You pretend to be the computer, and you write down what changes.</p>
        <p>The skill isn&rsquo;t difficult, but it needs patience. Most lost marks come from guessing what the code is meant to do and not following what it says.</p>
        <h2>The algorithm</h2>
        <pre className="code-block" tabIndex={0} aria-label="Pseudocode">{`Total ← 0
Count ← 0
REPEAT
  INPUT Number
  IF Number > 10
    THEN
      Total ← Total + Number
  ENDIF
  Count ← Count + 1
UNTIL Count = 4
OUTPUT Total`}</pre>
        <p>The input data is 12, 5, 20, 10.</p>
        <h2>The trace table</h2>
        <p>Use one column for each variable and one for the output. Start with the values that are set before the loop, then use a new row each time round.</p>
        <div className="cms-table" tabIndex={0} role="region" aria-label="Completed trace table">
          <table>
            <thead><tr><th scope="col">Number</th><th scope="col">Total</th><th scope="col">Count</th><th scope="col">Output</th></tr></thead>
            <tbody>
              <tr><td></td><td>0</td><td>0</td><td></td></tr>
              <tr><td>12</td><td>12</td><td>1</td><td></td></tr>
              <tr><td>5</td><td></td><td>2</td><td></td></tr>
              <tr><td>20</td><td>32</td><td>3</td><td></td></tr>
              <tr><td>10</td><td></td><td>4</td><td>32</td></tr>
            </tbody>
          </table>
        </div>
        <p>Two cells in the Total column are empty. The numbers 5 and 10 aren&rsquo;t greater than 10, so Total doesn&rsquo;t change. Leave a cell empty when the value stays the same, unless the question tells you to do something else.</p>
        <h2>Four mistakes to check for</h2>
        <ul>
          <li><b>Adding 10 to the total.</b> The condition is &gt; 10, not &ge; 10. Always test the number that is exactly on the limit.</li>
          <li><b>Forgetting the first row.</b> Total and Count get the value 0 before the loop starts.</li>
          <li><b>Stopping too soon.</b> A REPEAT loop checks its condition at the end, so the fourth number is still processed.</li>
          <li><b>Writing the output on every row.</b> OUTPUT comes after the loop, so it happens once.</li>
        </ul>
        <h2>What does the algorithm do?</h2>
        <p>Questions often ask this next. Don&rsquo;t describe every line. Say what it&rsquo;s for: it adds up the numbers that are greater than 10, from four numbers entered by the user.</p>
        <h2>Try it yourself</h2>
        <p>Trace the same algorithm with the data 11, 11, 3, 40. You should get an output of 62.</p>
        <p>Then practise with the full lessons on <a href={`${CS}/algorithm-design-and-problem-solving`}>algorithm design and problem-solving</a> (IGCSE) or <a href={`${LS}/software-development-and-testing-stage-9`}>software development and testing</a> (Stage 9).</p>
      </>
    ),
  },
  {
    slug: "what-is-lower-secondary-computing",
    title: "What do students learn in Lower Secondary Computing?",
    summary: "A guide for parents and students to Cambridge Lower Secondary Computing (0860), from Stage 7 to Stage 9.",
    date: "2026-12-14",
    minutes: 3,
    tag: "For parents",
    key: "Lower Secondary Computing",
    author: AAQUIB_ALI,
    body: (
      <>
        <p>Cambridge Lower Secondary Computing (0860) is for students aged about 11 to 14. It takes three years, called Stage 7, Stage 8 and Stage 9.</p>
        <p>Parents sometimes expect lessons on typing or making slides. Computing is different. Students learn how computers work, and how to solve problems with them.</p>
        <h2>The four units</h2>
        <p>On Thread Academy, each stage has the same four units:</p>
        <ul>
          <li><b>Computational thinking and programming:</b> breaking a problem into steps, then writing the steps as a program.</li>
          <li><b>Managing data:</b> using spreadsheets and databases to store data and answer questions.</li>
          <li><b>Networks and digital communication:</b> how devices connect, and how data stays safe on the way.</li>
          <li><b>Computer systems:</b> what is inside a computer, and how it stores everything as 1s and 0s.</li>
        </ul>
        <h2>How it grows each year</h2>
        <div className="cms-table" tabIndex={0} role="region" aria-label="Examples from each stage">
          <table>
            <thead><tr><th scope="col">Stage</th><th scope="col">For example, students learn to</th></tr></thead>
            <tbody>
              <tr><th scope="row">Stage 7</th><td>Read flowcharts and write simple Python programs</td></tr>
              <tr><th scope="row">Stage 8</th><td>Write pseudocode, test programs and use logic gates</td></tr>
              <tr><th scope="row">Stage 9</th><td>Use loops and arrays, link database tables and follow how a processor runs a program</td></tr>
            </tbody>
          </table>
        </div>
        <h2>Is there an exam?</h2>
        <p>There is no Cambridge Checkpoint test for Computing. Teachers check progress through class work, projects and their own tests.</p>
        <p>It still matters. Flowcharts, pseudocode, binary, logic gates and databases all come back in IGCSE Computer Science, where they are tested. Students who have met them before have a much easier start.</p>
        <h2>How parents can help</h2>
        <p>You don&rsquo;t need to know how to code. Try one of these:</p>
        <ul>
          <li>Ask your child to explain one idea from the week in simple words.</li>
          <li>When a program doesn&rsquo;t work, ask &ldquo;What did you expect to happen?&rdquo; before you look for the answer together.</li>
          <li>Praise them for finding a mistake. Finding and fixing mistakes is a big part of programming.</li>
        </ul>
        <p>You can see every lesson, free, on the <a href={LS}>Lower Secondary Computing course page</a>.</p>
      </>
    ),
  },
];

export const postHref = (p: Post) => `/blog/${p.slug}`;
export const postDate = (p: Post) => new Date(`${p.date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
