import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./socialIcons";

function getDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function BrowserBar({ url, compact = false }) {
  return (
    <div
      className={`flex items-center gap-2 border-b border-line/90 bg-[#f6f5ef] px-3 ${
        compact ? "py-2" : "py-2.5"
      }`}
      aria-hidden="true"
    >
      <span className="flex items-center gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-[#d6d4c9]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#d6d4c9]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#d6d4c9]" />
      </span>
      <span className="mx-auto flex min-w-0 items-center gap-1 rounded-sm border border-line/80 bg-paper/70 px-2.5 py-0.5 text-[8px] tracking-[0.04em] text-muted">
        <span className="h-1 w-1 rounded-full bg-accent/70" />
        <span className="truncate">{getDomain(url)}</span>
      </span>
    </div>
  );
}

function ProjectPreview({ project, featured }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = project.image && !imageFailed;

  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      title={`Open ${project.title}`}
      className="group/preview block overflow-hidden rounded-md border border-line-strong/60 bg-surface focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
    >
      <span className="sr-only">
        Open {project.title} live project at {getDomain(project.liveUrl)} (opens in a new tab)
      </span>
      <BrowserBar url={project.liveUrl} compact={!featured} />
      <div
        className={`relative overflow-hidden bg-[#efeee7] ${
          featured ? "aspect-[16/11]" : "aspect-[16/10]"
        }`}
      >
        <div
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          aria-hidden="true"
        >
          <span className="font-serif text-4xl text-ink/15">{project.number}</span>
          <p className="mt-3 font-serif text-2xl text-ink">{project.title}</p>
          <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-muted">
            {project.category}
          </p>
        </div>

        {showImage ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            width="1140"
            height="838"
            loading={featured ? "eager" : "lazy"}
            decoding="async"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.015]"
          />
        ) : null}

        <span
          className="pointer-events-none absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full border border-paper/25 bg-ink/85 text-paper opacity-0 transition-opacity duration-200 group-hover/preview:opacity-100 group-focus-visible/preview:opacity-100"
          aria-hidden="true"
        >
          <ArrowUpRight size={14} />
        </span>
      </div>
    </a>
  );
}

export default function ProjectCard({ project }) {
  const { featured } = project;

  return (
    <article
      className={`group overflow-hidden rounded-xl border border-line bg-surface/70 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-ink/25 ${
        featured ? "grid lg:grid-cols-2" : "flex h-full flex-col"
      }`}
    >
      <div className={`bg-paper-2/75 ${featured ? "p-4 sm:p-6 lg:p-7" : "p-3 sm:p-4"}`}>
        <ProjectPreview project={project} featured={featured} />
      </div>

      <div
        className={`flex flex-1 flex-col ${
          featured ? "p-6 sm:p-8 lg:p-9" : "p-5 sm:p-6"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <p className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
            <span className="tabular-nums text-accent">{project.number}</span>
            <span className="h-px w-3 bg-line-strong" aria-hidden="true" />
            {project.category}
          </p>
          {featured ? (
            <span className="rounded-full border border-line-strong bg-paper px-2.5 py-1 text-[8px] font-medium uppercase tracking-[0.16em] text-ink-soft">
              Featured
            </span>
          ) : null}
        </div>

        <h3
          className={`mt-4 font-serif leading-none tracking-[-0.015em] text-ink ${
            featured ? "text-[2.4rem] sm:text-[3rem]" : "text-[2rem]"
          }`}
        >
          {project.title}
          <span className="text-accent">.</span>
        </h3>

        <p
          className={`mt-3 text-[13px] leading-6 text-muted ${
            featured ? "max-w-md sm:text-[14px] sm:leading-7" : "min-h-[4.5rem]"
          }`}
        >
          {project.description}
        </p>

        {featured ? (
          <ul className="mt-6 grid gap-x-5 gap-y-2.5 border-t border-line pt-5 sm:grid-cols-2">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2 text-[11px] leading-5 text-ink-soft">
                <span
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                {highlight}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-line px-2.5 py-1 text-[9.5px] tracking-[0.02em] text-muted"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live project (opens in a new tab)`}
              className="group/link inline-flex items-center gap-1.5 text-[11px] font-medium text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Live project
              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
              />
            </a>
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code on GitHub (opens in a new tab)`}
              className="group/link inline-flex items-center gap-1.5 text-[11px] text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <GithubIcon size={13} />
              Source code
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
