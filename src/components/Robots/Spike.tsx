"use client";

import { useEffect, useRef, useState } from "react";
import RobotInfoBox from "./RobotInfoBox";

const BASE_WORD = "spike";
const SCRAMBLE_CHARS = ["$", "!", "#", "@"];

const Spike = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(true);
  const [scrambled, setScrambled] = useState<string>(BASE_WORD);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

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
      if (Math.random() < 0.56) {
        setScrambled(BASE_WORD);
        timeoutId = setTimeout(tick, 140 + Math.random() * 190);
      } else {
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

  const quickFacts = [
    { label: "Name", value: "SPIKE" },
    { label: "Status", value: "Forging" },
    { label: "Season", value: "2026-27 BIOBUZZ" },
    { label: "Drive", value: "Custom - Speed" },
  ];

  const abilities = [
    "Can turn the corner faster than you can blink!",
    "Lightning fast shooting",
    "Named after a My Little Pony character!",
  ];

  return (
    <section
      id="spike"
      ref={sectionRef}
      aria-labelledby="spike-robot-heading"
      className={`relative overflow-x-clip pt-12 md:pt-16 lg:pt-20 ${
        inView ? "" : "is-offscreen"
      }`}
    >
      <div className="container relative z-10">
        <div className="border-b border-white/10 pb-14 md:pb-20 lg:pb-24">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-2 lg:items-start lg:gap-x-12 lg:gap-y-6 xl:gap-x-14">
            {/* Title + Description */}
            <div className="order-1 min-w-0 lg:col-start-1 lg:row-start-1 [&_p]:max-w-[60ch]">
              <h2
                id="spike-robot-heading"
                aria-label="SPIKE"
                className="font-display mb-4 text-[clamp(1.65rem,3.6vw,2.85rem)] lowercase !leading-[1.15] tracking-[0.06em] overflow-visible pr-6"
                style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
              >
                <span
                  aria-hidden="true"
                  data-text={scrambled}
                  className="glitch-spike-wrap glitch-spike-text select-none"
                >
                  {scrambled}
                </span>
              </h2>
              <p className="text-base leading-relaxed text-white/75 sm:text-[1.0625rem]">
                SPIKE is 772&apos;s next-generation robot built with speed and efficiency in mind.
                Robot will be unveiled in January. For now, the robot is in the forge.
              </p>
            </div>

            {/* Right: Classified Grid Rounded Square with Pure-Black Silhouette & Static Glitchy "?" */}
            <div className="order-2 relative z-0 flex items-center justify-center lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-28 lg:self-start lg:pt-2">
              <div
                className="spike-vault relative w-full max-w-[440px] aspect-square rounded-[34px] border border-white/15 bg-[#0a0a0a]/92 overflow-hidden flex items-center justify-center shadow-[0_28px_70px_-10px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.16)]"
                aria-label="Classified silhouette of our upcoming robot, SPIKE"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_at_center,black_52%,transparent_92%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_52%,rgba(255,216,130,0.22)_0%,rgba(255,186,36,0.09)_36%,rgba(0,0,0,0)_70%)]"
                />
                <img
                  src="/images/robots/spike-silhouette.png"
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="pointer-events-none relative z-[2] w-[88%] max-w-[390px] h-auto select-none opacity-65"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[3] bg-black/30"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
                >
                  <span
                    className="glitch-spike-qmark text-[clamp(6.5rem,14vw,10.5rem)] leading-none select-none"
                    style={{ fontFamily: '"Supercharge", "Supercharge Expand", sans-serif' }}
                  >
                    ?
                  </span>
                </div>
              </div>
            </div>

            {/* Info Card */}
            <div className="order-3 min-w-0 glass-panel relative z-10 rounded-[28px] p-6 sm:p-8 lg:col-start-1 lg:row-start-2">
              <RobotInfoBox
                quickFacts={quickFacts}
                schedule={[]}
                abilities={abilities}
                emptyScheduleLabel="Classified — unveiling in January."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Spike;
