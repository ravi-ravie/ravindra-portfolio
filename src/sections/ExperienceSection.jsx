import { Check } from "lucide-react";
import Container from "../components/Container";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { experience } from "../data/portfolioData";

export default function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 border-b border-line py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading index="02" eyebrow="Experience" title="Where I’ve" accent="worked." />
            <p className="mt-6 max-w-xs text-[12px] leading-6 text-muted">
              One focused internship, working inside an existing product team and codebase.
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            {experience.map((job, index) => (
              <Reveal key={job.id} delay={0.06 * index}>
                <article className="overflow-hidden rounded-xl border border-line bg-surface/65">
                  <div className="flex flex-col gap-5 border-b border-line p-6 sm:flex-row sm:items-start sm:justify-between sm:p-8">
                    <div className="flex items-start gap-4">
                      <span className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-line-strong bg-paper">
                        {job.logo ? (
                          <img
                            src={job.logo}
                            alt={`${job.company} logo`}
                            width="100"
                            height="100"
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <span className="grid h-full w-full place-items-center font-serif text-lg text-ink">
                            {job.initials}
                          </span>
                        )}
                      </span>
                      <div>
                        <h3 className="text-[17px] font-medium leading-6 text-ink">{job.role}</h3>
                        <p className="mt-1 text-[13px] text-muted">
                          {job.company} · {job.domain}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 sm:text-right">
                      <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-ink-soft">
                        {job.period}
                      </p>
                      <p className="mt-1 text-[11px] text-muted">{job.duration}</p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <p className="max-w-2xl text-[14px] leading-7 text-ink-soft">{job.summary}</p>

                    <ul className="mt-6 grid gap-x-8 gap-y-3.5 border-t border-line pt-6 sm:grid-cols-2">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <Check
                            size={14}
                            strokeWidth={1.9}
                            aria-hidden="true"
                            className="mt-1 shrink-0 text-accent"
                          />
                          <span className="text-[12.5px] leading-6 text-ink-soft">{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-5">
                      {job.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-line px-2.5 py-1 text-[10px] tracking-[0.03em] text-muted"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
