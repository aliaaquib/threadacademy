import { Callout, WorkedExample } from "@/components/lesson/Blocks";
import { BinaryExplorer, Check, Note, NumberCheck } from "@/components/lesson/Interactive";

// The five notes for 1.1 Number systems, shared by the notes page and the notes pop-up on the quiz.
export const NOTES = [
  { id: "why-binary", title: "Why computers use binary", summary: "Why everything a computer stores is held as 1s and 0s." },
  { id: "denary", title: "Denary: the system you already know", summary: "The base 10 numbers you use every day, and what each column is worth." },
  { id: "binary", title: "Binary: base 2", summary: "Two digits, and each column is worth double the one to its right." },
  { id: "bin-to-den", title: "Binary to denary", summary: "Add up the place values that have a 1 under them." },
  { id: "den-to-bin", title: "Denary to binary", summary: "Work left to right, writing 1 when a place value fits and taking it away." },
];

// Eight switches: lit ones are 1, dark ones are 0 (shows 01001010).
function Switches() {
  const bits = [0, 1, 0, 0, 1, 0, 1, 0];
  return (
    <figure className="lesson-figure">
      <svg viewBox="0 0 400 130" role="img" aria-label="Eight switches. Switches that are on stand for 1, switches that are off stand for 0, giving 01001010.">
        {bits.map((b, i) => {
          const x = 30 + i * 48;
          return (
            <g key={i}>
              {b ? <circle cx={x} cy={42} r={22} fill="#d8ff3e" opacity=".45" /> : null}
              <circle cx={x} cy={42} r={14} fill={b ? "#d8ff3e" : "#e6dfcf"} stroke="#273300" strokeWidth="2.5" />
              <rect x={x - 6} y={56} width={12} height={10} rx={2} fill="#cfc6b1" stroke="#273300" strokeWidth="2" />
              <text x={x} y={100} textAnchor="middle" fontSize="22" fontWeight="800" fontFamily="ui-monospace, Menlo, monospace" fill="#1b1a16">{b}</text>
            </g>
          );
        })}
        <text x="200" y="125" textAnchor="middle" fontSize="12" fontWeight="700" fill="#6b685e">on = 1 · off = 0</text>
      </svg>
    </figure>
  );
}

