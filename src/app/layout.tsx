import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Nunito, Petrona } from "next/font/google";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

// Same pairing as cognito.org: Petrona for headings, Nunito (variable, every weight) for everything else.
// Change a font here once and the whole site follows: globals.css only uses --font-display and --font-body.
const display = Petrona({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-display", display: "swap" });
const body = Nunito({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const TITLE = "Thread Academy · Free IGCSE revision notes and quizzes";
const DESCRIPTION = "Free Cambridge IGCSE revision notes, quizzes and flashcards for Computer Science, Mathematics, English, Biology, Chemistry, Economics, Geography and History. No account needed.";

// Sharing previews: pages set their own title and description with pageMeta (lib/site.ts).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_GB", title: TITLE, description: DESCRIPTION, url: "./", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

export const viewport: Viewport = { themeColor: "#f7f3ea" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        <CookieBanner />
        <Analytics />
      </body>
    </html>
  );
}
