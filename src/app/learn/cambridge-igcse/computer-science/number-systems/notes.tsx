import { Callout, WorkedExample } from "@/components/lesson/Blocks";
import { BinaryExplorer, Check, Note, NumberCheck } from "@/components/lesson/Interactive";

// The notes for 1.1 Number systems, shared by the notes page and the notes pop-up on the quiz.
export const NOTES = [
  { id: "why-binary", title: "Why computers use binary", summary: "Why everything a computer stores is held as 1s and 0s." },
  { id: "denary", title: "Denary: the system you already know", summary: "The base 10 numbers you use every day, and what each column is worth." },
  { id: "binary", title: "Binary: base 2", summary: "Two digits, and each column is worth double the one to its right." },
  { id: "bin-to-den", title: "Binary to denary", summary: "Add up the place values that have a 1 under them." },
  { id: "den-to-bin", title: "Denary to binary", summary: "Work left to right, writing 1 when a place value fits and taking it away." },
  { id: "hex", title: "Hexadecimal: base 16", summary: "Sixteen digits, 0 to 9 then A to F, and one hex digit for every four bits." },
  { id: "hex-conversions", title: "Hexadecimal conversions", summary: "Binary to hex in groups of four, and denary to hex by dividing by 16." },
  { id: "hex-uses", title: "Why hexadecimal is used", summary: "It is a shorter way for people to read and write binary." },
  { id: "binary-addition", title: "Binary addition and overflow", summary: "Add in columns and carry; more than 255 won't fit in 8 bits." },
  { id: "logical-shifts", title: "Logical binary shifts", summary: "Moving bits left multiplies by 2; moving them right divides by 2." },
  { id: "twos-complement", title: "Two's complement", summary: "Storing negative numbers by making the left-most bit worth -128." },
];

const HEX = "0123456789ABCDEF";

