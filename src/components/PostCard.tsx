import PostPoster from "./PostPoster";
import { ArrowRight, Lucide } from "./icons";
import { postDate, postHref, type Post } from "@/lib/posts";

export function PostMeta({ post: p }: { post: Post }) {
  return (
    <p className="post-meta">
      <span>{p.tag}</span>
      <Lucide name="calendar" size={13} />
      <time dateTime={p.date}>{postDate(p)}</time>
    </p>
  );
}

export default function PostCard({ post: p }: { post: Post }) {
  return (
    <article className="post-card">
      <PostPoster post={p} />
      <div>
        <h2>
          <a href={postHref(p)}>{p.title}</a>
        </h2>
        <p>{p.summary}</p>
        <PostMeta post={p} />
        {/* The title's link covers the whole card, so this is only the visible cue. */}
        <span className="post-read" aria-hidden="true">
          Read now
          <ArrowRight size={14} />
        </span>
      </div>
    </article>
  );
}
