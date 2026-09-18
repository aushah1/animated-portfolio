// useViewTransition.js
import gsap from "../libs/gsap";
import { useCallback } from "react";

const STRIP_COUNT = 12;

const createStrips = () => {
  if (typeof document === "undefined") return null;

  const overlay = document.createElement("div");
  overlay.id = "page-transition-overlay";
  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 9999;
    display: flex;
    pointer-events: none;
  `;

  for (let i = 0; i < STRIP_COUNT; i++) {
    const strip = document.createElement("div");
    strip.style.cssText = `
      flex: 1;
      height: 100%;
      background-color: #262626;
      transform: scaleY(0);
      transform-origin: bottom;
    `;
    overlay.appendChild(strip);
  }

  document.body.appendChild(overlay);
  return overlay;
};

const removeOverlay = () => {
  if (typeof document === "undefined") return;
  const el = document.getElementById("page-transition-overlay");
  if (el) el.remove();
};

const useViewTransition = () => {
  const transitionTo = useCallback((onCovered) => {
    const overlay = createStrips();

    if (!overlay) {
      onCovered?.();
      return;
    }

    const strips = Array.from(overlay.children);

    gsap.to(strips, {
      scaleY: 1,
      duration: 0.58,
      ease: "power3.inOut",
      stagger: { each: 0.06, from: "end" },
      onComplete: () => {
        onCovered?.();

        gsap.to(strips, {
          scaleY: 0,
          duration: 0.7,
          ease: "power3.inOut",
          delay: 0.12,
          stagger: { each: 0.06, from: "start" },
          onComplete: removeOverlay,
        });
      },
    });
  }, []);

  return { transitionTo };
};

export default useViewTransition;
