import Container from "../components/Container";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { education } from "../data/portfolioData";

export default function EducationSection() {
  return (
    <section id="education" className="scroll-mt-24 border-b border-line py-16 sm:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading index="05" eyebrow="Education" title="Academic" accent="background." />
          </Reveal>

          <div className="lg:col-span-8">
            {education.map((entry, index) => (
              <Reveal key={entry.degree} delay={0.05 * index}>
                <div className="flex flex-col justify-between gap-5 rounded-xl border border-line bg-surface/55 p-6 sm:flex-row sm:items-center sm:p-7">
                  <div className="border-l-2 border-accent pl-5">
                    <h3 className="font-serif text-[1.65rem] leading-none text-ink">
                      {entry.degree}
                    </h3>
                    <p className="mt-2 text-[12px] text-muted">
                      {entry.institution} · {entry.location}
                    </p>
                  </div>
                  <div className="shrink-0 sm:text-right">
                    <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-ink-soft">
                      {entry.period}
                    </p>
                    <p className="mt-1 text-[11px] text-muted">{entry.status}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
