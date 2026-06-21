import { useState, useEffect } from "react";
import { fetchPosts } from "../services/postService";
import PostCard from "../components/PostCard";
import Spinner from "../components/Spinner";
import Input from "../components/Input";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const res = await fetchPosts({ page, search: appliedSearch || undefined });
        if (cancelled) return;
        setPosts(res.data.posts);
        setPages(res.data.pages);
      } catch {
        if (!cancelled) setError("Couldn't load entries. Check that the API is running.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [page, appliedSearch]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    setAppliedSearch(search);
  };

  return (
    <div>
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">Entries</h1>
          <p className="mt-1 font-mono text-xs text-ink-faint">
            what people are learning, in public
          </p>
        </div>
        <form onSubmit={handleSearchSubmit} className="w-48">
          <Input
            id="search"
            placeholder="search…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="!py-1.5 text-sm"
          />
        </form>
      </div>

      {loading && <Spinner label="Loading entries" />}

      {!loading && error && (
        <p className="rounded-sm bg-rust-soft px-4 py-3 font-mono text-sm text-rust">{error}</p>
      )}

      {!loading && !error && posts.length === 0 && (
        <p className="py-16 text-center font-mono text-sm text-ink-faint">
          No entries yet. Be the first to write one.
        </p>
      )}

      {!loading && !error && posts.length > 0 && (
        <div className="divide-y divide-rule">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}

      {!loading && pages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4 font-mono text-sm">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="text-ink-soft hover:text-ink disabled:opacity-30"
          >
            ← prev
          </button>
          <span className="text-ink-faint">
            {page} / {pages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(pages, p + 1))}
            disabled={page === pages}
            className="text-ink-soft hover:text-ink disabled:opacity-30"
          >
            next →
          </button>
        </div>
      )}
    </div>
  );
}
