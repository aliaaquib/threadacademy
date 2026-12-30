import { Chevron, FeatureIcon, Sparkle } from "./icons";
import { groupId } from "@/lib/teacherTools";

type Item = { name: string; icon: string; tint: string; href?: string; ai?: boolean; unit?: string };

// Titled groups of cards for /features and /teacher-tools; items without an href aren't built yet.
export default function FeatureList({ groups }: { groups: { title: string; items: Item[] }[] }) {
  return groups.map((g) => (
    <section className="feature-group" id={groupId(g.title)} aria-labelledby={`${groupId(g.title)}-title`} key={g.title}>
      <h2 id={`${groupId(g.title)}-title`}>{g.title}</h2>
      <ul className="subject-cards">
        {g.items.map((f) => {
          const style = { "--tint": f.tint } as React.CSSProperties;
          const label = (
            <>
              <i aria-hidden="true"><FeatureIcon name={f.icon} /></i>
              {f.unit ? <span><b>{f.name}</b><small>{f.unit}</small></span> : <b>{f.name}{f.ai && <Sparkle />}</b>}
            </>
          );
          return (
            <li key={f.name}>
              {f.href ? (
                <a href={f.href} className="subject-card" style={style}>{label}<Chevron /></a>
              ) : (
                <div className="subject-card is-soon" style={style}>{label}<span className="soon">Soon</span></div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  ));
}
