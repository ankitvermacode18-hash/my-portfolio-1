import { Sparkles } from "lucide-react";
import { learningFocus, skillGroups } from "../../data/portfolio";
import { accents } from "../../utils/accents";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="section-shell border-y border-white/[0.05] bg-white/[0.015]"
    >
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="02 — Skills"
            title="Technical Skills"
            titleId="skills-title"
            copy="A practical toolkit across frontend, backend, databases, and developer tools — no arbitrary ratings, just the technologies I'm actively using and learning."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-6">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            const accent = accents[group.accent];
            const spanClass =
              index < 3
                ? "lg:col-span-2"
                : index === 3
                  ? "lg:col-span-3"
                  : "sm:col-span-2 lg:col-span-3";

            return (
              <Reveal
                key={group.title}
                delay={index * 0.06}
                className={["h-full", spanClass].join(" ")}
              >
                <div
                  className={[
                    "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.04]",
                    accent.hoverBorder,
                  ].join(" ")}
                >
                  <div
                    aria-hidden="true"
                    className={[
                      "pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-100",
                      accent.glow,
                    ].join(" ")}
                  />

                  <div className="relative flex items-start justify-between gap-3">
                    <span
                      className={[
                        "grid h-11 w-11 place-items-center rounded-xl border",
                        accent.icon,
                      ].join(" ")}
                    >
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] text-slate-400">
                      {group.skills.length}{" "}
                      {group.skills.length === 1 ? "skill" : "skills"}
                    </span>
                  </div>

                  <h3 className="relative mt-5 font-display text-lg font-semibold text-white">
                    {group.title}
                  </h3>
                  <p className="relative mt-2 text-sm leading-6 text-slate-400">
                    {group.description}
                  </p>

                  <ul
                    aria-label={`${group.title} skills`}
                    className="relative mt-auto flex flex-wrap gap-2 pt-5"
                  >
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="inline-flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-1.5 text-[13px] text-slate-300 transition-colors duration-200 group-hover:border-white/[0.1] group-hover:text-slate-200"
                      >
                        <span
                          aria-hidden="true"
                          className={[
                            "h-1.5 w-1.5 rounded-full",
                            accent.dot,
                          ].join(" ")}
                        />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-4">
          <div className="flex flex-col gap-4 rounded-2xl border border-dashed border-violet-400/20 bg-violet-500/[0.04] px-5 py-5 sm:flex-row sm:items-center sm:px-6">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
              <Sparkles size={18} aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-white">
                Currently learning &amp; building
              </p>
              <p className="mt-1 text-sm leading-6 text-slate-400">
                {learningFocus}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
