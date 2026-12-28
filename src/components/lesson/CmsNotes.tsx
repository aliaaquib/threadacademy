import { Fragment } from "react";
import type { CmsBlock, CmsNote } from "@/lib/cms";
import { Simulator } from "../sims";
import { Callout, WorkedExample } from "./Blocks";
import { Check, Note, StepByStep } from "./Interactive";

// Teachers write **bold**, *italic* and `code`; everything else is plain text (never HTML).
export function rich(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g).filter(Boolean);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**") && p.length > 4 ? (
      <b key={i}>{p.slice(2, -2)}</b>
    ) : p.startsWith("`") && p.endsWith("`") && p.length > 2 ? (
      <code key={i}>{p.slice(1, -1)}</code>
    ) : p.startsWith("*") && p.endsWith("*") && p.length > 2 ? (
      <i key={i}>{p.slice(1, -1)}</i>
    ) : (
      <Fragment key={i}>{p}</Fragment>
    ),
  );
}

function Block({ block, id }: { block: CmsBlock; id: string }) {
  switch (block.type) {
    case "text":
      return <p>{rich(block.text)}</p>;
    case "list":
      // The CMS has no code block: a list where every line is `code` is a program, so keep its indentation and drop the bullets.
      if (block.items.length > 0 && block.items.every((t) => /^`[^`]+`$/.test(t)))
        return (
          <pre className="code-block" tabIndex={0} aria-label="Code">
            <code>{block.items.map((t) => t.slice(1, -1)).join("\n")}</code>
          </pre>
        );
      return (
        <ul>
          {block.items.map((t, i) => (
            <li key={i}>{rich(t)}</li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="cms-table">
          <table>
            {block.caption && <caption>{block.caption}</caption>}
            <thead>
              <tr>
                {block.head.map((h, i) => (
                  <th key={i} scope="col">{rich(h)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (j === 0 ? <th key={j} scope="row">{rich(c)}</th> : <td key={j}>{rich(c)}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "callout":
      return (
        <Callout kind={block.kind}>
          <p>{rich(block.text)}</p>
        </Callout>
      );
    case "worked":
      if (block.reveal || block.kind === "chain") return <StepByStep chain={block.kind === "chain"} title={block.title} steps={block.steps.map(rich)} result={rich(block.result)} />;
      return <WorkedExample title={block.title} steps={block.steps.map(rich)} result={rich(block.result)} />;
    case "image":
      return (
        <figure className="lesson-figure">
          <img src={block.src} alt={block.alt} loading="lazy" />
          {block.caption && <figcaption>{rich(block.caption)}</figcaption>}
        </figure>
      );
    case "audio":
      return (
        <figure className="lesson-audio">
          <figcaption>{block.title}</figcaption>
          <audio controls preload="metadata" src={block.src} aria-label={block.title} />
          <details>
            <summary>Show transcript</summary>
            {block.transcript.map((t, i) => (
              <p key={i}>{rich(t)}</p>
            ))}
          </details>
        </figure>
      );
    case "simulator":
      return <Simulator name={block.sim}>{rich(block.task)}</Simulator>;
    case "question":
      return (
        <div className="short-q">
          <p>{rich(block.question)}</p>
          <details>
            <summary>Show answer</summary>
            <p>{rich(block.answer)}</p>
          </details>
        </div>
      );
    case "check":
      return <Check id={id} question={block.question} options={block.options} answer={block.answer} explain={rich(block.explain)} />;
  }
}

// The notes of a CMS sub-topic, in the same cards as the notes written in code.
export function CmsNotesBody({ notes }: { notes: CmsNote[] }) {
  return notes.map((n, i) => (
    <Note key={n.id} id={n.id} n={i + 1} of={notes.length} title={n.title}>
      {n.blocks.map((b, j) => (
        <Block key={j} block={b} id={`${n.id}-${j}`} />
      ))}
    </Note>
  ));
}
