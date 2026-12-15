// After a build: every page's sharing picture (og:image) must exist in out/, or links to it would show no picture.
import { existsSync, readdirSync, readFileSync } from "node:fs";

const missing = [];
for (const f of readdirSync("out", { recursive: true }).filter((f) => f.endsWith(".html"))) {
  for (const [, url] of readFileSync(`out/${f}`, "utf8").matchAll(/<meta property="og:image" content="https:\/\/threadacademy\.org([^"]+)"/g))
    if (!existsSync(`out${decodeURI(url)}`)) missing.push(`${f}: ${url}`);
}
if (missing.length) {
  console.error(`check-previews: ${missing.length} page(s) point to a sharing picture that wasn't made. Add them in src/app/og/[...path]/route.tsx:\n- ${missing.join("\n- ")}`);
  process.exit(1);
}
console.log("check-previews: every page's sharing picture exists");
