import { Code2 } from "lucide-react";

export default function Brand({ className = "" }) {
  return (
    <a
      href="#home"
      className={[
        "group inline-flex items-center gap-2.5 rounded-lg",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label="Ankit Verma — back to home"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-950/50 transition-transform duration-300 group-hover:-translate-y-0.5">
        <Code2 size={17} strokeWidth={2.4} aria-hidden="true" />
        <span
          aria-hidden="true"
          className="absolute -inset-px -z-10 rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 opacity-30 blur-md"
        />
      </span>
      <span className="font-display text-[15px] font-bold tracking-[0.16em] text-white">
        ANKIT
        <span className="text-gradient">.DEV</span>
      </span>
    </a>
  );
}
