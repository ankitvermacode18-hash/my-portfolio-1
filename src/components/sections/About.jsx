import { CheckCircle2 } from "lucide-react";
import {
  aboutParagraphs,
  highlights,
  quickFacts,
} from "../../data/portfolio";
import { accents } from "../../utils/accents";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const focusPoints = [
  "Building responsive interfaces with React and Tailwind CSS",
  "Learning backend development with Node.js, Express & MongoDB",
  "Strengthening problem-solving with Java and DSA",
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-shell"
    >
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="01 — About"
            title="About Me"
            titleId="about-title"
          />
        </Reveal>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <div className="space-y-5 text-base leading-8 text-slate-400 sm:text-[1.05rem]">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-8 space-y-3.5">
              {focusPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-6 text-slate-300 sm:text-[15px]"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-violet-400"
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-6 shadow-card backdrop-blur-xl sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-violet-500/15 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="grid-pattern pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom_left,black,transparent_70%)]"
              />

              <div className="relative flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 font-display text-xl font-bold text-white shadow-lg shadow-violet-950/50 ring-1 ring-white/20"
                >
                  AV
                  <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-ink-900 bg-emerald-400" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-lg font-semibold text-white">
                    Ankit Verma
                  </p>
                  <p className="text-sm text-slate-400">
                    B.Tech CSE Student
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-violet-300">
                    Aspiring Full Stack MERN Developer
                  </p>
                </div>
              </div>

              <div className="relative my-6 h-px bg-gradient-to-r from-white/10 via-white/5 to-transparent" />

              <dl className="relative space-y-4">
                {quickFacts.map((fact) => {
                  const Icon = fact.icon;

                  return (
                    <div key={fact.label} className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-violet-300"
                      >
                        <Icon size={14} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <dt className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
                          {fact.label}
                        </dt>
                        <dd className="mt-0.5 text-sm text-slate-200">
                          {fact.value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>
          </Reveal>
        </div>

        <div className="mt-5 grid gap-4 sm:mt-6 md:grid-cols-3">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            const accent = accents[highlight.accent];

            return (
              <Reveal
                key={highlight.title}
                delay={index * 0.08}
                className="h-full"
              >
                <div
                  className={[
                    "group relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 backdrop-blur-xl transition-all duration-300 hover:bg-white/[0.04]",
                    accent.hoverBorder,
                  ].join(" ")}
                >
                  <div
                    aria-hidden="true"
                    className={[
                      "pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100",
                      accent.glow,
                    ].join(" ")}
                  />
                  <div className="relative">
                    <span
                      className={[
                        "inline-flex h-11 w-11 items-center justify-center rounded-xl border",
                        accent.icon,
                      ].join(" ")}
                    >
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-base font-semibold text-white">
                      {highlight.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
