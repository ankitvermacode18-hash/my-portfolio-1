import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { siteConfig } from "../../data/portfolio";
import AvailabilityBadge from "../ui/AvailabilityBadge";
import { ButtonLink } from "../ui/Button";
import { GithubIcon } from "../ui/BrandIcons";
import CodeWindow from "../visuals/CodeWindow";

const stats = [
  { value: "3+", label: "Featured projects" },
  { value: "14", label: "Tools & technologies" },
  { value: "2024–28", label: "B.Tech CSE" },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;

    const interval = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % siteConfig.roles.length);
    }, 2800);

    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  const currentRole = siteConfig.roles[roleIndex];

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.09, delayChildren: 0.04 },
    },
  };

  const item = {
    hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-24 lg:pt-36"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 xl:gap-14">
          <motion.div
            variants={container}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            className="min-w-0"
          >
            <motion.div variants={item}>
              <AvailabilityBadge label={siteConfig.availability} />
            </motion.div>

            <motion.h1
              id="hero-heading"
              variants={item}
              className="mt-6 font-display text-[2.65rem] font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.05rem]"
            >
              Hi, I&apos;m
              <span className="text-gradient block pb-1">Ankit Verma</span>
            </motion.h1>

            <motion.div
              variants={item}
              className="mt-3 flex items-center gap-3 sm:mt-4"
            >
              <span
                aria-hidden="true"
                className="h-7 w-1 shrink-0 rounded-full bg-gradient-to-b from-violet-400 to-blue-500"
              />
              <span className="sr-only">
                Frontend Developer, React Developer, Full Stack Developer
              </span>
              <span
                aria-hidden="true"
                className="relative inline-flex h-9 items-center overflow-hidden"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={currentRole}
                    initial={{ opacity: 0, y: 14, filter: "blur(5px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -14, filter: "blur(5px)" }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="text-gradient inline-block font-display text-2xl font-semibold tracking-tight sm:text-[1.75rem]"
                  >
                    {currentRole}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-base leading-7 text-slate-400 sm:text-[1.05rem] sm:leading-8"
            >
              {siteConfig.description}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <ButtonLink
                href="#projects"
                size="lg"
                className="w-full sm:w-auto"
              >
                View My Projects
                <ArrowRight size={17} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href={siteConfig.resumePath}
                download
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Download size={17} aria-hidden="true" />
                Download Resume
              </ButtonLink>
              <ButtonLink
                href={siteConfig.github}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                <GithubIcon size={17} />
                GitHub Profile
              </ButtonLink>
            </motion.div>

            <motion.dl
              variants={item}
              className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/[0.08] pt-6 sm:gap-6"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse gap-1">
                  <dt className="text-[10px] font-medium uppercase leading-4 tracking-[0.12em] text-slate-500 sm:text-[11px]">
                    {stat.label}
                  </dt>
                  <dd className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          <div className="relative min-w-0">
            <CodeWindow />
          </div>
        </div>
      </div>
    </section>
  );
}
