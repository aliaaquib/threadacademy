import type { Metadata } from "next";
import PostCard from "@/components/PostCard";
import PostFilter from "@/components/PostFilter";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { POSTS } from "@/lib/posts";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta("Blog · Thread Academy", "Revision plans, exam skills and clear explanations for computing students, plus guides for parents and teachers.", "/blog");

export default function BlogPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="pg blog">
        <h1>Blog</h1>
        <p className="blog-lede">Revision plans, exam skills and clear explanations.</p>
        <PostFilter posts={POSTS.map((p) => ({ slug: p.slug, tag: p.tag, card: <PostCard post={p} /> }))} />
      </main>
      <SiteFooter />
    </>
  );
}
