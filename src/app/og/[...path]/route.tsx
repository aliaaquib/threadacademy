import { ImageResponse } from "next/og";
import { Silky } from "@/components/Silky";
import { COURSES } from "@/lib/courses";
import { POSTS, postHref } from "@/lib/posts";
import { LABS, LAB_SUBJECTS, labHref, labSubjectHref } from "@/lib/labs";

// Each page's own sharing picture, /og/<page address>.png, which pageMeta (lib/site.ts) points to.
// Rendered once at build time like app/og-image.png (the home page's), in the same style.
// scripts/check-previews.mjs fails the build if a page points to a picture that isn't made here.
export const dynamic = "force-static";
export const dynamicParams = false;

type Preview = { kicker: string; title: string; tag: string };

// The pages that aren't built from courses or posts. Their titles are short versions of each page's own.
const PAGES: Record<string, Preview> = {
  "/subjects": { kicker: "Thread Academy", title: "Choose your subject", tag: "Every Cambridge level" },
  "/about": { kicker: "Thread Academy", title: "About Thread Academy", tag: "Free lessons for everyone" },
  "/play": { kicker: "Thread Academy", title: "Play & Learn", tag: "Learn by playing" },
  "/labs": { kicker: "Thread Academy", title: "Labs", tag: "Try it yourself" },
  "/blog": { kicker: "Thread Academy", title: "Blog", tag: "Revision plans and exam skills" },
  "/contact": { kicker: "Thread Academy", title: "Contact us", tag: "We reply by email" },
  "/contribute": { kicker: "Thread Academy", title: "Help write free lessons", tag: "Become a contributor" },
  "/authors/aaquib-ali": { kicker: "Thread Academy", title: "Aaquib Ali", tag: "Computer Science teacher" },
  "/privacy": { kicker: "Thread Academy", title: "Privacy Policy", tag: "Legal" },
  "/terms": { kicker: "Thread Academy", title: "Terms of Use", tag: "Legal" },
  "/signin": { kicker: "For teachers", title: "Welcome back, teacher", tag: "Sign in" },
  "/signup": { kicker: "For teachers", title: "Create your free teacher account", tag: "Write lessons" },
  "/browse": { kicker: "Thread Academy", title: "Browse by curriculum", tag: "Every stage, unit and topic" },
  "/browse/subjects": { kicker: "Thread Academy", title: "Browse by subject", tag: "Every stage, unit and topic" },
  "/features": { kicker: "Thread Academy", title: "All features", tag: "Learn and practise" },
  "/teacher-tools": { kicker: "For teachers", title: "Teacher tools", tag: "Free for teachers" },
  "/teacher-tools/free-lessons": { kicker: "For teachers", title: "Free lessons", tag: "Teach from your board" },
  "/coming-soon": { kicker: "Thread Academy", title: "Coming soon", tag: "We're working on it" },
};

function previews() {
  const all = new Map(Object.entries(PAGES));
  for (const s of LAB_SUBJECTS) all.set(labSubjectHref(s), { kicker: "Thread Academy Labs", title: `${s.name} labs`, tag: "Try it yourself" });
  for (const l of LABS) all.set(labHref(l), { kicker: "Thread Academy lab", title: l.title, tag: "Try it yourself" });
  for (const p of POSTS) all.set(postHref(p), { kicker: "Thread Academy blog", title: p.title, tag: `${p.minutes} min read` });
  for (const c of COURSES) {
    const course = `${c.board} ${c.title}`;
    all.set(c.href, { kicker: course, title: c.title, tag: "Notes, quizzes and flashcards" });
    all.set(`${c.href}/quiz`, { kicker: course, title: `${c.title} quizzes`, tag: "Quiz" });
    all.set(`${c.href}/flashcards`, { kicker: course, title: `${c.title} flashcards`, tag: "Flashcards" });
    all.set(`${c.href}/key-terms`, { kicker: course, title: `${c.title} key terms`, tag: "Key terms" });
    for (const t of c.papers.flatMap((p) => p.topics))
      for (const s of t.subtopics) {
        const href = s.lessons?.find((l) => l.href)?.href;
        if (!href) continue;
        const kicker = t.stage ? `${course} · ${t.stage}` : course;
        const title = `${s.no ?? s.code} ${s.title}`;
        all.set(href, { kicker, title, tag: "Revision notes" });
        all.set(`${href}/quiz`, { kicker, title, tag: "Quiz" });
        all.set(`${href}/flashcards`, { kicker, title, tag: "Flashcards" });
      }
  }
  return all;
}

const PREVIEWS = previews();
// "/learn/a/b" is made at /og/learn/a/b.png
export const generateStaticParams = () => [...PREVIEWS.keys()].map((p) => ({ path: `${p.slice(1)}.png`.split("/") }));

async function font(family: string, weight: number) {
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}`)).text();
  const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
  if (!url) throw new Error(`No TTF for ${family} ${weight}`);
  return (await fetch(url)).arrayBuffer();
}
// Fetched once per build worker, not once per picture.
let fonts: Promise<ArrayBuffer[]> | undefined;

export async function GET(_: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const key = `/${(await params).path.join("/").replace(/\.png$/, "")}`;
  const p = PREVIEWS.get(key);
  if (!p) return new Response("Not found", { status: 404 });
  fonts ??= Promise.all([font("Petrona", 600), font("Nunito", 600), font("Nunito", 900)]);
  const [petrona, nunito, nunitoBold] = await fonts;
  const size = p.title.length > 60 ? 52 : p.title.length > 34 ? 62 : 76;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "64px 72px", background: "#f7f3ea", fontFamily: "Nunito" }}>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 760 }}>
          <div style={{ display: "flex", fontSize: 32, fontWeight: 900, color: "#1b1a16" }}>
            Thread&nbsp;<span style={{ color: "#5a7a00" }}>Academy</span>
          </div>
          <div style={{ marginTop: 40, fontSize: 28, fontWeight: 900, color: "#5a7a00" }}>{p.kicker}</div>
          <div style={{ marginTop: 14, fontFamily: "Petrona", fontSize: size, lineHeight: 1.08, color: "#1b1a16" }}>{p.title}</div>
          <div style={{ display: "flex", marginTop: 36 }}>
            <div style={{ padding: "12px 24px", borderRadius: 14, background: "#d8ff3e", border: "2px solid #273300", boxShadow: "0 4px 0 #273300", fontSize: 26, fontWeight: 900, color: "#273300" }}>
              {p.tag}
            </div>
          </div>
        </div>
        <Silky width={250} />
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Petrona", data: petrona, weight: 600 },
        { name: "Nunito", data: nunito, weight: 600 },
        { name: "Nunito", data: nunitoBold, weight: 900 },
      ],
    },
  );
}
