import type { Metadata } from "next";
import PostCard, { PostMeta } from "@/components/PostCard";
import PostPoster from "@/components/PostPoster";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ArrowRight } from "@/components/icons";
import { PostLd } from "@/components/StructuredData";
import { authorHref, plainName } from "@/lib/authors";
import { POSTS, postHref } from "@/lib/posts";
import { pageMeta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return POSTS.find((p) => p.slug === slug)!;
};

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  return pageMeta(`${p.title} · Thread Academy`, p.summary, postHref(p));
}

export default async function PostPage({ params }: Props) {
  const p = await find(params);
  return (
    <>
      <PostLd post={p} />
      <SiteHeader />
      <main id="main" className="pg blog post">
        <article>
          <a className="post-back" href="/blog">
            <ArrowRight size={16} />
            Back to blog
          </a>
          <PostPoster post={p} />
          <header className="post-head">
            <PostMeta post={p} />
            <h1>{p.title}</h1>
            <p>{p.summary}</p>
            <p className="post-by">
              <img src={p.author.photo} alt="" width={32} height={32} />
              <span>
                By <a href={authorHref(p.author)}>{plainName(p.author)}</a> · {p.minutes} min read
              </span>
            </p>
          </header>
          <div className="legal-body post-body">{p.body}</div>
        </article>
        <aside className="post-more">
          <h2>Read next</h2>
          <div className="posts">
            {POSTS.filter((x) => x !== p).slice(0, 2).map((x) => (
              <PostCard post={x} key={x.slug} />
            ))}
          </div>
        </aside>
      </main>
      <SiteFooter />
    </>
  );
}
