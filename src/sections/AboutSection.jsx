import Container from "../components/Container";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { profile } from "../data/portfolioData";

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 border-b border-line bg-paper-2/55 py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading index="01" eyebrow="About" title="A little about" accent="me." />
            <p className="mt-6 max-w-xs text-[12px] leading-6 text-muted">
              A short introduction to the work I do and the things I care about.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
            <div className="space-y-5">
              {profile.about.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? "text-[17px] leading-8 text-ink sm:text-[19px] sm:leading-9"
                      : "text-[14px] leading-7 text-ink-soft sm:text-[15px] sm:leading-8"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line-strong/70 pt-7">
              {profile.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-[13px] leading-5 text-ink-soft">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-9 font-serif text-lg italic text-muted">
              — {profile.shortName}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
