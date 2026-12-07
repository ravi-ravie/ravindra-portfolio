import Container from "../components/Container";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import SkillGroup from "../components/SkillGroup";
import { additionalExperience, skillGroups } from "../data/portfolioData";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 border-b border-line bg-paper-2/55 py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading
              index="04"
              eyebrow="Toolkit"
              title="Technologies I"
              accent="work with."
            />
            <p className="mt-6 max-w-xs text-[12px] leading-6 text-muted">
              A practical toolkit, grouped by how I use it. No ratings, no percentages — just
              tools I can work with.
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:gap-x-14">
              {skillGroups.map((group, index) => (
                <Reveal key={group.title} delay={0.045 * index}>
                  <SkillGroup group={group} index={index} />
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.18}>
              <p className="mt-10 border-t border-line-strong/70 pt-5 text-[11px] leading-6 text-muted">
                <span className="font-medium text-ink-soft">Additional experience:</span>{" "}
                {additionalExperience}
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
