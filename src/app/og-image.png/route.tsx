import { ImageResponse } from "next/og";
import { Silky } from "@/components/Silky";

// The picture shown when a Thread Academy link is shared (WhatsApp, X, LinkedIn, Slack, ...).
// A route (not opengraph-image.tsx) so the static export writes a real /og-image.png with the right file type.
// Rendered once at build time in the site's fonts, fetched from Google Fonts like next/font does.
export const dynamic = "force-static";

async function font(family: string, weight: number) {
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}`)).text();
  const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
  if (!url) throw new Error(`No TTF for ${family} ${weight}`);
  return (await fetch(url)).arrayBuffer();
}

export async function GET() {
  const [petrona, nunito, nunitoBold] = await Promise.all([font("Petrona", 600), font("Nunito", 600), font("Nunito", 900)]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "72px 80px", background: "#f7f3ea", fontFamily: "Nunito" }}>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 660 }}>
          <div style={{ display: "flex", fontSize: 36, fontWeight: 900, color: "#1b1a16" }}>
            Thread&nbsp;<span style={{ color: "#5a7a00" }}>Academy</span>
          </div>
          <div style={{ marginTop: 32, fontFamily: "Petrona", fontSize: 74, lineHeight: 1.05, color: "#1b1a16" }}>School subjects, explained step by step.</div>
          <div style={{ marginTop: 26, fontSize: 30, lineHeight: 1.4, color: "#4c4a42" }}>Free lessons with worked examples, practice questions and revision.</div>
          <div style={{ display: "flex", marginTop: 38 }}>
            <div style={{ padding: "16px 28px", borderRadius: 16, background: "#d8ff3e", border: "2px solid #273300", boxShadow: "0 4px 0 #273300", fontSize: 28, fontWeight: 900, color: "#273300" }}>
              Start learning - it&rsquo;s FREE!
            </div>
          </div>
        </div>
        <Silky width={360} />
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
