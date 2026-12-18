import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { ButtonLink } from "../ui/Button";
import { buttonClasses } from "../../utils/buttonStyles";
import { GithubIcon } from "../ui/BrandIcons";
import ProjectVisual from "./ProjectVisual";

export default function ProjectCard({ project }) {
  const reduceMotion = useReducedMotion();
  const {
    title,
    category,
    description,
    tech,
    githubUrl,
    liveUrl,
    visual,
    featured,
    badge,
  } = project;

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className={[
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/60 shadow-card backdrop-blur-xl transition-colors duration-300 hover:border-violet-400/25",
        featured ? "lg:grid lg:grid-cols-2" : "",
      ].join(" ")}
    >
      <div
        className={[
          "relative overflow-hidden",
          featured
            ? "min-h-[16rem] sm:min-h-[18rem] lg:min-h-full"
            : "h-64 sm:h-72",
        ].join(" ")}
      >
        <ProjectVisual variant={visual} />
      </div>

      <div
        className={[
          "flex flex-1 flex-col",
          featured ? "p-6 sm:p-8 lg:p-10" : "p-6 sm:p-7",
        ].join(" ")}
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-violet-300/90">
            {category}
          </span>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-white/[0.07]"
          />
          <span className="shrink-0 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium text-slate-400">
            {badge}
          </span>
        </div>

        <h3
          className={[
            "mt-5 font-display font-semibold tracking-tight text-white",
            featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl",
          ].join(" ")}
        >
          {title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-slate-400">{description}</p>

        <ul
          aria-label={`${title} technologies`}
          className="mt-5 flex flex-wrap gap-2"
        >
          {tech.map((item) => (
            <li
              key={item}
              className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
            >
              {item}
            </li>
          ))}
        </ul>

        <div
          className={[
            "mt-auto flex flex-wrap items-center gap-3",
            featured ? "pt-8" : "pt-6",
          ].join(" ")}
        >
          <ButtonLink
            href={githubUrl}
            variant="secondary"
            size="sm"
            aria-label={`View ${title} source code on GitHub`}
          >
            <GithubIcon size={15} />
            GitHub
          </ButtonLink>

          {liveUrl ? (
            <ButtonLink
              href={liveUrl}
              size="sm"
              aria-label={`Open ${title} live demo`}
            >
              Live Demo
              <ArrowUpRight size={15} aria-hidden="true" />
            </ButtonLink>
          ) : (
            <span title="Live demo coming soon" className="inline-flex">
              <button
                type="button"
                disabled
                aria-label={`${title} live demo coming soon`}
                className={buttonClasses({
                  variant: "primary",
                  size: "sm",
                  className: "shadow-none",
                })}
              >
                Live Demo
                <Clock3 size={14} aria-hidden="true" />
              </button>
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
