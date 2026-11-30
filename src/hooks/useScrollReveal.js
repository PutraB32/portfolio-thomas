import { useLayoutEffect } from "react";

export default function useScrollReveal() {
  useLayoutEffect(() => {
    const elements = document.querySelectorAll(
      "[data-reveal], [data-reveal-item]",
    );
    document.documentElement.classList.add("reveal-ready");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const siblingIndexes = new Map();
    document.querySelectorAll("[data-reveal-item]").forEach((element) => {
      const parent = element.parentElement;
      const index = siblingIndexes.get(parent) ?? 0;
      siblingIndexes.set(parent, index + 1);
      element.style.setProperty(
        "--reveal-delay",
        `${Math.min(index * 65, 325)}ms`,
      );
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.hasAttribute("data-reveal-item")) {
              function clearStagger(event) {
                if (
                  event.target === entry.target &&
                  event.propertyName === "opacity"
                ) {
                  entry.target.style.removeProperty("--reveal-delay");
                  entry.target.removeEventListener(
                    "transitionend",
                    clearStagger,
                  );
                }
              }

              entry.target.addEventListener("transitionend", clearStagger);
            }
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}
