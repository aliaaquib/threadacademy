import type { LucideName } from "@/components/icons";
import { CMS_URL } from "@/lib/site";

/** Sends a contributor or teacher account request to the CMS, which saves it and emails the admins. Returns what went wrong, or null once it is saved. */
export async function sendRequest(data: object): Promise<string | null> {
  try {
    const res = await fetch(`${CMS_URL}/api/contribute`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const out = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    return res.ok && out.ok ? null : (out.error ?? "We couldn't send your request. Please try again.");
  } catch {
    return "We couldn't reach Thread Academy. Check your connection and try again.";
  }
}

// Why help write lessons: shown in the Contribute popup and on /contribute.
// shortcut: these benefits are promises; make sure each one is real (contributors page, references) before launch.
export const BENEFITS: { icon: LucideName; text: string; tint: string; ink: string }[] = [
  { icon: "award", text: "Credit on our contributors page", tint: "#fdf3d6", ink: "#8a5a00" },
  { icon: "graduation-cap", text: "A boost for uni applications", tint: "#e7f0fb", ink: "#2c5a96" },
  { icon: "pen-line", text: "Sharpen your own understanding", tint: "#efebfb", ink: "#5b4bb0" },
  { icon: "heart", text: "Keep learning free", tint: "#fbe9e2", ink: "#a5432a" },
  { icon: "globe", text: "Help students worldwide", tint: "#e4f4ec", ink: "#2f7a52" },
  { icon: "users", text: "Work with other students", tint: "#eef7cf", ink: "#3d5200" },
];
