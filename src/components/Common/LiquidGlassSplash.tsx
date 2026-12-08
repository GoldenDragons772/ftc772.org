"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function LiquidGlassSplash(): React.ReactElement | null {
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Check if splash was already shown in this browser session
    try {
      if (sessionStorage.getItem("gd_splash_played") === "true") {
        setIsVisible(false);
        return;
      }
    } catch {
      // sessionStorage might be restricted in some iframe / incognito modes
    }

    // Animate progress bar from 0 to 100% over 1.6s
    const startTime = performance.now();
    const duration = 1600;

    let animId: number;
    const updateProgress = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        animId = requestAnimationFrame(updateProgress);
      } else {
        // Trigger exit fade out
        setIsFading(true);
        try {
          sessionStorage.setItem("gd_splash_played", "true");
        } catch { }
        setTimeout(() => {
          setIsVisible(false);
        }, 700);
      }
    };

    animId = requestAnimationFrame(updateProgress);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  const handleSkip = () => {
    setIsFading(true);
    try {
      sessionStorage.setItem("gd_splash_played", "true");
    } catch { }
    setTimeout(() => {
      setIsVisible(false);
    }, 400);
  };

  if (!isVisible) return null;

  return (
    <div
      id="liquid-glass-splash-screen"
      className="fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-[#080808] select-none"
      style={{
        opacity: isFading ? 0 : 1,
        transform: isFading ? "scale(1.06)" : "scale(1)",
        filter: isFading ? "blur(8px)" : "none",
        transition: "opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1), transform 0.65s cubic-bezier(0.16, 1, 0.3, 1), filter 0.65s ease-out",
        pointerEvents: isFading ? "none" : "auto",
      }}
      aria-label="Golden Dragons Splash Screen"
    >
      {/* Background Liquid Caustic Glows */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255, 186, 36, 0.32) 0%, rgba(255, 186, 36, 0.08) 45%, transparent 70%)",
          filter: "blur(40px)",
          animation: "splashPulseGlow 3s ease-in-out infinite alternate",
        }}
      />

      {/* Ripple Wave 1 */}
      <div
        className="absolute w-[320px] h-[320px] rounded-full pointer-events-none border border-[#FFBA24]/30"
        style={{
          animation: "splashRipple 2.2s cubic-bezier(0.1, 0.8, 0.3, 1) infinite",
        }}
      />

      {/* Ripple Wave 2 */}
      <div
        className="absolute w-[320px] h-[320px] rounded-full pointer-events-none border border-[#FFBA24]/20"
        style={{
          animation: "splashRipple 2.2s cubic-bezier(0.1, 0.8, 0.3, 1) infinite 0.6s",
        }}
      />

      {/* Main Glass Orb with Liquid Dragon Artwork */}
      <div className="relative flex flex-col items-center justify-center z-10">
        <div
          className="relative flex items-center justify-center rounded-full overflow-hidden"
          style={{
            width: "clamp(220px, 40vw, 320px)",
            height: "clamp(220px, 40vw, 320px)",
            background: "linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.02) 40%, rgba(255, 186, 36, 0.12) 100%), rgba(10, 10, 10, 0.8)",
            backdropFilter: "blur(32px) saturate(200%)",
            WebkitBackdropFilter: "blur(32px) saturate(200%)",
            border: "1.5px solid rgba(255, 255, 255, 0.25)",
            borderTop: "2px solid rgba(255, 255, 255, 0.65)",
            borderBottom: "1.5px solid rgba(255, 186, 36, 0.4)",
            boxShadow: "0 24px 60px rgba(0, 0, 0, 0.9), 0 0 45px rgba(255, 186, 36, 0.35), inset 0 0 30px rgba(255, 186, 36, 0.15)",
          }}
        >
          {/* Authentic Official Vector Golden Dragon Emblem (Zero AI) */}
          <div className="relative w-full h-full p-6 flex items-center justify-center">
            <Image
              src="/images/logo/golden-dragon.svg"
              alt="Golden Dragons FTC 772 Official Vector Emblem"
              fill
              priority
              sizes="(max-width: 768px) 260px, 320px"
              className="object-contain object-center scale-90 filter drop-shadow-[0_0_24px_rgba(255,186,36,0.55)]"
            />
          </div>

          {/* Liquid Specular Light Sweep Overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "linear-gradient(105deg, transparent 35%, rgba(255, 255, 255, 0.4) 50%, rgba(255, 186, 36, 0.3) 55%, transparent 70%)",
              backgroundSize: "200% 200%",
              animation: "liquidLightSweep 2.2s linear infinite",
              mixBlendMode: "overlay",
            }}
          />

          {/* Liquid Glass Perimeter Caustic Ring */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              boxShadow: "inset 0 2px 4px rgba(255, 255, 255, 0.6), inset 0 -2px 6px rgba(255, 186, 36, 0.4)",
            }}
          />
        </div>

        {/* Brand Typography */}
        <div className="mt-8 text-center flex flex-col items-center">
          <div
            className="text-4xl sm:text-5xl tracking-[0.12em] font-bold lowercase text-transparent bg-clip-text"
            style={{
              fontFamily: '"Supercharge Expand", sans-serif',
              backgroundImage: "linear-gradient(135deg, #FFBA24 0%, #FFF3D0 40%, #FFBA24 70%, #FF9E00 100%)",
              filter: "drop-shadow(0 0 16px rgba(255, 186, 36, 0.5))",
            }}
          >
            772
          </div>
          <div className="mt-1 text-xs sm:text-sm font-semibold uppercase tracking-[0.35em] text-white/80">
            golden dragons
          </div>
          <div className="mt-1 text-[10px] font-mono uppercase tracking-[0.2em] text-[#FFBA24]/60">
            FIRST Tech Challenge
          </div>
        </div>

        {/* Liquid Progress Bar */}
        <div className="mt-6 flex flex-col items-center gap-2">
          <div
            className="w-44 h-1.5 rounded-full overflow-hidden p-[1px]"
            style={{
              background: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(255, 186, 36, 0.25)",
              boxShadow: "0 0 12px rgba(255, 186, 36, 0.15)",
            }}
          >
            <div
              className="h-full rounded-full transition-all duration-100 ease-out"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, #FF9E00 0%, #FFBA24 50%, #FFFFFF 100%)",
                boxShadow: "0 0 10px #FFBA24",
              }}
            />
          </div>
        </div>
      </div>

      {/* Skip Intro Button */}
      <button
        onClick={handleSkip}
        className="absolute bottom-8 right-8 z-20 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white/60 hover:text-[#FFBA24] hover:bg-white/5 border border-white/10 hover:border-[#FFBA24]/40 transition-all duration-200"
      >
        <span>Skip</span>
        <span>→</span>
      </button>

      {/* Splash Animation Keyframes */}
      <style jsx global>{`
        @keyframes splashPulseGlow {
          0% { transform: scale(0.9); opacity: 0.6; }
          100% { transform: scale(1.15); opacity: 1; }
        }
        @keyframes splashRipple {
          0% {
            transform: scale(0.9);
            opacity: 0.8;
          }
          100% {
            transform: scale(1.6);
            opacity: 0;
          }
        }
        @keyframes liquidLightSweep {
          0% { background-position: -150% -150%; }
          100% { background-position: 150% 150%; }
        }
      `}</style>
    </div>
  );
}

