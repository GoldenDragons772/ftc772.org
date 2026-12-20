"use client";

import { useState, useEffect } from "react";
import { ACTIVE_ROSTER_COUNT } from "@/data/teamStats";

const ORO_QUIPS = [
  `${ACTIVE_ROSTER_COUNT} humans. 1 pocket dragon. Zero zip-ties wasted (mostly).`,
  "Shhh — I'm inspecting your cable management.",
  "Botsune Miku II runs on CNC aluminum, code, and a tiny bit of dragon luck.",
  "Did someone say INSPIRE Award?!",
  "Tip: check the FAQ or click the header dragon logo 7 times.",
  "Hartsville's smallest pit crew mascot, reporting for battery duty.",
  "Seen our open-source CAD yet? Don't tell the other alliances I helped.",
];

export default function OroMascot() {
  const [isOpen, setIsOpen] = useState(false);
  const [boops, setBoops] = useState(0);
  const [quipIndex, setQuipIndex] = useState(0);
  const [isWiggling, setIsWiggling] = useState(false);
  const [sparkBurst, setSparkBurst] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);

  // Tuck slightly while actively scrolling so Oro never distracts or blocks mid-page buttons
  useEffect(() => {
    let scrollTimer: ReturnType<typeof setTimeout> | null = null;
    const handleScroll = () => {
      setIsScrolling(true);
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => setIsScrolling(false), 380);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimer) clearTimeout(scrollTimer);
    };
  }, []);

  const handleBoop = () => {
    const nextBoops = boops + 1;
    setBoops(nextBoops);
    setQuipIndex((prev) => (prev + 1) % ORO_QUIPS.length);
    setIsOpen(true);
    setIsWiggling(true);
    setTimeout(() => setIsWiggling(false), 500);

    if (nextBoops % 5 === 0) {
      setSparkBurst(true);
      setTimeout(() => setSparkBurst(false), 1100);
    }
  };

  return (
    <div
      className={`fixed left-0 bottom-3 sm:bottom-4 z-[9980] flex flex-col items-start gap-2 select-none transition-opacity duration-300 ${
        !isOpen && isScrolling ? "opacity-65" : "opacity-100"
      }`}
    >
      {/* Speech Bubble */}
      {isOpen && (
        <div
          className="ml-3 glass-chrome max-w-[min(268px,calc(100vw-1.5rem))] rounded-[20px] p-3.5 text-xs leading-relaxed text-white/90 animate-pop-in"
          role="status"
        >
          <div className="mb-1.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFBA24]" />
              <span
                className="text-[11.5px] font-bold tracking-[0.12em] text-[#FFBA24]"
                style={{ fontVariantCaps: "all-small-caps" }}
              >
                Oro · Pit Dragon
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-num rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white/75 whitespace-nowrap">
                boops: {boops}
              </span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Oro message"
                className="text-white/50 hover:text-white transition-colors px-1"
              >
                ✕
              </button>
            </div>
          </div>

          <p className="text-white/85">
            {boops >= 5 && boops % 5 === 0
              ? "Dragon Overdrive! You unlocked Oro's lucky pit spark."
              : ORO_QUIPS[quipIndex]}
          </p>

          <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2 text-[11px] text-white/55">
            <span>Tap Oro for another tip</span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              style={{ fontVariantCaps: "all-small-caps" }}
              className="hover:text-[#FFBA24] transition-colors tracking-[0.1em] font-semibold whitespace-nowrap"
            >
              Tuck
            </button>
          </div>
        </div>
      )}

      {/* Edge-Docked Compact Trigger Tab (never covers card CTAs or footer text) */}
      <button
        type="button"
        onClick={handleBoop}
        aria-label="Boop Oro the Golden Dragon mascot"
        title="Say hi to Oro, FTC 772's workshop dragon"
        className={`group relative glass-chrome flex items-center gap-0 hover:gap-2 focus-visible:gap-2 rounded-l-none rounded-r-full border-l-0 py-1.5 pl-1.5 pr-1.5 hover:pr-3.5 focus-visible:pr-3.5 transition-all duration-300 hover:border-[#FFBA24]/45 ${
          isWiggling ? "scale-[1.03]" : ""
        }`}
      >
        {sparkBurst && (
          <span
            className="pointer-events-none absolute -inset-1.5 rounded-r-full border border-[#FFBA24]/70 animate-ping"
            aria-hidden="true"
          />
        )}

        {/* Tiny Custom Chibi Golden Dragon SVG */}
        <span className="relative flex h-7 w-7 sm:h-8 sm:w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FFBA24]/25 to-[#FFBA24]/5 border border-[#FFBA24]/45 shadow-[0_0_12px_rgba(255,186,36,0.25)]">
          <svg
            width="19"
            height="19"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:scale-110"
          >
            <path d="M9 10L6 4L12 7" fill="#FFD876" />
            <path d="M23 10L26 4L20 7" fill="#FFD876" />
            <path d="M6 15C3 14 2 17 5 19" stroke="#FFBA24" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M26 15C29 14 30 17 27 19" stroke="#FFBA24" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="7" y="8" width="18" height="16" rx="7.5" fill="#FFBA24" />
            <rect x="10" y="16" width="12" height="6" rx="3" fill="#FFD876" />
            <circle cx="12.2" cy="13.5" r="1.7" fill="#080808" />
            <circle cx="19.8" cy="13.5" r="1.7" fill="#080808" />
            <circle cx="12.7" cy="13" r="0.55" fill="#FFFFFF" />
            <circle cx="20.3" cy="13" r="0.55" fill="#FFFFFF" />
            <circle cx="14" cy="18.2" r="0.7" fill="#080808" />
            <circle cx="18" cy="18.2" r="0.7" fill="#080808" />
            <path d="M13.5 20.3C14.8 21.3 17.2 21.3 18.5 20.3" stroke="#080808" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </span>

        {/* Label expands on hover/focus to keep resting footprint tiny */}
        <span className="max-w-0 overflow-hidden opacity-0 group-hover:max-w-[100px] group-hover:opacity-100 group-focus-visible:max-w-[100px] group-focus-visible:opacity-100 flex flex-col items-start leading-none transition-all duration-300 whitespace-nowrap">
          <span
            className="text-[12px] font-bold tracking-[0.12em] text-white group-hover:text-[#FFBA24] transition-colors"
            style={{ fontVariantCaps: "all-small-caps" }}
          >
            Oro
          </span>
          <span className="font-num mt-0.5 text-[11px] font-medium text-white/65">
            {boops === 0 ? "772 mascot" : `${boops} boop${boops === 1 ? "" : "s"}`}
          </span>
        </span>
      </button>
    </div>
  );
}
