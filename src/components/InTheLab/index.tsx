"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const BASE_WORD = "spike";
const SCRAMBLE_CHARS = ["$", "!", "#", "@"];

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export default function InTheLab() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const blackoutRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [scrambled, setScrambled] = useState<string>(BASE_WORD);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Pause animations when offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.02 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Scroll-linked fade-to-black backdrop veil (fades in entering section, eases out exiting)
  useEffect(() => {
    if (!mounted) return;
    const el = sectionRef.current;
    const veil = blackoutRef.current;
    if (!el || !veil) return;

    let raf = 0;

    const updateBlackout = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      // Smooth fade-in as the section scrolls into the viewport,
      // peak pitch black while centered, smooth ease-out as it exits top or bottom.
      const enterProgress = smoothstep(vh * 1.05, vh * 0.25, r.top);
      const exitProgress = smoothstep(-r.height * 0.05, vh * 0.72, r.bottom);
      const strength = Math.min(enterProgress, exitProgress) * 0.96;

      veil.style.opacity = strength.toFixed(3);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(updateBlackout);
    };

    updateBlackout();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [mounted]);

  // Brief character scramble using $, !, #, @ while keeping "spike" prominent
  useEffect(() => {
    if (!inView) {
      setScrambled(BASE_WORD);
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setScrambled(BASE_WORD);
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    let cancelled = false;

    const tick = () => {
      if (cancelled) return;
      const roll = Math.random();

      if (roll < 0.56) {
        // Majority of the time keep clean "spike" so it stays dominant and readable
        setScrambled(BASE_WORD);
        timeoutId = setTimeout(tick, 140 + Math.random() * 190);
      } else {
        // Corrupt 1 (occasionally 2) characters into $, !, #, or @ for a crisp glitch burst
        const chars = BASE_WORD.split("");
        const corruptCount = Math.random() < 0.28 ? 2 : 1;
        for (let k = 0; k < corruptCount; k++) {
          const idx = Math.floor(Math.random() * chars.length);
          chars[idx] = SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
        setScrambled(chars.join(""));
        timeoutId = setTimeout(tick, 65 + Math.random() * 55);
      }
    };

    tick();
    return () => {
      cancelled = true;
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [inView]);

  return (
    <>
      {/* Full-viewport blackout layer portaled above AnimatedBackground (-z-10) and below content (z-10) */}
      {mounted &&
        createPortal(
          <div
            ref={blackoutRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 bg-black will-change-[opacity]"
            style={{ opacity: 0 }}
          />,
          document.body
        )}

      <section
        ref={sectionRef}
        aria-labelledby="in-the-lab-heading"
        className={`relative w-full min-h-[82svh] md:min-h-[90svh] flex items-center py-24 md:py-32 overflow-x-clip ${
          inView ? "" : "is-offscreen"
        }`}
      >
        {/* Soft eased vertical fade at top & bottom (no hard borders) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-transparent to-black/30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-transparent to-black/30"
        />

        {/* Subtle full-width background grid texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_32%,transparent_80%)]"
        />

        <div className="container relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left-aligned Hero Title & Teaser Copy */}
            <div className="lg:col-span-7 text-left">
              <h2
                id="in-the-lab-heading"
                aria-label="In the lab: SPIKE"
                className="lowercase leading-[1.02] tracking-[0.06em] overflow-visible pr-2"
                style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
              >
                <span className="block text-[clamp(2.2rem,6vw,4.5rem)] text-white">
                  in the lab:
                </span>
                <span
                  aria-hidden="true"
                  data-text={scrambled}
                  className="glitch-spike-wrap glitch-spike-text mt-2 block text-[clamp(3.1rem,9.2vw,6.8rem)] select-none"
                >
                  {scrambled}
                </span>
              </h2>
              <p className="mt-6 max-w-2xl text-balance text-base sm:text-lg leading-relaxed text-white/75">
                Prepare for speed. SPIKE releases in January to the public.
              </p>
            </div>

            {/* Right: Grid Rounded Square with Faint Pure-Black Silhouette & Floating Glitchy "?" */}
            <div className="lg:col-span-5 flex justify-start lg:justify-end">
              <div
                className="spike-vault group relative w-full max-w-[460px] aspect-square rounded-[34px] border border-white/15 bg-[#0a0a0a]/92 overflow-hidden flex items-center justify-center shadow-[0_28px_70px_-10px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.16)] transition-[border-color,box-shadow] duration-200 ease-out hover:border-[#FFBA24]/50"
                aria-label="Classified silhouette of our upcoming robot, Spike"
              >
                {/* Inner square grid matching DragonPather redacted tile */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_at_center,black_52%,transparent_92%)]"
                />

                {/* Subtle muted backlight behind the pure-black shadow so ONLY the outer silhouette reads */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_52%,rgba(255,216,130,0.22)_0%,rgba(255,186,36,0.09)_36%,rgba(0,0,0,0)_70%)]"
                />

                {/* Faint pure-black robot silhouette (RGB baked to #000000 — zero internal detail exists) */}
                <img
                  src="/images/robots/spike-silhouette.png"
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="pointer-events-none relative z-[2] w-[88%] max-w-[410px] h-auto select-none opacity-65"
                />

                {/* Extra dark veil over silhouette so it stays a faint shadow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[3] bg-black/30"
                />

                {/* Large glitchy "?" matching DragonPather REDACTED (static position, no floating) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
                >
                  <span
                    className="glitch-spike-qmark text-[clamp(7rem,16vw,11.5rem)] leading-none select-none"
                    style={{ fontFamily: '"Supercharge", "Supercharge Expand", sans-serif' }}
                  >
                    ?
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
