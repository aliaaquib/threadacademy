import type { BrowseNode } from "@/lib/browse";

const VIEWS = [
  ["By curriculum", "/browse"],
  ["By subject", "/browse/subjects"],
] as const;

function Node({ n }: { n: BrowseNode }) {
  const label = (
    <>
      {n.name}
      {n.note && <small>{n.note}</small>}
      {n.soon && <span className="soon">Soon</span>}
    </>
  );
  if (!n.children) return <li>{n.href ? <a href={n.href}>{label}</a> : <span>{label}</span>}</li>;
  return (
    <li>
      <details>
        <summary>{label}</summary>
        {n.href && <a className="browse-open" href={n.href}>Open the course page</a>}
        <ul>
          {n.children.map((c) => <Node n={c} key={c.name} />)}
        </ul>
      </details>
    </li>
  );
}

// Every curriculum's contents as folding lists, in one of two orders; the switch links the two pages.
export default function BrowseTree({ view, title, path, tree }: { view: string; title: string; path: string; tree: BrowseNode[] }) {
  return (
    <section className="browse" aria-labelledby="browse-title">
      <h1 id="browse-title">{title}</h1>
      <p className="browse-path">{path}</p>
      <nav className="browse-switch" aria-label="Browse order">
        {VIEWS.map(([name, href]) => (
          <a href={href} key={href} aria-current={name === view ? "page" : undefined}>{name}</a>
        ))}
      </nav>
      <ul className="browse-tree">
        {tree.map((n) => <Node n={n} key={n.name} />)}
      </ul>
    </section>
  );
}
