import { ArrowUp, Download } from "lucide-react";
import Container from "./Container";
import { getSocialIcon } from "./iconMap";
import { scrollToSection } from "../lib/scroll";
import { navigation, profile, siteConfig, socialLinks } from "../data/portfolioData";

export default function Footer() {
  const year = new Date().getFullYear();

  const handleNavClick = (event, href) => {
    event.preventDefault();
    scrollToSection(href.replace("#", ""));
    window.history.replaceState(null, "", href);
  };

  return (
    <footer className="bg-ink text-paper">
      <Container className="py-12 sm:py-14">
        <div className="flex flex-col gap-10 border-b border-paper/15 pb-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <a
              href="#top"
              onClick={(event) => handleNavClick(event, "#top")}
              className="font-serif text-[2rem] leading-none text-paper transition-colors hover:text-accent-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft"
            >
              {profile.name}
              <span className="text-accent-soft">.</span>
            </a>
            <p className="mt-3 max-w-xs text-[12px] leading-6 text-paper/55">
              Frontend developer building clear, responsive web applications with JavaScript and
              React.
            </p>
            <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-paper/60">
              {profile.location}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-10 gap-y-2.5 sm:grid-cols-3">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => handleNavClick(event, item.href)}
                className="w-fit text-[11px] text-paper/55 transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
              >
                {item.label}
              </a>
            ))}
            {siteConfig.resumeAvailable ? (
              <a
                href={siteConfig.resumeUrl}
                download={siteConfig.resumeFileName}
                className="inline-flex w-fit items-center gap-1.5 text-[11px] text-paper/55 transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
              >
                Résumé
                <Download size={11} aria-hidden="true" />
              </a>
            ) : null}
          </nav>

          <div className="flex items-center gap-2">
            {socialLinks.map((link) => {
              const Icon = getSocialIcon(link.icon);
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={link.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-paper/15 text-paper/65 transition-colors hover:border-paper/35 hover:bg-paper/10 hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
                >
                  <Icon size={15} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-[10px] text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>Designed &amp; built by {profile.name} · {year}</p>
          <div className="flex items-center gap-5">
            <span className="hidden sm:inline">Built with React, Vite and Tailwind CSS</span>
            <a
              href="#top"
              onClick={(event) => handleNavClick(event, "#top")}
              className="group inline-flex items-center gap-1.5 text-paper/60 transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
            >
              Back to top
              <ArrowUp
                size={12}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
