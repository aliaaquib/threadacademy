"use client";

import { useMemo, useRef, useState } from "react";
import { SHOWN_BOARDS as BOARDS, type BoardSubject } from "@/lib/examBoards";
import { CMS_SUBJECTS, isLiveBoard, levelSubjects, listedOn, styleOf } from "@/lib/subjects";
import { soonHref } from "@/lib/site";
import { matches } from "@/lib/i18n";
import { writingNote } from "@/lib/writing";
import { ArrowDown, Chevron, Lucide, SearchIcon } from "./icons";
import AccountPrompt, { type AccountAsk } from "./AccountPrompt";
import ContributeDialog from "./ContributeDialog";


// Highlight colour for the chosen grade in the heading, one per grade (cycles if there are more grades).
const GRADE_TINTS = ["#e4f59c", "#d7e6fa", "#fbdcc4", "#e6dcfb", "#c9efd9", "#fbd3dc"];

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
          <li key={`${kind}:${x.name}:${x.code}`}>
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

// Subjects with lessons on a shown board: listed first, before a curriculum is chosen, and open straight away.
const AVAILABLE = CMS_SUBJECTS.flatMap((x) => {
  const [b, l] = x.level.split("/");
  const lv = BOARDS.find((y) => y.id === b)?.levels.find((y) => y.id === l);
  return x.href && lv ? [{ ...x, code: [x.code, lv.name].filter(Boolean).join(" · ") }] : [];
});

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

  const board = BOARDS.find((b) => b.id === boardId)!;
  const lvl = board.levels.find((l) => l.id === levelId)!;
  const ready = !chosen || grade !== null || !lvl.grades; // a level without grades goes straight to its subjects
  // Every subject of the level, in the order of examBoards.ts; one without lessons yet (no href) shows as Soon.
  // Below them, those added in the CMS without lessons yet are "being written"; the rest "need contributors".
  const level = useMemo(() => {
    const added = CMS_SUBJECTS.filter((x) => x.level === `${boardId}/${levelId}`);
    return {
      ...lvl,
      subjects: levelSubjects(boardId, levelId),
      writing: added.filter((x) => !x.href),
      wanted: listedOn(boardId, levelId).filter((x) => !added.some((a) => a.listed === x.name)),
    };
  }, [lvl, boardId, levelId]);
  const [note, setNote] = useState<AccountAsk>(null);

  const q = query.trim().toLowerCase();
  // Popular = the level's first 6 subjects, kept in their listed order.
  const popular = useMemo(() => level.subjects.slice(0, 6), [level]);
  const hasMore = popular.length < level.subjects.length;
  const expanded = showAll || !hasMore;
  const subjects = !chosen
    ? AVAILABLE.filter((x) => !q || matches(x.name, q) || x.code.toLowerCase().includes(q))
    : q
    ? level.subjects.filter((x) => matches(x.name, q) || x.code?.toLowerCase().includes(q))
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
        <p className="finder-label">{!chosen ? "Step 1 · Choose your curriculum" : lvl.grades ? "Step 2 · Choose your grade" : "Your curriculum"}</p>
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
                {level.grades?.map((g) => (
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
            const live = isLiveBoard(b.id); // then all its levels can be chosen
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
                        <button type="button" onClick={() => pick(b.id, l.id)}>
                          {l.name}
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
              {chosen ? board.name : "Available now"} {chosen && <span>· {level.name}{grade && <> · <mark className="finder-grade" style={{ background: GRADE_TINTS[(level.grades ?? []).indexOf(grade) % GRADE_TINTS.length] }}>{grade}</mark></>}</span>}
            </h2>
            <label className="finder-search">
              <SearchIcon />
              <input type="text" inputMode="search" placeholder="Search subjects" value={query} onChange={(e) => setQuery(e.target.value)} aria-label={chosen ? `Search ${level.name} subjects` : "Search available subjects"} />
            </label>
          </div>

          {!q && (
            <p className="finder-label">
              {!chosen ? "Subjects with lessons" : ready ? `Step ${lvl.grades ? 3 : 2} · Choose your subject` : expanded ? "All subjects" : "Popular subjects"}
              {!chosen ? <span className="finder-lock"> · or choose your curriculum to see every subject</span> : !ready && <span className="finder-lock"> · choose your grade first</span>}
            </p>
          )}

          {subjects.length ? (
            <ul className={`subject-cards${ready ? "" : " is-locked"}`} id="subject-cards">
              {subjects.map((x) => {
                const st = styleOf(x.base);
                return (
                  <li key={`${x.name}:${x.code}`}>
                    <a
                      href={x.href ?? soonHref(`${level.name} ${x.name}`)}
                      className="subject-card"
                      style={{ "--tint": st.tint } as React.CSSProperties}
                      aria-disabled={ready ? undefined : "true"}
                      onClick={ready ? undefined : (e) => { e.preventDefault(); askFirst(x.name); }}
                    >
                      <i aria-hidden="true">{st.icon}</i>
                      <span>
                        <b>{x.name}{!x.href && <span className="soon">Soon</span>}</b>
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
              {q ? <>No {chosen ? level.name : "available"} subjects match &ldquo;{query.trim()}&rdquo;. Try another name or a syllabus code.</> : "No subjects are listed here yet."}
            </p>
          )}

          {chosen && !q && hasMore && (
            <div className="finder-more">
              <button type="button" className="btn btn-raised" aria-expanded={showAll} aria-controls="subject-cards" onClick={() => setShowAll((v) => !v)}>
                <ArrowDown />
                {showAll ? "Show fewer subjects" : `Show all ${level.subjects.length} subjects`}
              </button>
            </div>
          )}

          {chosen && !q && level.writing.length ? (
            <StatusSection
              kind="writing"
              items={level.writing}
              onOpen={(name) => setNote(writingNote(name))}
            />
          ) : null}
          {chosen && !q && level.wanted?.length ? <StatusSection kind="wanted" items={level.wanted} onOpen={setContribute} /> : null}
        </div>
      </div>
      <AccountPrompt ask={ask} onClose={closeAsk} />
      <AccountPrompt ask={note} onClose={() => setNote(null)} />
      <ContributeDialog subject={contribute} onClose={() => setContribute(null)} />
    </section>
  );
}
