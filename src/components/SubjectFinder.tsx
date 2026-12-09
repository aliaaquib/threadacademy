"use client";

import { useMemo, useRef, useState } from "react";
import { BOARDS, type BoardSubject } from "@/lib/examBoards";
import { LIVE_SUBJECTS, POPULAR, SUBJECTS } from "@/lib/subjects";
import CMS_SUBJECTS from "@/content/cms-subjects.json";
import { ArrowDown, Chevron, Lucide, SearchIcon } from "./icons";
import AccountPrompt, { type AccountAsk } from "./AccountPrompt";
import ContributeDialog from "./ContributeDialog";

// shortcut: only Cambridge IGCSE is live; add other board/level ids here as their lessons are ready.
const LIVE: Record<string, string[]> = { caie: ["igcse"] };
const isLive = (b: string, l?: string) => (l ? LIVE[b]?.includes(l) : b in LIVE) ?? false;

// Highlight colour for the chosen grade in the heading, one per grade (cycles if there are more grades).
const GRADE_TINTS = ["#e4f59c", "#d7e6fa", "#fbdcc4", "#e6dcfb", "#c9efd9", "#fbd3dc"];

const STYLE = new Map(SUBJECTS.map((x) => [x.name, x]));

// CMS subject ids start with the board folder; this is which board and level of this site each one belongs to.
const CMS_LEVEL: Record<string, string> = { "cambridge-igcse": "caie/igcse" };
const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Subjects of one level whose teachers have started writing them in the CMS: matched by syllabus code or name, else shown under the CMS's own name. */
function beingWritten(boardId: string, levelId: string, listed: BoardSubject[]): BoardSubject[] {
  return CMS_SUBJECTS.filter((c) => CMS_LEVEL[c.id.split("/")[0]] === `${boardId}/${levelId}`).map(
    (c) =>
      listed.find((x) => (x.code && c.codes.includes(x.code)) || slug(x.name) === c.id.split("/")[1]) ?? {
        name: c.name.replace(/^cambridge igcse\s*/i, "").replace(/\s*\(.*\)\s*$/, ""),
        code: c.codes.join("/") || undefined,
        base: "",
      },
  );
}

const STATUS = {
  writing: { title: "Subjects being written", note: "Teachers are writing these now. Tap one to find out more.", icon: "pen-line" },
  wanted: { title: "Subjects that need contributors", note: "Not started yet. Tap one to help write it.", icon: "megaphone" },
} as const;

