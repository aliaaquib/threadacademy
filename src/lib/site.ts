import type { Metadata } from "next";

// shortcut: assumed live address for the new site; change it if v2 launches somewhere else.
// Sharing previews (Open Graph / Twitter) need absolute URLs, so they are built from this.
export const SITE_URL = "https://threadacademy.org";
export const SITE_NAME = "Thread Academy";
// Public contact address: shown on the terms and privacy pages, and where note problem reports are emailed.
export const CONTACT_EMAIL = "threadacademy.org@gmail.com";

// The CMS: the "Become a contributor" form sends requests to its /api/contribute endpoint. Override when testing locally.
export const CMS_URL = process.env.NEXT_PUBLIC_CMS_URL ?? "https://cms.threadacademy.org";

// AI features (AI teacher tools, AI marking, the AI tutor band on the home page) are off for now. Set to true to show them all again.
export const AI_ON: boolean = false;

// Where a link to something not built yet goes: the Coming soon page, named after it.
export const soonHref = (name: string) => `/coming-soon?name=${encodeURIComponent(name)}`;

// Official social profiles. Leave a value empty until the account exists; filled ones show in the footer and in search data (Organization sameAs).
export const SOCIAL_LINKS: { name: string; url: string }[] = [
  { name: "YouTube", url: "" },
  { name: "Instagram", url: "" },
  { name: "LinkedIn", url: "" },
  { name: "Facebook", url: "" },
  { name: "X", url: "" },
].filter((s) => s.url);

// The home page's share picture, rendered by app/og-image.png/route.tsx. Every other page has its own (pageMeta).
export const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: "Thread Academy: school subjects, explained step by step" };

// Per-page title, description and sharing preview, with the page's own picture from app/og/[...path]/route.tsx.
export function pageMeta(title: string, description: string, path: string): Metadata {
  const image = { ...OG_IMAGE, url: `/og${path}.png`, alt: title };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_GB", title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
