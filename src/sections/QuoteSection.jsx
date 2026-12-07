import Container from "../components/Container";
import Reveal from "../components/Reveal";
import { quote } from "../data/portfolioData";

export default function QuoteSection() {
  return (
    <section className="border-b border-line py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <figure className="grid gap-8 rounded-xl border border-line bg-surface/65 p-7 sm:p-9 lg:grid-cols-12 lg:gap-10 lg:p-11">
            <div className="lg:col-span-3">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                {quote.eyebrow}
              </p>
              <span className="mt-4 block h-px w-9 bg-accent" aria-hidden="true" />
            </div>

            <blockquote className="lg:col-span-9">
              <p className="font-serif text-[1.75rem] italic leading-[1.28] tracking-[-0.005em] text-ink sm:text-[2.15rem] lg:text-[2.55rem]">
                “{quote.text}”
              </p>
              <figcaption className="mt-6 text-[10px] uppercase tracking-[0.17em] text-muted">
                {quote.attribution}
              </figcaption>
            </blockquote>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}
