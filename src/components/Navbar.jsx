import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import Container from "./Container";
import { getSocialIcon } from "./iconMap";
import { scrollToSection } from "../lib/scroll";
import { navigation, profile, siteConfig, socialLinks } from "../data/portfolioData";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleNavClick = (event, href) => {
    event.preventDefault();
    const wasMenuOpen = menuOpen;
    setMenuOpen(false);
    window.history.replaceState(null, "", href);

    // Let the mobile menu finish collapsing before measuring the target,
    // otherwise the section shifts upward underneath the scroll animation.
    if (wasMenuOpen) {
      window.setTimeout(() => scrollToSection(href.replace("#", "")), 300);
    } else {
      scrollToSection(href.replace("#", ""));
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line/85 bg-paper/90 backdrop-blur-md">
      <Container className="flex h-[72px] items-center justify-between gap-5">
        <a
          href="#top"
          onClick={(event) => handleNavClick(event, "#top")}
          className="group flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <span className="h-8 w-8 shrink-0 overflow-hidden rounded-full border border-line-strong bg-surface/60 transition-colors group-hover:border-ink/40">
            <img
              src={profile.image}
              alt=""
              width="400"
              height="400"
              loading="eager"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="font-serif text-[20px] leading-none tracking-[-0.01em] text-ink">
            {profile.name}
            <span className="text-accent">.</span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(event) => handleNavClick(event, item.href)}
              className="rounded-full px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.17em] text-ink-soft transition-colors duration-200 hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {siteConfig.resumeAvailable ? (
            <a
              href={siteConfig.resumeUrl}
              download={siteConfig.resumeFileName}
              className="group inline-flex min-h-10 items-center gap-2 rounded-md border border-ink bg-ink px-4 py-2 text-[11px] font-medium tracking-[0.04em] text-paper transition-colors duration-200 hover:border-ink-soft hover:bg-ink-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Download
                size={13}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-y-0.5"
              />
              Résumé
            </a>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="grid h-11 w-11 place-items-center rounded-md border border-line-strong text-ink transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </Container>

      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-paper lg:hidden"
          >
            <Container className="py-5">
              <nav aria-label="Mobile navigation" className="flex flex-col">
                {navigation.map((item, index) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(event) => handleNavClick(event, item.href)}
                    className="flex items-center justify-between border-b border-line/80 py-3.5 font-serif text-[26px] leading-none text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {item.label}
                    <span className="text-[10px] font-sans tracking-[0.16em] text-muted">
                      0{index + 1}
                    </span>
                  </a>
                ))}
              </nav>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                {siteConfig.resumeAvailable ? (
                  <a
                    href={siteConfig.resumeUrl}
                    download={siteConfig.resumeFileName}
                    className="inline-flex min-h-11 items-center gap-2 rounded-md border border-ink bg-ink px-4 py-2 text-[11px] font-medium text-paper transition-colors hover:bg-ink-soft"
                  >
                    <Download size={14} aria-hidden="true" />
                    Download résumé
                  </a>
                ) : null}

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
                        className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-ink-soft transition-colors hover:border-ink/35 hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        <Icon size={15} aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
