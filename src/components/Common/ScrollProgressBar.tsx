"use client";

import { useEffect, useRef } from "react";

/**
 * GPU-composited scroll progress bar driven by transform: scaleX() inside rAF
 * for zero layout thrash and silky 60/120fps tracking.
 */
export default function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const bar = barRef.current;
      if (!bar) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed top-0 left-0 w-full h-[3px] z-[9999] bg-white/[0.06]">
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#FFBA24] via-[#FFD876] to-[#FFBA24]"
        style={{
          transform: "scaleX(0)",
          boxShadow: "0 0 12px rgba(255, 186, 36, 0.7)",
        }}
      />
    </div>
  );
}
