const variants = {
  primary:
    "bg-accent text-paper hover:bg-accent-hover",
  secondary:
    "bg-transparent text-ink border border-rule hover:border-ink",
  danger:
    "bg-rust text-paper hover:bg-rust-hover",
  ghost:
    "bg-transparent text-ink-soft hover:text-ink",
};

export default function Button({
  children,
  variant = "primary",
  type = "button",
  disabled = false,
  loading = false,
  onClick,
  className = "",
  ...rest
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2 font-sans text-sm font-medium tracking-wide transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...rest}
    >
      {loading && (
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  );
}
