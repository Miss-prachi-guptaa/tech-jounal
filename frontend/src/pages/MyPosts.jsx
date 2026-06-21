import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchMyPosts } from "../services/postService";
import PostCard from "../components/PostCard";
import Spinner from "../components/Spinner";
import Button from "../components/Button";

export default function MyPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMyPosts()
      .then((res) => setPosts(res.data.posts))
      .catch(() => setError("Couldn't load your entries."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink">My entries</h1>
        <Link to="/posts/new">
          <Button className="!px-3 !py-1.5 text-xs">+ new entry</Button>
        </Link>
      </div>

      {loading && <Spinner label="Loading your entries" />}

      {!loading && error && <p className="font-mono text-sm text-rust">{error}</p>}

      {!loading && !error && posts.length === 0 && (
        <p className="py-16 text-center font-mono text-sm text-ink-faint">
          You haven't written anything yet.
        </p>
      )}

      {!loading && !error && posts.length > 0 && (
        <div className="divide-y divide-rule">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
