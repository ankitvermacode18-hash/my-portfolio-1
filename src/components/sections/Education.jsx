import {
  Building2,
  CalendarDays,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { education } from "../../data/portfolio";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="section-shell border-y border-white/[0.05] bg-white/[0.015]"
    >
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="04 — Education"
              title="Education"
              titleId="education-title"
              copy="Building a strong computer science foundation while pursuing my B.Tech, with a growing focus on software development and full stack engineering."
            />

            <div className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 backdrop-blur-xl">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-950/50">
                <GraduationCap size={22} aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  Expected Graduation
                </p>
                <p className="mt-1 font-display text-2xl font-semibold tracking-tight text-white">
                  2028
                </p>
              </div>
              <span className="ml-3 hidden h-10 w-px bg-white/[0.08] sm:block" />
              <p className="ml-3 hidden max-w-[11rem] text-xs leading-5 text-slate-400 sm:block">
                B.Tech in Computer Science Engineering
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative pl-9 sm:pl-12">
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-[11px] top-2 w-px bg-gradient-to-b from-violet-500/70 via-blue-500/30 to-white/[0.04] sm:left-[15px]"
              />

              <span
                aria-hidden="true"
                className="absolute left-0 top-2 grid h-6 w-6 place-items-center rounded-full border border-violet-400/30 bg-ink-950 sm:left-1"
              >
                <span className="h-2 w-2 rounded-full bg-gradient-to-br from-violet-400 to-blue-400 shadow-[0_0_12px_rgba(139,92,246,0.85)]" />
              </span>

              <article className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/60 p-6 shadow-card backdrop-blur-xl sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="grid-pattern pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom_left,black,transparent_65%)]"
                />

                <div className="relative flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 font-mono text-[11px] text-violet-200">
                    <CalendarDays size={12} aria-hidden="true" />
                    {education.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1 text-[11px] font-medium text-emerald-300">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                    />
                    {education.status}
                  </span>
                </div>

                <div className="relative mt-6 flex items-start gap-4">
                  <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-300 sm:grid">
                    <GraduationCap size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                      Degree
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                      Bachelor of Technology
                    </h3>
                    <p className="text-gradient mt-1 text-base font-medium sm:text-[17px]">
                      Computer Science Engineering
                    </p>
                  </div>
                </div>

                <div className="relative mt-6 space-y-3 border-t border-white/[0.06] pt-6 text-sm">
                  <p className="flex items-start gap-2.5 text-slate-300">
                    <Building2
                      size={16}
                      className="mt-0.5 shrink-0 text-slate-500"
                      aria-hidden="true"
                    />
                    {education.institute}
                  </p>
                  <p className="flex items-start gap-2.5 text-slate-400">
                    <MapPin
                      size={16}
                      className="mt-0.5 shrink-0 text-slate-500"
                      aria-hidden="true"
                    />
                    {education.location}
                  </p>
                </div>

                <div className="relative mt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    Focus areas
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {education.focus.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-1.5 text-[13px] text-slate-300"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative mt-7 grid grid-cols-2 gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                  {education.milestones.map((milestone) => (
                    <div key={milestone.year}>
                      <p className="font-mono text-[11px] font-medium text-violet-300">
                        {milestone.year}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-400">
                        {milestone.label}
                      </p>
                    </div>
                  ))}
                </div>
              </article>

              <div className="relative mt-6 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="absolute -left-9 top-0.5 grid h-6 w-6 place-items-center rounded-full border border-white/10 bg-ink-950 sm:-left-11"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400/70" />
                </span>
                <p className="text-sm text-slate-400">
                  <span className="font-mono text-xs text-blue-300">Next</span>{" "}
                  — Graduating in 2028 and building toward a Full Stack MERN
                  Developer role.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
