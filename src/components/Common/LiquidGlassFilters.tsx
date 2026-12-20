"use client";

import { useEffect, useState } from "react";

interface NavigatorWithCapabilities extends Navigator {
  deviceMemory?: number;
  userAgentData?: {
    mobile?: boolean;
    brands?: Array<{ brand: string; version: string }>;
  };
}

/**
 * 3-tier Liquid Glass progressive enhancement controller:
 * - Tier 0 (.glass-tier-0): smoked dark glass with zero live backdrop readback.
 *   Triggered by prefers-reduced-transparency, prefers-contrast: more,
 *   low-end deviceMemory/hardwareConcurrency (<= 4), or sustained poor frame times.
 * - Tier 1 (default): blur-only backdrop-filter on major chrome/hero surfaces.
 *   Used on mobile, Safari, and Firefox (no SVG url() refraction).
 * - Tier 2 (.is-refracting): Chromium desktop only with adequate hardware and
 *   no reduced-motion/transparency preferences. Mounts SVG refraction filters
 *   pointing to cached external PNG maps in /images/glass/.
 */
export default function LiquidGlassFilters() {
  const [isRefracting, setIsRefracting] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const nav = navigator as NavigatorWithCapabilities;

    const mqReducedTransparency = window.matchMedia("(prefers-reduced-transparency: reduce)");
    const mqMoreContrast = window.matchMedia("(prefers-contrast: more)");
    const mqReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let fpsGuardedOut = false;

    const evaluate = () => {
      const reducedTransparency = mqReducedTransparency.matches;
      const moreContrast = mqMoreContrast.matches;
      const reducedMotion = mqReducedMotion.matches;

      const mem = nav.deviceMemory;
      const cores = nav.hardwareConcurrency;
      const lowEndHardware =
        (typeof mem === "number" && mem <= 4) || (typeof cores === "number" && cores <= 4);

      if (reducedTransparency || moreContrast || lowEndHardware || fpsGuardedOut) {
        root.classList.add("glass-tier-0");
        root.classList.remove("is-refracting");
        setIsRefracting(false);
        return;
      }

      root.classList.remove("glass-tier-0");

      const brands = nav.userAgentData?.brands || [];
      const isChromiumBrand = brands.some((b) =>
        /Chromium|Google Chrome|Microsoft Edge|Brave|Opera/i.test(b.brand)
      );
      const isMobileUA =
        nav.userAgentData?.mobile === true ||
        /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
      const isDesktopWidth = window.innerWidth >= 1024;
      const hasAdequateHardware =
        (mem === undefined || mem > 4) && (cores === undefined || cores > 4);

      const canRefract =
        isChromiumBrand && !isMobileUA && isDesktopWidth && !reducedMotion && hasAdequateHardware;

      if (canRefract) {
        root.classList.add("is-refracting");
        setIsRefracting(true);
      } else {
        root.classList.remove("is-refracting");
        setIsRefracting(false);
      }
    };

    evaluate();

    mqReducedTransparency.addEventListener("change", evaluate);
    mqMoreContrast.addEventListener("change", evaluate);
    mqReducedMotion.addEventListener("change", evaluate);
    window.addEventListener("resize", evaluate, { passive: true });

    // Lightweight runtime FPS guard during initial scroll/interaction
    let rafId = 0;
    let lastTime = 0;
    let slowFrames = 0;
    let sampled = 0;
    let guardDone = false;

    const checkFrame = (now: number) => {
      if (guardDone) return;
      if (lastTime > 0) {
        const dt = now - lastTime;
        // Ignore tab-switch spikes (> 250ms); flag frames slower than 24fps (41.67ms)
        if (dt < 250) {
          sampled++;
          if (dt > 41.67) slowFrames++;
        }
      }
      lastTime = now;

      if (sampled >= 20) {
        guardDone = true;
        if (slowFrames >= 8) {
          fpsGuardedOut = true;
          evaluate();
        }
        return;
      }
      rafId = requestAnimationFrame(checkFrame);
    };

    const startGuardOnScroll = () => {
      if (!guardDone && !rafId) {
        rafId = requestAnimationFrame(checkFrame);
      }
      window.removeEventListener("scroll", startGuardOnScroll);
    };

    window.addEventListener("scroll", startGuardOnScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      mqReducedTransparency.removeEventListener("change", evaluate);
      mqMoreContrast.removeEventListener("change", evaluate);
      mqReducedMotion.removeEventListener("change", evaluate);
      window.removeEventListener("resize", evaluate);
      window.removeEventListener("scroll", startGuardOnScroll);
    };
  }, []);

  if (!isRefracting) return null;

  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      style={{
        position: "fixed",
        width: 0,
        height: 0,
        pointerEvents: "none",
        opacity: 0,
      }}
    >
      <defs>
        <filter id="lg-card" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage href="/images/glass/lg-card.png" result="dispMap" preserveAspectRatio="none" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="dispMap"
            scale={38}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="lg-banner" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage href="/images/glass/lg-banner.png" result="dispMap" preserveAspectRatio="none" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="dispMap"
            scale={32}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="lg-pill" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage href="/images/glass/lg-pill.png" result="dispMap" preserveAspectRatio="none" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="dispMap"
            scale={28}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="lg-control" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage href="/images/glass/lg-control.png" result="dispMap" preserveAspectRatio="none" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="dispMap"
            scale={20}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
