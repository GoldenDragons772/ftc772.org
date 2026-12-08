"use client";

import { useState, useEffect } from "react";

const ORO_QUIPS = [
  "14 humans. 1 pocket dragon. Zero zip-ties wasted (mostly).",
  "Shhh—I'm inspecting your cable management.",
  "Botsune Miku II runs on 90% CNC aluminum and 10% dragon luck.",
  "Did someone say INSPIRE Award?!",
  "Tip: check out our FAQ or try clicking the header dragon logo 7 times.",
  "Hartsville's finest pit crew mascot, reporting for battery duty.",
  "Have you seen our open-source CAD? Don't tell the other alliances I helped.",
];

export default function OroMascot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [boops, setBoops] = useState(0);
  const [quipIndex, setQuipIndex] = useState(0);
  const [isWiggling, setIsWiggling] = useState(false);
  const [sparkBurst, setSparkBurst] = useState(false);

  // Subtle periodic idle wink/nudge
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isMinimized && !isOpen) {
        setIsWiggling(true);
        setTimeout(() => setIsWiggling(false), 600);
      }
    }, 14000);
    return () => clearInterval(timer);
  }, [isMinimized, isOpen]);

  const handleBoop = () => {
    const nextBoops = boops + 1;
    setBoops(nextBoops);
    setQuipIndex((prev) => (prev + 1) % ORO_QUIPS.length);
    setIsOpen(true);
    setIsWiggling(true);
    setTimeout(() => setIsWiggling(false), 550);

    if (nextBoops % 5 === 0) {
      setSparkBurst(true);
      setTimeout(() => setSparkBurst(false), 1200);
    }
  };

  if (isMinimized) {
    return (
      <button
        type="button"
        onClick={() => {
          setIsMinimized(false);
          setIsOpen(true);
        }}
        aria-label="Summon Oro the Pocket Dragon"
        className="fixed bottom-5 left-5 z-[9980] glass-panel rounded-full px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFD876] hover:scale-105 transition-transform flex items-center gap-2"
      >
        <span className="h-2 w-2 rounded-full bg-[#FFBA24] animate-pulse" />
        <span>Oro</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 left-5 z-[9980] flex flex-col items-start gap-2.5 select-none">
      {/* Speech Bubble */}
      {isOpen && (
        <div
          className="glass-panel-strong max-w-[270px] rounded-[22px] p-4 text-xs leading-relaxed text-white/90 animate-pop-in"
          role="status"
        >
          <div className="mb-1.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFBA24]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFBA24]">
                Oro · Pit Dragon
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-mono text-white/70">
                boops: {boops}
              </span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Oro message"
                className="text-white/40 hover:text-white transition-colors px-1"
              >
                ✕
              </button>
            </div>
          </div>

          <p className="text-white/85">
            {boops >= 5 && boops % 5 === 0
              ? "Golden Dragon Overdrive! You unlocked Oro's championship lucky spark."
              : ORO_QUIPS[quipIndex]}
          </p>

          <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2 text-[10px] text-white/45">
            <span>Click Oro to chat</span>
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                setIsMinimized(true);
              }}
              className="hover:text-[#FFBA24] transition-colors uppercase tracking-wider font-semibold"
            >
              Tuck away
            </button>
          </div>
        </div>
      )}

      {/* Mascot Trigger Pill */}
      <button
        type="button"
        onClick={handleBoop}
        aria-label="Boop Oro the Golden Dragon mascot"
        title="Say hi to Oro, FTC 772's workshop dragon"
        className={`group relative glass-panel flex items-center gap-2.5 rounded-full py-2 pl-2.5 pr-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFBA24]/45 ${
          isWiggling ? "scale-105 -rotate-3" : ""
        }`}
      >
        {sparkBurst && (
          <span
            className="pointer-events-none absolute -inset-2 rounded-full border border-[#FFBA24]/70 animate-ping"
            aria-hidden="true"
          />
        )}

        {/* Tiny Custom Chibi Golden Dragon SVG */}
        <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#FFBA24]/25 to-[#FFBA24]/5 border border-[#FFBA24]/40 shadow-[0_0_16px_rgba(255,186,36,0.25)]">
          <svg
            width="24"
            height="24"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-300 group-hover:scale-110"
          >
            {/* Little horns */}
            <path d="M9 10L6 4L12 7" fill="#FFD876" />
            <path d="M23 10L26 4L20 7" fill="#FFD876" />
            {/* Tiny wing ears */}
            <path d="M6 15C3 14 2 17 5 19" stroke="#FFBA24" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M26 15C29 14 30 17 27 19" stroke="#FFBA24" strokeWidth="1.8" strokeLinecap="round" />
            {/* Head */}
            <rect x="7" y="8" width="18" height="16" rx="7.5" fill="#FFBA24" />
            {/* Snout highlight */}
            <rect x="10" y="16" width="12" height="6" rx="3" fill="#FFD876" />
            {/* Eyes */}
            <circle cx="12.2" cy="13.5" r="1.7" fill="#080808" />
            <circle cx="19.8" cy="13.5" r="1.7" fill="#080808" />
            <circle cx="12.7" cy="13" r="0.55" fill="#FFFFFF" />
            <circle cx="20.3" cy="13" r="0.55" fill="#FFFFFF" />
            {/* Nostrils */}
            <circle cx="14" cy="18.2" r="0.7" fill="#080808" />
            <circle cx="18" cy="18.2" r="0.7" fill="#080808" />
            {/* Happy little smile */}
            <path d="M13.5 20.3C14.8 21.3 17.2 21.3 18.5 20.3" stroke="#080808" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </span>

        <span className="flex flex-col items-start leading-none">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white group-hover:text-[#FFBA24] transition-colors">
            Oro
          </span>
          <span className="mt-0.5 text-[9px] font-mono text-white/50">
            {boops === 0 ? "772 mascot" : `${boops} boop${boops === 1 ? "" : "s"}`}
          </span>
        </span>
      </button>
    </div>
  );
}
