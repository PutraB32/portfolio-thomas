import { useEffect } from "react";

export default function usePointerSpotlight() {
  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    if (!canHover.matches || reducedMotion.matches) return undefined;

    function handlePointerMove(event) {
      if (event.pointerType !== "mouse") return;

      const target =
        event.target instanceof Element
          ? event.target.closest("[data-spotlight]")
          : null;
      if (!target) return;

      const bounds = target.getBoundingClientRect();
      target.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
      target.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
      target.dataset.spotlightActive = "true";
    }

    function handlePointerOut(event) {
      const target =
        event.target instanceof Element
          ? event.target.closest("[data-spotlight]")
          : null;
      if (target && !target.contains(event.relatedTarget)) {
        target.dataset.spotlightActive = "false";
      }
    }

    document.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("pointerout", handlePointerOut);

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerout", handlePointerOut);
    };
  }, []);
}
