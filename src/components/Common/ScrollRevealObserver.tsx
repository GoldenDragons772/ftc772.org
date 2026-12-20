"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Centralized fluid scroll-reveal observer across every route.
 * Uses GPU-friendly transform/opacity reveals and honours prefers-reduced-motion.
 */
export default function ScrollRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal-up, .reveal-stagger"));
    if (els.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const revealIfVisible = (el: HTMLElement) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 80) {
        el.classList.add("in-view");
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );

    // Reveal above-the-fold / already-passed items immediately, observe the rest
    els.forEach((el) => {
      if (!el.classList.contains("in-view") && !revealIfVisible(el)) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
