import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "../../data/portfolio";
import useActiveSection from "../../hooks/useActiveSection";
import Brand from "../ui/Brand";
import { buttonClasses } from "../../utils/buttonStyles";

const sectionIds = navLinks.map(({ id }) => id);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleNavClick = (event, id) => {
    const isModifiedClick =
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0;

    closeMenu();

    if (isModifiedClick) return;

    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();

    const top =
      id === "home"
        ? 0
        : target.getBoundingClientRect().top + window.scrollY - 104;

    window.scrollTo({
      top,
      behavior: reduceMotion ? "auto" : "smooth",
    });
    window.history.pushState(null, "", `#${id}`);
  };

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || menuOpen
          ? "border-b border-white/[0.06] bg-ink-950/85 backdrop-blur-xl"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="container-shell flex h-20 items-center justify-between gap-3">
        <Brand />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center rounded-full border border-white/[0.07] bg-white/[0.025] p-1.5 backdrop-blur-md lg:flex"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;

            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(event) => handleNavClick(event, link.id)}
                aria-current={isActive ? "location" : undefined}
                className={[
                  "relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-200",
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-white",
                ].join(" ")}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.07]"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                  />
                ) : null}
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex">
            <a
              href={siteConfig.resumePath}
              download
              className={buttonClasses({ size: "sm" })}
            >
              <Download size={15} aria-hidden="true" />
              Resume
            </a>
          </span>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white lg:hidden"
          >
            {menuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={[
          "grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden",
          menuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0",
        ].join(" ")}
      >
        <div className="min-h-0 overflow-hidden">
          <nav
            aria-label="Mobile navigation"
            className="container-shell flex flex-col gap-1 border-t border-white/[0.06] py-4"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(event) => handleNavClick(event, link.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={[
                    "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-white/[0.06] text-white"
                      : "text-slate-400 hover:bg-white/[0.04] hover:text-white",
                  ].join(" ")}
                >
                  {link.label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-violet-400"
                    />
                  ) : null}
                </a>
              );
            })}

            <a
              href={siteConfig.resumePath}
              download
              onClick={closeMenu}
              className={buttonClasses({ className: "mt-2 w-full" })}
            >
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
