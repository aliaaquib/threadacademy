// Answers only state what the site already does; update them when features change.
const QUESTIONS = [
  ["Is Thread Academy free?", "Yes. Every lesson is free to read, with no trial and no hidden fees."],
  ["Do I need an account?", "No. You can open any lesson and start reading straight away, without signing up."],
  ["Which subjects can I study?", "Computer Science, Mathematics, Physics, Chemistry, Biology, Economics and more. You can see every subject in the Subjects menu at the top of the page."],
  ["What is in each lesson?", "A clear explanation of the topic, worked examples that show every step, practice questions to try yourself, and short revision notes to look back on."],
  ["Can I check my answers?", "Yes. After you try a practice question you can see the answer, so you know straight away which topics you have got and which to go back to."],
  ["Can teachers use Thread Academy?", "Yes. You can go through a lesson with your class, set it as homework, or use the free tools in the Teacher Tool menu."],
]

export default function Faq() {
  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div className="faq-head">
        <h2 id="faq-title">Got questions?</h2>
        <p>Everything you need to know about Thread Academy, from getting started to making the most of your revision.</p>
      </div>
      <div className="faq-list">
        {QUESTIONS.map(([q, a], i) => (
          // name groups the items so opening one closes the others
          <details name="faq" open={i === 0} key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
