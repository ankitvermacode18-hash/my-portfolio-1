import { ArrowUpRight } from "lucide-react";
import { profiles } from "../../data/portfolio";
import { accents } from "../../utils/accents";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function CodingProfiles() {
  return (
    <section
      id="profiles"
      aria-labelledby="profiles-title"
      className="section-shell pt-0 lg:pt-0"
    >
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="05 — Profiles"
            title="Coding Profiles"
            titleId="profiles-title"
            copy="Follow my journey across GitHub, LinkedIn, and LeetCode — where I share projects, connect professionally, and practice problem solving."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-14">
          {profiles.map((profile, index) => {
            const Icon = profile.icon;
            const accent = accents[profile.accent];

            return (
              <Reveal
                key={profile.name}
                delay={index * 0.08}
                className="h-full"
              >
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${profile.name} profile — ${profile.handle} (opens in a new tab)`}
                  className={[
                    "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.04]",
                    accent.hoverBorder,
                  ].join(" ")}
                >
                  <div
                    aria-hidden="true"
                    className={[
                      "pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-100",
                      accent.glow,
                    ].join(" ")}
                  />

                  <div className="relative flex items-start justify-between gap-3">
                    <span
                      className={[
                        "grid h-12 w-12 place-items-center rounded-2xl border",
                        accent.icon,
                      ].join(" ")}
                    >
                      <Icon size={21} />
                    </span>
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-white/[0.07] bg-white/[0.03] text-slate-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-violet-400/30 group-hover:bg-violet-500/10 group-hover:text-violet-200">
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="relative mt-5 font-display text-lg font-semibold text-white">
                    {profile.name}
                  </h3>
                  <p className="relative mt-1 font-mono text-[11px] text-slate-500">
                    {profile.handle}
                  </p>
                  <p className="relative mt-3 text-sm leading-6 text-slate-400">
                    {profile.description}
                  </p>

                  <span className="relative mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-medium text-slate-400 transition-colors group-hover:text-violet-200">
                    View profile
                    <span aria-hidden="true">→</span>
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
