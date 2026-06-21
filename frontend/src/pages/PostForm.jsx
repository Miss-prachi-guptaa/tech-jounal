import { useForm } from "react-hook-form";
import Input from "../components/Input";
import Button from "../components/Button";

export default function PostForm({ defaultValues, onSubmit, submitLabel }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm({
    defaultValues: {
      title: defaultValues?.title || "",
      content: defaultValues?.content || "",
      tags: defaultValues?.tags?.join(", ") || "",
    },
  });

  const submit = async (data) => {
    const payload = {
      title: data.title,
      content: data.content,
      tags: data.tags
        ? data.tags.split(",").map((t) => t.trim()).filter(Boolean)
        : [],
    };
    const result = await onSubmit(payload);
    if (result && !result.success) {
      setError("root", { message: result.error });
    }
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-5">
      <Input
        id="title"
        label="Title"
        placeholder="What did you learn today?"
        error={errors.title?.message}
        {...register("title", {
          required: "Title is required",
          minLength: { value: 3, message: "Title must be at least 3 characters" },
          maxLength: { value: 120, message: "Title cannot exceed 120 characters" },
        })}
      />

      <Input
        id="content"
        label="Content"
        as="textarea"
        rows={12}
        placeholder="Write it down while it's fresh…"
        error={errors.content?.message}
        className="resize-y font-mono text-sm leading-relaxed"
        {...register("content", {
          required: "Content is required",
          minLength: { value: 10, message: "Content must be at least 10 characters" },
        })}
      />

      <Input
        id="tags"
        label="Tags (comma separated)"
        placeholder="react, debugging, tailwind"
        error={errors.tags?.message}
        {...register("tags")}
      />

      {errors.root && (
        <p className="rounded-sm bg-rust-soft px-3 py-2 font-mono text-xs text-rust">
          {errors.root.message}
        </p>
      )}

      <Button type="submit" loading={isSubmitting} className="self-start">
        {submitLabel}
      </Button>
    </form>
  );
}
