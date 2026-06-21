import { Link } from "react-router-dom";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export default function PostCard({ post }) {
  const excerpt =
    post.content.length > 180 ? `${post.content.slice(0, 180).trim()}…` : post.content;

  return (
    <Link
      to={`/posts/${post._id}`}
      className="entry-rule group block bg-paper py-5 pl-5 pr-2 transition-colors hover:bg-paper-dim"
    >
      <div className="mb-2 flex items-baseline justify-between gap-4">
        <h2 className="font-display text-xl font-semibold leading-snug text-ink group-hover:text-accent">
          {post.title}
        </h2>
        <time className="shrink-0 font-mono text-xs text-ink-faint">
          {formatDate(post.createdAt)}
        </time>
      </div>

      <p className="mb-3 text-[15px] leading-relaxed text-ink-soft">{excerpt}</p>

      <div className="flex items-center gap-3 font-mono text-xs text-ink-faint">
        <span>{post.author?.name || "Unknown"}</span>
        {post.tags?.length > 0 && (
          <div className="flex gap-1.5">
            {post.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-sm bg-sage-soft px-1.5 py-0.5 text-sage"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
