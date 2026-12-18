import { ArrowUp, ArrowUpRight, Code2 } from "lucide-react";
import { navLinks, profiles, siteConfig } from "../../data/portfolio";
import Brand from "../ui/Brand";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";

const socials = [
  { name: "GitHub", href: siteConfig.github, icon: GithubIcon },
  { name: "LinkedIn", href: siteConfig.linkedin, icon: LinkedinIcon },
  { name: "LeetCode", href: siteConfig.leetcode, icon: Code2 },
];

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-ink-950/60">
      <div className="container-shell py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Brand />
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">
              B.Tech Computer Science student and aspiring Full Stack MERN
              developer, building practical products for the web.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {socials.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${social.name} profile`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-colors hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-violet-200"
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400">
              Navigate
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-slate-500 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400">
              Elsewhere
            </h2>
            <ul className="mt-4 space-y-2.5">
              {profiles.map((profile) => (
                <li key={profile.name}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-1.5 text-sm text-slate-500 transition-colors hover:text-white"
                  >
                    {profile.name}
                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            © {currentYear} Ankit Verma. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
            <span>Built with React, Vite &amp; Tailwind CSS</span>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-white"
            >
              Back to top
              <ArrowUp size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
