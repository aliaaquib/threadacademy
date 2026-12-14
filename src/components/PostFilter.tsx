"use client";

import { useState } from "react";

// Filter buttons above the blog posts. The cards are rendered on the server and passed in, so the posts' text isn't sent twice.
export default function PostFilter({ posts }: { posts: { slug: string; tag: string; card: React.ReactNode }[] }) {
  const [tag, setTag] = useState("All");
  const shown = (t: string) => posts.filter((p) => t === "All" || p.tag === t);
  return (
    <>
      <div className="post-tags" role="group" aria-label="Filter posts">
        {["All", ...new Set(posts.map((p) => p.tag))].map((t) => (
          <button type="button" aria-pressed={t === tag} onClick={() => setTag(t)} key={t}>
            {t} <span>{shown(t).length}</span>
          </button>
        ))}
      </div>
      <ul className="posts">
        {shown(tag).map((p) => (
          <li key={p.slug}>{p.card}</li>
        ))}
      </ul>
    </>
  );
}