// The whole card is a button (its ::after covers the card) that opens that section's pop-up.
function StatusSection({ kind, items, onOpen }: { kind: keyof typeof STATUS; items: BoardSubject[]; onOpen: (name: string) => void }) {
  const st = STATUS[kind];
  return (
    <section className={`status-section status-${kind}`} aria-labelledby={`status-${kind}`}>
      <p className="finder-label" id={`status-${kind}`}>{st.title}</p>
      <p className="status-note">{st.note}</p>
      <ul className="subject-cards">
        {items.map((x) => (
          <li key={`${kind}:${x.code ?? x.name}`}>
            <div className="status-card">
              <i aria-hidden="true">
                <Lucide name={st.icon} size={20} />
              </i>
              <button type="button" className="status-open" aria-haspopup="dialog" onClick={() => onOpen(x.name)}>
                <b>{x.name}</b>
                {x.code && <small>{x.code}</small>}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function SubjectFinder() {
  const [boardId, setBoardId] = useState(BOARDS[0].id);
  const [openId, setOpenId] = useState<string | null>(BOARDS[0].id);
  const [levelId, setLevelId] = useState(BOARDS[0].levels[0].id);
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [ask, setAsk] = useState<AccountAsk>(null);
  const [contribute, setContribute] = useState<string | null>(null);
  // Order: curriculum (board + level), then grade, then subject. Subjects stay locked until a grade is chosen.
  const [chosen, setChosen] = useState(false);
  const [grade, setGrade] = useState<string | null>(null);
  const sideRef = useRef<HTMLDivElement>(null);
  const ready = chosen && grade !== null;

  const board = BOARDS.find((b) => b.id === boardId)!;
  const lvl = board.levels.find((l) => l.id === levelId)!;
  // Open subjects are listed first; those a teacher has started in the CMS are "being written"; the rest "need contributors".
  const level = useMemo(() => {
    const rest = [...lvl.subjects.filter((x) => !LIVE_SUBJECTS.includes(x.name)), ...(lvl.upcoming ?? []), ...(lvl.wanted ?? [])];
    const writing = beingWritten(boardId, levelId, rest).filter((x) => !LIVE_SUBJECTS.includes(x.name));
    return {
      ...lvl,
      subjects: lvl.subjects.filter((x) => LIVE_SUBJECTS.includes(x.name)),
      writing,
      wanted: rest.filter((x) => !writing.includes(x)),
    };
  }, [lvl, boardId, levelId]);
  const [note, setNote] = useState<AccountAsk>(null);

  const q = query.trim().toLowerCase();
  // Popular = the first subject of this level for each site-wide POPULAR subject (falls back to the first 6).
  const popular = useMemo(() => {
    const p = POPULAR.map((name) => level.subjects.find((x) => x.base === name)).filter((x) => x !== undefined);
    return p.length ? p : level.subjects.slice(0, 6);
  }, [level]);
  const hasMore = popular.length < level.subjects.length;
  const expanded = showAll || !hasMore;
  const subjects = q
    ? level.subjects.filter((x) => x.name.toLowerCase().includes(q) || x.code?.toLowerCase().includes(q))
    : expanded
      ? level.subjects
      : popular;

  const pick = (b: string, l: string) => {
    setBoardId(b);
    setLevelId(l);
    setQuery("");
    setShowAll(false);
    setChosen(true);
    setGrade(null);
  };

  const askFirst = (name: string) =>
    setAsk(
      chosen
        ? { title: "Choose your grade first", text: `Pick your grade on the left, then you can open ${name}.`, action: "Choose my grade" }
        : { title: "Choose your curriculum first", text: "Pick your exam board and level on the left, then your grade. After that you can open any subject.", action: "Choose my curriculum" },
    );

  // After the "choose first" prompt closes, take the visitor to the sidebar (it sits above the subjects on phones).
  const closeAsk = () => {
    const wasLock = ask !== null;
    setAsk(null);
    if (wasLock) {
      // Wait a frame: the closing dialog hands focus back to the card it was opened from.
      requestAnimationFrame(() => {
        sideRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        sideRef.current?.querySelector<HTMLButtonElement>(".levels button:not(:disabled)")?.focus({ preventScroll: true });
      });
    }
  };

  return (
    <section className="finder" aria-labelledby="finder-title">
      <h1 id="finder-title" className="finder-title">
        Choose your <mark className="hl-board">curriculum</mark>, <mark className="hl-level">grade</mark> and{" "}
        <mark className="hl-subject">subject</mark>, then learn it one step at a time.
      </h1>

      <div className="finder-layout">
        <div className="finder-side" ref={sideRef}>
        <p className="finder-label">{chosen ? "Step 2 · Choose your grade" : "Step 1 · Choose your curriculum"}</p>
        {chosen ? (
          <nav className="boards" aria-label="Grades">
            <div className="board is-open">
              <button type="button" className="grade-back" onClick={() => { setChosen(false); setGrade(null); }}>
                <Chevron />
                Change curriculum
              </button>
              <p className="grade-course">
                <b>{board.name}</b> <span>· {level.name}</span>
              </p>
              <ul className="levels">
                {(level.grades ?? []).map((g) => (
                  <li key={g}>
                    <button type="button" aria-current={g === grade ? "true" : undefined} onClick={() => setGrade(g)}>
                      {g}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        ) : (
        <nav className="boards" aria-label="Curricula">
          {BOARDS.map((b) => {
            const live = isLive(b.id);
            const open = live && openId === b.id;
            return (
              <div className={`board${open ? " is-open" : ""}${live ? "" : " is-soon"}`} key={b.id}>
                <button type="button" className="board-head" disabled={!live} aria-expanded={open} aria-controls={`levels-${b.id}`} onClick={() => setOpenId(open ? null : b.id)}>
                  <span>
                    <b>{b.name}</b>
                    {!open && <small>{live ? b.levels.map((l) => l.name).join(", ") : "Coming soon"}</small>}
                  </span>
                  {live && <Chevron />}
                </button>
                <ul className="levels" id={`levels-${b.id}`} hidden={!open}>
                  {b.levels.map((l) => {
                    return (
                      <li key={l.id}>
                        <button type="button" disabled={!isLive(b.id, l.id)} onClick={() => pick(b.id, l.id)}>
                          {l.name}
                          {!isLive(b.id, l.id) && <small className="soon">Soon</small>}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </nav>
        )}
        </div>

        <div className="finder-main">
          <div className="finder-bar">
            <h2>
              {chosen ? board.name : "Pick a curriculum to start"} {chosen && <span>· {level.name}{grade && <> · <mark className="finder-grade" style={{ background: GRADE_TINTS[(level.grades ?? []).indexOf(grade) % GRADE_TINTS.length] }}>{grade}</mark></>}</span>}
            </h2>
            <label className="finder-search">
              <SearchIcon />
              <input type="text" inputMode="search" placeholder="Search subjects" value={query} onChange={(e) => setQuery(e.target.value)} aria-label={`Search ${level.name} subjects`} />
            </label>
          </div>

          {!q && (
            <p className="finder-label">
              {ready ? "Step 3 · Choose your subject" : expanded ? "All subjects" : "Popular subjects"}
              {!ready && <span className="finder-lock"> · choose your {chosen ? "grade" : "curriculum"} first</span>}
            </p>
          )}

          {subjects.length ? (
            <ul className={`subject-cards${ready ? "" : " is-locked"}`} id="subject-cards">
              {subjects.map((x) => {
                const st = STYLE.get(x.base)!;
                return (
                  <li key={x.name}>
                    <a
                      href={x.href ?? "#"}
                      className="subject-card"
                      style={{ "--tint": st.tint } as React.CSSProperties}
                      aria-disabled={ready ? undefined : "true"}
                      onClick={ready ? undefined : (e) => { e.preventDefault(); askFirst(x.name); }}
                    >
                      <i aria-hidden="true">{st.icon}</i>
                      <span>
                        <b>{x.name}</b>
                        {x.code && <small>{x.code}</small>}
                      </span>
                      <Chevron />
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="finder-empty">
              No {level.name} subjects match &ldquo;{query.trim()}&rdquo;. Try another name or a syllabus code.
            </p>
          )}

          {!q && hasMore && (
            <div className="finder-more">
              <button type="button" className="btn btn-raised" aria-expanded={showAll} aria-controls="subject-cards" onClick={() => setShowAll((v) => !v)}>
                <ArrowDown />
                {showAll ? "Show fewer subjects" : `Show all ${level.subjects.length} subjects`}
              </button>
            </div>
          )}

          {!q && level.writing.length ? (
            <StatusSection
              kind="writing"
              items={level.writing}
              onOpen={(name) => setNote({ title: `${name} is being written`, text: "Our teachers are writing its lessons now. It opens here as soon as the first ones are ready.", action: "Got it" })}
            />
          ) : null}
          {!q && level.wanted?.length ? <StatusSection kind="wanted" items={level.wanted} onOpen={setContribute} /> : null}
        </div>
      </div>
      <AccountPrompt ask={ask} onClose={closeAsk} />
      <AccountPrompt ask={note} onClose={() => setNote(null)} />
      <ContributeDialog subject={contribute} onClose={() => setContribute(null)} />
    </section>
  );
}