// Rows of bits lined up in columns, for addition and shifts.
function Working({ label, lines }: { label: string; lines: string[] }) {
  return (
    <pre className="code-block" tabIndex={0} aria-label={label}>
      <code>{lines.join("\n")}</code>
    </pre>
  );
}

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

      <Note id="hex" n={6} of={NOTES.length} title="Hexadecimal: base 16">
        <p>
          <b>Hexadecimal</b> (hex) is <b>base 16</b>. It needs sixteen digits, so after 9 it carries on with letters: <code>A</code> = 10 up to{" "}
          <code>F</code> = 15. Each column is worth <b>16 times</b> the column to its right: 1, 16, 256, 4096.
        </p>
        <p>
          The biggest hex digit, F, is 15, which is <code>1111</code> in binary. So <b>one hex digit always stands for exactly 4 bits</b> (a nibble).
        </p>
        <div className="cms-table">
          <table>
            <caption>The sixteen hexadecimal digits</caption>
            <thead><tr><th scope="col">Hex</th><th scope="col">Denary</th><th scope="col">Binary</th></tr></thead>
            <tbody>
              {[...HEX].map((h, i) => (
                <tr key={h}><th scope="row"><code>{h}</code></th><td>{i}</td><td><code>{i.toString(2).padStart(4, "0")}</code></td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <Check
          id="c-hex"
          question="What is the hexadecimal digit D worth in denary?"
          options={["4", "12", "13", "14"]}
          answer={2}
          explain="A = 10, B = 11, C = 12, D = 13."
        />
      </Note>

      <Note id="hex-conversions" n={7} of={NOTES.length} title="Hexadecimal conversions">
        <p>
          <b>Binary and hexadecimal.</b> Split the binary number into groups of 4 bits, <b>starting from the right</b>, and swap each group for its hex
          digit. To go back, write each hex digit as 4 bits.
        </p>
        <WorkedExample
          title="Convert 11010110 to hexadecimal"
          steps={[
            <>Split it into nibbles: <code>1101</code> and <code>0110</code></>,
            <><code>1101</code> = 8 + 4 + 1 = 13, which is <code>D</code></>,
            <><code>0110</code> = 4 + 2 = 6, which is <code>6</code></>,
          ]}
          result={<>11010110 in hexadecimal is <b><code>D6</code></b>.</>}
        />
        <Callout kind="tip">
          <p>
            If the left-hand group has fewer than 4 bits, add zeros in front. <code>101101</code> becomes <code>0010 1101</code>, which is <code>2D</code>.
          </p>
        </Callout>
        <p>
          <b>Denary to hexadecimal.</b> Keep dividing by 16 and write down each remainder. Read the remainders from the <b>last to the first</b>.
        </p>
        <WorkedExample
          title="Convert 420 to hexadecimal"
          steps={[
            <>420 ÷ 16 = 26 remainder <b>4</b></>,
            <>26 ÷ 16 = 1 remainder 10, which is <b>A</b></>,
            <>1 ÷ 16 = 0 remainder <b>1</b></>,
            <>Read the remainders from last to first: 1, A, 4</>,
          ]}
          result={<>420 in hexadecimal is <b><code>1A4</code></b>.</>}
        />
        <p>
          <b>Hexadecimal to denary.</b> Multiply each digit by its place value and add.
        </p>
        <WorkedExample
          title="Convert 1A4 to denary"
          steps={[
            <>Place values: 256, 16, 1</>,
            <>1 × 256 = 256</>,
            <>A is 10, so 10 × 16 = 160</>,
            <>4 × 1 = 4</>,
          ]}
          result={<>256 + 160 + 4 = <b>420</b>, which checks the last example.</>}
        />
        <NumberCheck id="c-b2h" kind="hex" question={<>Convert <code>10111001</code> to hexadecimal.</>} answer="B9" explain="1011 = 11 = B and 1001 = 9, so the answer is B9." />
        <NumberCheck id="c-d2h" kind="hex" question="Convert 199 to hexadecimal." answer="C7" explain="199 ÷ 16 = 12 remainder 7. 12 is C, so the answer is C7." />
        <NumberCheck id="c-h2d" kind="denary" question={<>Convert <code>3E</code> to denary.</>} answer="62" explain="3 × 16 = 48 and E = 14, so 48 + 14 = 62." />
      </Note>

      <Note id="hex-uses" n={8} of={NOTES.length} title="Why hexadecimal is used">
        <p>
          Computers still work in binary. Hexadecimal is for the <b>people</b> who have to read, write and check it. The same value takes a quarter of the
          digits: <code>1111000010100101</code> is just <code>F0A5</code>. That makes it easier to understand, quicker to type, and easier to get right.
        </p>
        <div className="cms-table">
          <table>
            <caption>Where hexadecimal is used</caption>
            <thead><tr><th scope="col">Use</th><th scope="col">Example</th></tr></thead>
            <tbody>
              <tr><th scope="row">Colour codes in HTML and CSS</th><td><code>#FF8800</code>: two digits each for red, green and blue</td></tr>
              <tr><th scope="row">MAC addresses</th><td><code>3C:52:82:1F:A0:7B</code></td></tr>
              <tr><th scope="row">IPv6 addresses</th><td><code>2001:0DB8:0000:0000:0000:8A2E:0370:7334</code></td></tr>
              <tr><th scope="row">Error codes</th><td><code>0x80070005</code>, often showing where in memory the problem is</td></tr>
              <tr><th scope="row">Memory dumps and assembly language</th><td>Programmers read the contents of memory in hex when they debug</td></tr>
            </tbody>
          </table>
        </div>
        <Callout kind="mistake">
          <p>
            Saying hexadecimal &ldquo;uses less memory&rdquo;. It doesn&rsquo;t: the computer stores the same bits either way. It is only shorter for people to read.
          </p>
        </Callout>
        <Check
          id="c-hex-why"
          question="Why do programmers often use hexadecimal instead of binary?"
          options={["The computer processes it faster", "It takes up less storage", "It is shorter and easier for people to read", "Computers can't store long binary numbers"]}
          answer={2}
          explain="One hex digit replaces four bits, so it is shorter and easier to read without mistakes. The computer still stores binary."
        />
      </Note>

      <Note id="binary-addition" n={9} of={NOTES.length} title="Binary addition and overflow">
        <p>
          Add binary numbers in columns from the <b>right</b>, just like denary. There are only four results to know:
        </p>
        <div className="cms-table">
          <table>
            <thead><tr><th scope="col">Add</th><th scope="col">Write</th><th scope="col">Carry</th></tr></thead>
            <tbody>
              <tr><th scope="row">0 + 0</th><td>0</td><td>0</td></tr>
              <tr><th scope="row">0 + 1</th><td>1</td><td>0</td></tr>
              <tr><th scope="row">1 + 1</th><td>0</td><td>1</td></tr>
              <tr><th scope="row">1 + 1 + 1</th><td>1</td><td>1</td></tr>
            </tbody>
          </table>
        </div>
        <p>Here is 45 + 30, with the carries shown on the top row:</p>
        <Working label="00101101 plus 00011110 equals 01001011" lines={["carry    1 1 1 1", "       0 0 1 0 1 1 0 1    (45)", "     + 0 0 0 1 1 1 1 0    (30)", "       ---------------", "       0 1 0 0 1 0 1 1    (75)"]} />
        <p>
          An 8-bit register can only hold 0 to 255. If the answer is <b>greater than 255</b>, it needs a ninth bit that has nowhere to go. This is an{" "}
          <b>overflow error</b>: the value is outside the limit the register can store.
        </p>
        <WorkedExample
          title="Add 11001000 and 01100100 in an 8-bit register"
          steps={[
            <>In denary this is 200 + 100 = 300</>,
            <>In binary the answer is <code>1 00101100</code>, which is 9 bits</>,
            <>The register keeps only 8 bits: <code>00101100</code>, which is 44</>,
          ]}
          result={<>300 is greater than 255, so there is an <b>overflow error</b> and the stored answer is wrong.</>}
        />
        <Callout kind="tip">
          <p>Show your carries. Exam questions often give a mark for them, and you can check your answer by adding in denary.</p>
        </Callout>
        <NumberCheck id="c-add" kind="binary" question={<>Add <code>00110101</code> and <code>00010111</code>. Give your answer in 8 bits.</>} answer="01001100" explain="53 + 23 = 76, which is 64 + 8 + 4." />
      </Note>

      <Note id="logical-shifts" n={10} of={NOTES.length} title="Logical binary shifts">
        <p>
          A <b>logical shift</b> moves every bit left or right. Bits pushed off the end are <b>lost</b>, and <b>zeros</b> fill the empty places at the other end.
        </p>
        <div className="cms-table">
          <table>
            <thead><tr><th scope="col">Shift</th><th scope="col">Effect on the number</th><th scope="col">Bits that can be lost</th></tr></thead>
            <tbody>
              <tr><th scope="row">Left</th><td>× 2 for each place (× 2, × 4, × 8…)</td><td>Most significant bits (left end)</td></tr>
              <tr><th scope="row">Right</th><td>÷ 2 for each place (÷ 2, ÷ 4, ÷ 8…)</td><td>Least significant bits (right end)</td></tr>
            </tbody>
          </table>
        </div>
        <Working label="00010110 shifted left two places is 01011000" lines={["start          0 0 0 1 0 1 1 0    (22)", "left shift 2   0 1 0 1 1 0 0 0    (88 = 22 × 4)"]} />
        <p>
          When a <code>1</code> is lost, the answer is no longer exact. Shift <code>00110101</code> (53) right 3 places and you get <code>00000110</code> (6).
          53 ÷ 8 is 6.625, so the part after the decimal point has gone. Shift <code>01100100</code> (100) left 2 places and you get <code>10010000</code> (144),
          not 400, because a 1 fell off the left end.
        </p>
        <Callout kind="mistake">
          <p>Multiplying by the number of places. A left shift of 3 multiplies by 2 × 2 × 2 = <b>8</b>, not by 3 or 6.</p>
        </Callout>
        <NumberCheck id="c-shift" kind="binary" question={<>Perform a logical left shift of 3 places on <code>00001101</code>.</>} answer="01101000" explain="13 × 8 = 104, which is 64 + 32 + 8. Three zeros come in on the right." />
      </Note>

      <Note id="twos-complement" n={11} of={NOTES.length} title="Two's complement">
        <p>
          Ordinary binary has no minus sign. <b>Two&rsquo;s complement</b> stores positive <i>and</i> negative numbers by making the left-most bit worth{" "}
          <b>−128</b> instead of 128:
        </p>
        <p className="place-row" aria-label="8-bit two's complement place values">
          <code>−128</code> <code>64</code> <code>32</code> <code>16</code> <code>8</code> <code>4</code> <code>2</code> <code>1</code>
        </p>
        <p>
          If the left-most bit is <code>1</code> the number is negative; if it is <code>0</code> the number is positive. Eight bits can now hold{" "}
          <b>−128 to 127</b>. Positive numbers up to 127 look exactly the same as before.
        </p>
        <WorkedExample
          title="Write −52 in 8-bit two's complement"
          steps={[
            <>Write +52 in 8 bits: <code>00110100</code></>,
            <>Flip every bit: <code>11001011</code></>,
            <>Add 1: <code>11001100</code></>,
            <>Check: −128 + 64 + 8 + 4 = −52</>,
          ]}
          result={<>−52 is <b><code>11001100</code></b>.</>}
        />
        <WorkedExample
          title="Convert the two's complement number 10110100 to denary"
          steps={[
            <>The left-most bit is 1, so start with −128</>,
            <>The other 1s are under 32, 16 and 4</>,
            <>−128 + 32 + 16 + 4 = −76</>,
          ]}
          result={<>10110100 is <b>−76</b>.</>}
        />
        <Callout kind="mistake">
          <p>Forgetting to write 8 bits before flipping. Flipping <code>110100</code> instead of <code>00110100</code> loses the two bits at the front, including the sign.</p>
        </Callout>
        <NumberCheck id="c-twos" kind="binary" question="Write −20 in 8-bit two's complement." answer="11101100" explain="20 is 00010100. Flip it to 11101011, then add 1. Check: −128 + 64 + 32 + 8 + 4 = −20." />
        <Check
          id="c-twos-range"
          question="What is the largest number 8-bit two's complement can store?"
          options={["127", "128", "255", "256"]}
          answer={0}
          explain="The left-most bit must be 0 for a positive number, so the largest is 01111111 = 127."
        />
      </Note>
    </>
  );
}
