import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { updateProfile, updatePassword } from "../services/authService";
import Input from "../components/Input";
import Button from "../components/Button";

function ProfileForm() {
  const { user, updateUserLocally } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
    setError,
    reset,
  } = useForm({
    defaultValues: { name: user?.name || "", bio: user?.bio || "" },
  });

  const onSubmit = async (data) => {
    try {
      const res = await updateProfile(data);
      updateUserLocally(res.data.user);
      reset(data); // mark form as clean again with the saved values
    } catch (err) {
      setError("root", { message: err.response?.data?.error || "Couldn't update profile" });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        id="name"
        label="Name"
        error={errors.name?.message}
        {...register("name", { required: "Name is required" })}
      />
      <Input
        id="bio"
        label="Bio"
        as="textarea"
        rows={3}
        placeholder="A short bio…"
        error={errors.bio?.message}
        {...register("bio", { maxLength: { value: 300, message: "Bio cannot exceed 300 characters" } })}
      />
      {errors.root && <p className="font-mono text-xs text-rust">{errors.root.message}</p>}
      <Button type="submit" loading={isSubmitting} disabled={!isDirty} className="self-start">
        Save profile
      </Button>
    </form>
  );
}

function PasswordForm() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
    setError,
  } = useForm();
  const newPassword = watch("newPassword");

  const onSubmit = async (data) => {
    try {
      await updatePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      });
      reset();
    } catch (err) {
      setError("root", { message: err.response?.data?.error || "Couldn't update password" });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        id="currentPassword"
        label="Current password"
        type="password"
        error={errors.currentPassword?.message}
        {...register("currentPassword", { required: "Current password is required" })}
      />
      <Input
        id="newPassword"
        label="New password"
        type="password"
        error={errors.newPassword?.message}
        {...register("newPassword", {
          required: "New password is required",
          minLength: { value: 6, message: "Must be at least 6 characters" },
        })}
      />
      <Input
        id="confirmNewPassword"
        label="Confirm new password"
        type="password"
        error={errors.confirmNewPassword?.message}
        {...register("confirmNewPassword", {
          validate: (v) => v === newPassword || "Passwords don't match",
        })}
      />
      {errors.root && <p className="font-mono text-xs text-rust">{errors.root.message}</p>}
      <Button type="submit" loading={isSubmitting} className="self-start">
        Update password
      </Button>
    </form>
  );
}

export default function Profile() {
  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink">Profile</h1>
        <p className="mt-1 font-mono text-xs text-ink-faint">manage your account</p>
      </div>

      <section className="border-t border-rule pt-6">
        <h2 className="mb-4 font-mono text-xs uppercase tracking-wider text-ink-faint">
          About you
        </h2>
        <ProfileForm />
      </section>

      <section className="border-t border-rule pt-6">
        <h2 className="mb-4 font-mono text-xs uppercase tracking-wider text-ink-faint">
          Change password
        </h2>
        <PasswordForm />
      </section>
    </div>
  );
}
