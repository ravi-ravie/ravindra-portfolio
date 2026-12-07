export function getScrollBehavior() {
  if (typeof window === "undefined") return "auto";
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

export function scrollToSection(id, options = {}) {
  if (typeof window === "undefined") return;

  const { duration = 1.05 } = options;

  if (id === "top") {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration });
    } else {
      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
    }
    return;
  }

  const element = document.getElementById(id);
  if (!element) return;

  if (window.__lenis) {
    // Lenis already honours the section's CSS scroll-margin-top, which keeps
    // headings clear of the sticky header.
    window.__lenis.scrollTo(element, { duration });
    return;
  }

  const scrollMargin = Number.parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
  const top = element.getBoundingClientRect().top + window.scrollY - scrollMargin;
  window.scrollTo({ top, behavior: getScrollBehavior() });
}