export function NumberSystemsNotes() {
  return (
    <>
      <Note id="why-binary" n={1} of={NOTES.length} title="Why computers use binary">
        <p>
          A computer is built from billions of tiny electronic switches called <b>transistors</b>. Each switch can only be in one of two states:{" "}
          <b>on</b> or <b>off</b>. We write on as <code>1</code> and off as <code>0</code>.
        </p>
        <Switches />
        <p>
          A number system that only uses 1 and 0 is called <b>binary</b>. Because the hardware only has two states, <b>any form of data</b> (numbers,
          text, images and sound) has to be converted to binary before a computer can process it. The data is processed by <b>logic gates</b> and
          stored in <b>registers</b>, which both work with 1s and 0s.
        </p>
        <Check
          id="c-why"
          question="Why do computers use binary?"
          options={[
            "Binary numbers are shorter than denary numbers",
            "Their circuits are made of switches that have two states",
            "Only numbers are stored in binary; text is not",
            "Binary is easier for people to read",
          ]}
          answer={1}
          explain="Transistors, logic gates and registers each have two states, on (1) and off (0). Binary numbers are actually longer than denary, and all data, not just numbers, is stored in binary."
        />
      </Note>

      <Note id="denary" n={2} of={NOTES.length} title="Denary: the system you already know">
        <p>
          The numbers you use every day are <b>denary</b>, also called <b>base 10</b>. There are ten digits (0 to 9), and each column is worth{" "}
          <b>10 times</b> the column to its right.
        </p>
        <div className="place-table" role="table" aria-label="Denary place values for 352">
          <div role="row"><span role="columnheader">100</span><span role="columnheader">10</span><span role="columnheader">1</span></div>
          <div role="row"><span role="cell">3</span><span role="cell">5</span><span role="cell">2</span></div>
        </div>
        <p>
          So 352 means 3 × 100 + 5 × 10 + 2 × 1. Binary works in exactly the same way. Only the column values change.
        </p>
        <Check
          id="c-denary"
          question="Denary is also called…"
          options={["Base 2", "Base 8", "Base 10", "Base 16"]}
          answer={2}
          explain="Denary has ten digits, 0 to 9, so it is base 10."
        />
      </Note>

      <Note id="binary" n={3} of={NOTES.length} title="Binary: base 2">
        <p>
          <b>Binary</b> is <b>base 2</b>. It has two digits, 0 and 1, and each column is worth <b>double</b> the column to its right. One binary
          digit is called a <b>bit</b>. With 8 bits the column values are:
        </p>
        <p className="place-row" aria-label="8-bit place values">
          <code>128</code> <code>64</code> <code>32</code> <code>16</code> <code>8</code> <code>4</code> <code>2</code> <code>1</code>
        </p>
        <p>Tap the bits below to switch them on and off, and watch the denary value add up.</p>
        <BinaryExplorer start={74} />
        <Callout kind="tip">
          <p>
            The right-most column is always worth 1. Write the place values out first, starting from 1 on the right and doubling as you go left.
          </p>
        </Callout>
        <Check
          id="c-place"
          question="In an 8-bit binary number, what is the left-most bit worth?"
          options={["8", "64", "128", "256"]}
          answer={2}
          explain="1, 2, 4, 8, 16, 32, 64, 128: the eighth column from the right is worth 128."
        />
      </Note>

      <Note id="bin-to-den" n={4} of={NOTES.length} title="Binary to denary">
        <p>To turn binary into denary, write the place values above the bits, then <b>add up the place values that have a 1</b> under them.</p>
        <WorkedExample
          title="Convert 01001010 to denary"
          steps={[
            <>Write the place values: <code>128 64 32 16 8 4 2 1</code></>,
            <>Line up the bits: <code>0 1 0 0 1 0 1 0</code></>,
            <>The 1s sit under 64, 8 and 2.</>,
            <>Add them: 64 + 8 + 2 = 74</>,
          ]}
          result={<>01001010 in denary is <b>74</b>.</>}
        />
        <NumberCheck
          id="c-b2d"
          kind="denary"
          question={<>Convert <code>00010110</code> to denary.</>}
          answer="22"
          explain="The 1s are under 16, 4 and 2: 16 + 4 + 2 = 22."
        />
      </Note>

      <Note id="den-to-bin" n={5} of={NOTES.length} title="Denary to binary">
        <p>
          To turn denary into binary, work from the left. At each place value ask: <b>does it fit</b> into what is left? If yes, write 1 and
          subtract it. If no, write 0. Keep going until you reach the 1s column.
        </p>
        <WorkedExample
          title="Convert 157 to 8-bit binary"
          steps={[
            <>128 fits into 157: write <b>1</b>, 157 − 128 = 29 left</>,
            <>64 and 32 don&rsquo;t fit into 29: write <b>0</b>, <b>0</b></>,
            <>16 fits: write <b>1</b>, 29 − 16 = 13 left</>,
            <>8 fits: write <b>1</b>, 13 − 8 = 5 left</>,
            <>4 fits: write <b>1</b>, 5 − 4 = 1 left</>,
            <>2 doesn&rsquo;t fit: write <b>0</b>. 1 fits: write <b>1</b>, nothing left</>,
          ]}
          result={<>157 in 8-bit binary is <b><code>10011101</code></b>. Check it: 128 + 16 + 8 + 4 + 1 = 157.</>}
        />
        <p>
          8 bits can hold 0 to <b>255</b> (all eight bits on). Bigger numbers need more bits. With <b>16 bits</b> the columns keep doubling, up to
          32 768, so the largest 16-bit number is 65 535.
        </p>
        <Callout kind="mistake">
          <p>
            Leaving out the leading zeros. If a question asks for an <b>8-bit</b> answer, 45 is <code>00101101</code>, not <code>101101</code>.
          </p>
        </Callout>
        <NumberCheck
          id="c-d2b"
          kind="binary"
          question="Convert 45 to 8-bit binary."
          answer="00101101"
          explain="32 + 8 + 4 + 1 = 45."
        />
      </Note>
    </>
  );
}
