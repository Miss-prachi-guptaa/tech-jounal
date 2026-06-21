import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { fetchPostById, deletePost } from "../services/postService";
import { useAuth } from "../context/AuthContext";
import Spinner from "../components/Spinner";
import Button from "../components/Button";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetchPostById(id);
        if (cancelled) return;
        setPost(res.data.post);
        setError("");
      } catch {
        if (!cancelled) setError("This entry couldn't be found.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const isOwner = user && post && post.author?._id === user.id;

  const handleDelete = async () => {
    if (!window.confirm("Delete this entry? This can't be undone.")) return;
    setDeleting(true);
    try {
      await deletePost(id);
      navigate("/my-posts", { replace: true });
    } catch {
      setError("Couldn't delete this entry. Try again.");
      setDeleting(false);
    }
  };

  if (loading) return <Spinner label="Loading entry" />;

  if (error) {
    return (
      <div className="py-16 text-center">
        <p className="font-mono text-sm text-rust">{error}</p>
        <Link to="/" className="mt-4 inline-block font-mono text-sm text-accent hover:underline">
          ← back to entries
        </Link>
      </div>
    );
  }

  return (
    <article>
      <Link to="/" className="font-mono text-xs text-ink-faint hover:text-ink">
        ← all entries
      </Link>

      <div className="mb-6 mt-4 flex items-start justify-between gap-4 border-b border-rule pb-6">
        <div>
          <h1 className="font-display text-3xl font-semibold leading-tight text-ink">
            {post.title}
          </h1>
          <p className="mt-2 font-mono text-xs text-ink-faint">
            {post.author?.name} ·{" "}
            {new Date(post.createdAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>

        {isOwner && (
          <div className="flex shrink-0 gap-2">
            <Link to={`/posts/${id}/edit`}>
              <Button variant="secondary" className="!px-3 !py-1.5 text-xs">
                edit
              </Button>
            </Link>
            <Button
              variant="danger"
              onClick={handleDelete}
              loading={deleting}
              className="!px-3 !py-1.5 text-xs"
            >
              delete
            </Button>
          </div>
        )}
      </div>

      {post.tags?.length > 0 && (
        <div className="mb-6 flex gap-1.5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-sm bg-sage-soft px-2 py-0.5 font-mono text-xs text-sage"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="whitespace-pre-wrap font-sans text-[17px] leading-relaxed text-ink">
        {post.content}
      </div>
    </article>
  );
}
