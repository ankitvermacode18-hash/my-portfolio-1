import { ArrowUpRight } from "lucide-react";
import { projects, siteConfig } from "../../data/portfolio";
import ProjectCard from "../projects/ProjectCard";
import { ButtonLink } from "../ui/Button";
import { GithubIcon } from "../ui/BrandIcons";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Projects() {
  const [featuredProject, ...otherProjects] = projects;

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="section-shell"
    >
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="03 — Projects"
            title="Featured Projects"
            titleId="projects-title"
            copy="A selection of projects where I've turned ideas into working products — from AI-powered platforms to a complete full-stack academic system."
          />
        </Reveal>

        <div className="mt-10 space-y-5 lg:mt-14">
          <Reveal>
            <ProjectCard project={featuredProject} />
          </Reveal>

          <div className="grid gap-5 lg:grid-cols-2">
            {otherProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.08} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1} className="mt-10 flex flex-col items-center gap-3">
          <ButtonLink
            href={siteConfig.github}
            variant="secondary"
            aria-label="Explore more projects on GitHub"
          >
            <GithubIcon size={16} />
            Explore more on GitHub
            <ArrowUpRight size={15} aria-hidden="true" />
          </ButtonLink>
          <p className="text-center text-xs text-slate-500">
            Project repositories, experiments, and learning work live on GitHub.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
