"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Pauses decorative CSS animations (.glass-float*, .marquee-track, .gold-shine)
 * whenever they leave the viewport so mobile/laptop GPUs stay idle offscreen.
 */
export default function OffscreenAnimationPauser() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const selector =
      ".glass-panel, .glass-panel-strong, .glass-hero, .glass-banner, .marquee-track, .gold-shine";
    const elements = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
        }
      },
      { rootMargin: "120px 0px" }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
