import { motion, useReducedMotion } from "framer-motion";
import { Check, FileCode2, GitBranch } from "lucide-react";
import { codeSnippet, floatingTech } from "../../data/portfolio";

export default function CodeWindow() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[34rem] lg:mx-0">
      <div
        aria-hidden="true"
        className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-tr from-violet-600/20 via-blue-500/10 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-12 -bottom-10 -z-10 h-28 rounded-full bg-violet-600/25 blur-3xl"
      />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0a0f1d]/90 shadow-2xl shadow-black/60 backdrop-blur-xl"
      >
        <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-3.5 py-3 sm:gap-3 sm:px-4">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <div className="ml-1 inline-flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-400">
            <FileCode2
              size={12}
              className="text-violet-300"
              aria-hidden="true"
            />
            {codeSnippet.file}
          </div>
          <span className="ml-auto hidden font-mono text-[10px] text-slate-600 sm:block">
            UTF-8
          </span>
        </div>

        <div className="overflow-x-auto px-3.5 py-5 sm:pl-12 sm:pr-5">
          <div className="min-w-max font-mono text-[11px] leading-5 sm:text-[12.5px] sm:leading-6">
            {codeSnippet.lines.map((line, lineIndex) => (
              <div key={lineIndex} className="flex gap-3 sm:gap-4">
                <span
                  className="w-4 shrink-0 select-none text-right text-slate-600"
                  aria-hidden="true"
                >
                  {lineIndex + 1}
                </span>
                <span
                  className="whitespace-pre text-slate-300"
                  style={{ paddingLeft: `${line.indent * 1.25}rem` }}
                >
                  {line.tokens.map((token, tokenIndex) => (
                    <span key={tokenIndex} className={token.className}>
                      {token.text || " "}
                    </span>
                  ))}
                  {lineIndex === codeSnippet.lines.length - 1 ? (
                    <span
                      className="animate-blink ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 bg-violet-400"
                      aria-hidden="true"
                    />
                  ) : null}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] bg-white/[0.015] px-3.5 py-2.5 font-mono text-[10px] text-slate-500 sm:px-4">
          <span className="inline-flex items-center gap-1.5 text-emerald-300">
            <GitBranch size={11} aria-hidden="true" />
            main
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check size={11} className="text-violet-300" aria-hidden="true" />
            No errors
          </span>
          <span className="hidden sm:inline">JavaScript</span>
        </div>
      </motion.div>

      {floatingTech.map((tech, index) => {
        const Icon = tech.icon;

        return (
          <div
            key={tech.label}
            aria-hidden="true"
            style={{ animationDelay: `${index * 0.9}s` }}
            className={[
              "absolute hidden items-center gap-2 rounded-xl border border-white/10 bg-ink-900/85 px-3 py-2 text-xs font-medium text-slate-200 shadow-xl shadow-black/40 backdrop-blur-xl sm:flex",
              tech.position,
              tech.animation,
            ].join(" ")}
          >
            <Icon size={15} className={tech.iconClass} />
            {tech.label}
          </div>
        );
      })}
    </div>
  );
}
