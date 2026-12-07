import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Download, Mail } from "lucide-react";
import Container from "../components/Container";
import ButtonLink from "../components/ButtonLink";
import { scrollToSection } from "../lib/scroll";
import { profile, siteConfig } from "../data/portfolioData";

const glanceRows = [
  { label: "Availability", value: siteConfig.availabilityLabel, live: true },
  { label: "Location", value: profile.location },
  { label: "Focus", value: profile.focus },
  { label: "Experience", value: "Medorax · 3 months" },
  { label: "Education", value: "BCA · Canara College" },
];

const stripItems = [
  { label: "Based in", value: "Mangalore, India" },
  { label: "Focus", value: "Frontend & React" },
  { label: "Status", value: "Open to work", live: true },
];

export default function HeroSection() {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section id="top" className="border-b border-line">
      <Container className="pt-12 sm:pt-16 lg:pt-20">
        <div className="grid gap-12 pb-14 lg:grid-cols-12 lg:gap-10 lg:pb-20">
          <div className="lg:col-span-7">
            <motion.div
              {...fadeUp(0.02)}
              className="flex flex-wrap items-center gap-x-3 gap-y-2"
            >
              {siteConfig.availability ? (
                <>
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-25" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-ink-soft">
                    {siteConfig.availabilityLabel}
                  </span>
                  <span className="hidden h-px w-8 bg-line-strong sm:block" aria-hidden="true" />
                </>
              ) : null}
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted">
                {profile.location}
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.08)}
              className="mt-7 font-serif text-[clamp(2.75rem,7.7vw,5.4rem)] leading-[0.94] tracking-[-0.03em] text-ink"
            >
              Ravindra Singh<span className="text-accent">.</span>
            </motion.h1>

            <motion.div {...fadeUp(0.14)} className="mt-5 flex items-center gap-3">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              <p className="font-serif text-xl italic leading-none text-ink-soft sm:text-2xl">
                {profile.role}
              </p>
            </motion.div>

            <motion.p
              {...fadeUp(0.2)}
              className="mt-6 max-w-xl text-[15px] leading-7 text-ink-soft sm:text-[16px] sm:leading-8"
            >
              {profile.heroDescription}
            </motion.p>

            <motion.div {...fadeUp(0.26)} className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="#work" icon={ArrowDownRight}>
                View selected work
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary" icon={Mail}>
                Get in touch
              </ButtonLink>
            </motion.div>

            <motion.div
              {...fadeUp(0.32)}
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[11px] text-muted"
            >
              {siteConfig.resumeAvailable ? (
                <a
                  href={siteConfig.resumeUrl}
                  download={siteConfig.resumeFileName}
                  className="inline-flex items-center gap-1.5 text-ink-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
                >
                  <Download size={13} aria-hidden="true" />
                  Download résumé
                </a>
              ) : null}
              <span className="hidden h-3 w-px bg-line-strong sm:block" aria-hidden="true" />
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
              >
                {profile.email}
              </a>
              <span className="hidden h-3 w-px bg-line-strong sm:block" aria-hidden="true" />
              <span>{profile.phone}</span>
            </motion.div>
          </div>

          <motion.aside
            {...fadeUp(0.2)}
            className="lg:col-span-5 lg:pl-4 xl:pl-10"
            aria-label="Profile at a glance"
          >
            <div className="rounded-xl border border-line-strong/70 bg-surface/60 p-1.5">
              <div className="rounded-lg border border-line/80 bg-surface/70 p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                    At a glance
                  </span>
                  <span className="font-serif text-sm italic text-accent" aria-hidden="true">
                    {profile.initials}.
                  </span>
                </div>

                <dl className="divide-y divide-line/80">
                  {glanceRows.map((row) => (
                    <div key={row.label} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3.5">
                      <dt className="text-[10px] uppercase tracking-[0.15em] text-muted">
                        {row.label}
                      </dt>
                      <dd className="flex items-center gap-2 text-[13px] leading-5 text-ink-soft">
                        {row.live ? (
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                        ) : null}
                        <span>{row.value}</span>
                      </dd>
                    </div>
                  ))}
                  <div className="grid grid-cols-[6.5rem_1fr] gap-3 py-3.5">
                    <dt className="text-[10px] uppercase tracking-[0.15em] text-muted">Email</dt>
                    <dd>
                      <a
                        href={`mailto:${profile.email}`}
                        className="break-all text-[13px] leading-5 text-ink-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
                      >
                        {profile.email}
                      </a>
                    </dd>
                  </div>
                </dl>

                <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
                  {siteConfig.resumeAvailable ? (
                    <a
                      href={siteConfig.resumeUrl}
                      download={siteConfig.resumeFileName}
                      className="group inline-flex items-center gap-1.5 text-[11px] font-medium text-ink transition-colors hover:text-accent"
                    >
                      Download résumé
                      <ArrowUpRight
                        size={13}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  ) : (
                    <span />
                  )}
                  <span className="text-[10px] uppercase tracking-[0.15em] text-muted">
                    IST · UTC+5:30
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-4 px-1 text-[11px] leading-5 text-muted">
              {profile.heroSecondary}
            </p>
          </motion.aside>
        </div>
      </Container>

      <div className="border-t border-line bg-paper-2/50">
        <Container>
          <div className="grid grid-cols-2 gap-px bg-line/80 sm:grid-cols-4">
            <a
              href="#about"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection("about");
                window.history.replaceState(null, "", "#about");
              }}
              className="group flex items-center gap-2 bg-paper-2/60 px-4 py-4 text-[10px] font-medium uppercase tracking-[0.16em] text-ink-soft transition-colors hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
            >
              Scroll to explore
              <ArrowDown
                size={13}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-y-0.5"
              />
            </a>
            {stripItems.map((item) => (
              <div key={item.label} className="bg-paper-2/60 px-4 py-4">
                <p className="text-[9px] uppercase tracking-[0.17em] text-muted">{item.label}</p>
                <p className="mt-1 flex items-center gap-2 text-[11px] text-ink-soft">
                  {item.live ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  ) : null}
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
