import { ArrowUpRight } from "lucide-react";
import Container from "../components/Container";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { GithubIcon } from "../components/socialIcons";
import { projects, socialLinks } from "../data/portfolioData";

function MoreProjectsCard() {
  const githubUrl = socialLinks.find((link) => link.icon === "github")?.href;

  return (
    <article className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-xl border border-dashed border-line-strong bg-paper-2/35 p-8 text-center transition-colors duration-300 hover:border-ink/25 hover:bg-paper-2/55">
      <span className="grid h-12 w-12 place-items-center rounded-full border border-line-strong bg-surface text-ink-soft">
        <GithubIcon size={19} />
      </span>
      <h3 className="mt-5 font-serif text-[1.8rem] leading-none text-ink">
        More on GitHub<span className="text-accent">.</span>
      </h3>
      <p className="mt-3 max-w-[17rem] text-[12px] leading-6 text-muted">
        Smaller experiments, works in progress and the code behind these projects.
      </p>
      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-5 inline-flex items-center gap-1.5 text-[11px] font-medium text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Browse repositories
        <ArrowUpRight
          size={13}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </a>
    </article>
  );
}

export default function WorkSection() {
  const [featuredProject, ...otherProjects] = projects;

  return (
    <section id="work" className="scroll-mt-24 border-b border-line py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading index="03" eyebrow="Selected work" title="Things I’ve" accent="built." />
          </Reveal>
          <Reveal delay={0.08} className="max-w-md">
            <p className="text-[13px] leading-7 text-muted">
              Independent projects exploring finance, commerce, discovery and everyday
              productivity. Each one is live and built to be used, not just displayed.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 space-y-5 sm:mt-12 sm:space-y-6">
          <Reveal>
            <ProjectCard project={featuredProject} />
          </Reveal>

          <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
            {otherProjects.map((project, index) => (
              <Reveal key={project.id} delay={0.05 * (index + 1)} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
            <Reveal delay={0.2} className="h-full">
              <MoreProjectsCard />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
