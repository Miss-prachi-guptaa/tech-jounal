import { useNavigate } from "react-router-dom";
import { createPost } from "../services/postService";
import PostForm from "./PostForm";

export default function NewPost() {
  const navigate = useNavigate();

  const handleCreate = async (payload) => {
    try {
      const res = await createPost(payload);
      navigate(`/posts/${res.data.post._id}`, { replace: true });
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.error?.[0] || err.response?.data?.error || "Couldn't create the entry",
      };
    }
  };

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-semibold text-ink">New entry</h1>
      <PostForm onSubmit={handleCreate} submitLabel="Publish entry" />
    </div>
  );
}
