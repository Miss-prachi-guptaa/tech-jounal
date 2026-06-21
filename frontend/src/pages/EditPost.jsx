import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchPostById, updatePost } from "../services/postService";
import { useAuth } from "../context/AuthContext";
import Spinner from "../components/Spinner";
import PostForm from "./PostForm";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchPostById(id)
      .then((res) => {
        if (res.data.post.author?._id !== user?.id) {
          setError("You can only edit your own entries.");
          return;
        }
        setPost(res.data.post);
      })
      .catch(() => setError("This entry couldn't be found."))
      .finally(() => setLoading(false));
  }, [id, user]);

  const handleUpdate = async (payload) => {
    try {
      await updatePost(id, payload);
      navigate(`/posts/${id}`, { replace: true });
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.error?.[0] || err.response?.data?.error || "Couldn't update the entry",
      };
    }
  };

  if (loading) return <Spinner label="Loading entry" />;
  if (error) return <p className="font-mono text-sm text-rust">{error}</p>;

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-semibold text-ink">Edit entry</h1>
      <PostForm defaultValues={post} onSubmit={handleUpdate} submitLabel="Save changes" />
    </div>
  );
}
