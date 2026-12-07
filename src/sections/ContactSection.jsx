import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
} from "lucide-react";
import Container from "../components/Container";
import ButtonLink from "../components/ButtonLink";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { getSocialIcon } from "../components/iconMap";
import { contactMethods, profile, siteConfig } from "../data/portfolioData";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = profile.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-line-strong/70 bg-surface/70">
            <div className="grid lg:grid-cols-12">
              <div className="border-b border-line p-7 sm:p-9 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-11">
                <SectionHeading
                  index="06"
                  eyebrow="Contact"
                  title="Have something"
                  accent="in mind?"
                />

                <p className="mt-5 max-w-sm text-[13px] leading-7 text-muted">
                  I’m interested in frontend opportunities and thoughtful product work. You can
                  reach me through the links below, or send a note directly.
                </p>

                <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-line bg-paper/60 px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-ink-soft">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {siteConfig.availabilityLabel}
                </div>
              </div>

              <div className="p-7 sm:p-9 lg:col-span-7 lg:p-11">
                <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
                  {contactMethods.map((method) => {
                    const Icon = getSocialIcon(method.icon);
                    const isExternal = method.href.startsWith("http");

                    return (
                      <a
                        key={method.label}
                        href={method.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className={`group flex min-w-0 bg-surface p-4 transition-colors hover:bg-paper-2/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent ${
                          method.wide
                            ? "flex-row items-center gap-4 sm:col-span-2"
                            : "flex-col gap-3"
                        }`}
                      >
                        <span className={`flex items-center ${method.wide ? "" : "justify-between"}`}>
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line-strong bg-paper/70 text-ink-soft">
                            <Icon size={14} aria-hidden="true" />
                          </span>
                          {!method.wide ? (
                            <ArrowUpRight
                              size={13}
                              aria-hidden="true"
                              className="text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          ) : null}
                        </span>
                        <span className={method.wide ? "min-w-0 flex-1" : "min-w-0"}>
                          <span className="block text-[9px] uppercase tracking-[0.17em] text-muted">
                            {method.label}
                          </span>
                          <span className="mt-1 block truncate text-[12px] text-ink-soft">
                            {method.value}
                          </span>
                        </span>
                        {method.wide ? (
                          <ArrowUpRight
                            size={13}
                            aria-hidden="true"
                            className="shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        ) : null}
                      </a>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <ButtonLink href={`mailto:${profile.email}`} icon={Mail}>
                    Send an email
                  </ButtonLink>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-line-strong bg-transparent px-4 py-2.5 text-[12px] font-medium text-ink transition-colors hover:border-ink/35 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {copied ? (
                      <Check size={14} aria-hidden="true" className="text-accent" />
                    ) : (
                      <Copy size={14} aria-hidden="true" />
                    )}
                    {copied ? "Copied" : "Copy email"}
                  </button>

                  {siteConfig.resumeAvailable ? (
                    <a
                      href={siteConfig.resumeUrl}
                      download={siteConfig.resumeFileName}
                      className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-transparent px-3 py-2.5 text-[12px] font-medium text-ink-soft transition-colors hover:border-line-strong hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <Download
                        size={14}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-y-0.5"
                      />
                      Download résumé
                    </a>
                  ) : null}
                </div>

                <p className="mt-3 min-h-5 text-[11px] text-muted" aria-live="polite">
                  {copied ? "Email address copied to your clipboard." : ""}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
