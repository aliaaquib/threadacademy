// A finished lab that is its own page in public/labs/<slug>/ (index.html, with its videos beside it), shown here in a frame.
// The address ends in /index so the lab's relative video links work. Vercel serves it without ".html"; the dev server needs it.
export const framedSrc = (slug: string) => `/labs/${slug}/index${process.env.NODE_ENV === "development" ? ".html" : ""}`;

export default function FramedLab({ slug, title }: { slug: string; title: string }) {
  return (
    <div className="lab lab-games lab-framed">
      <iframe src={framedSrc(slug)} title={`${title} lab`} allow="fullscreen; clipboard-write" />
      <p className="lab-open">This lab is in English.</p>
    </div>
  );
}
