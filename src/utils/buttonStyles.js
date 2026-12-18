const variants = {
  primary:
    "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-950/50 hover:from-violet-500 hover:to-blue-500",
  secondary:
    "border border-white/10 bg-white/[0.05] text-slate-200 hover:border-white/20 hover:bg-white/[0.08] hover:text-white",
  outline:
    "border border-violet-400/25 bg-violet-500/[0.06] text-violet-200 hover:border-violet-300/40 hover:bg-violet-500/[0.12] hover:text-white",
  ghost: "text-slate-300 hover:bg-white/[0.05] hover:text-white",
};

const sizes = {
  sm: "px-4 py-2 text-[13px]",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-sm sm:text-[15px]",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className = "",
} = {}) {
  return [
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200",
    "disabled:cursor-not-allowed disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}
