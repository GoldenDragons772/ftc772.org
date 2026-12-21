"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useCallback, useState } from "react";
import AnimatedStat from "@/components/Common/AnimatedStat";
import { TEAM_STATS } from "@/data/teamStats";
import { NETWORK_TEAM_COUNT } from "@/data/network";

const stats = [
  { value: TEAM_STATS.yearsCompeting, label: "Years Competing" },
  { value: TEAM_STATS.outreachHoursExact, label: "Outreach Hours" },
  { value: TEAM_STATS.competitionAwards, label: "Competition Awards" },
  { value: String(NETWORK_TEAM_COUNT), label: "Allied Teams" },
];

const honours = [
  { award: "SC State Champion + INSPIRE Award Winner", year: "2025-26 Decode" },
  { award: "Canadian Rockies Premier Event + Control Award Winner", year: "2025-26 Decode Offseason" },
  { award: "SC State Champion + INSPIRE Award Winner", year: "2024-25 Into the Deep" },
];

interface HeroImage {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  objectPosition?: string;
}

const heroImages: HeroImage[] = [
  {
    src: "/images/hero/hero-1.jpg",
    alt: "FTC 772 Golden Dragons team assembled at GSSM Center Lobby",
    title: "2026–2027 Team Roster",
    subtitle: "GSSM Center Lobby · Hartsville, SC",
    objectPosition: "center 30%",
  },
  {
    src: "/images/hero/hero-2.jpg",
    alt: "Golden Dragons team captains in formal attire at GSSM campus",
    title: "Team Captains",
    subtitle: "Student Leadership · 2026 Season",
    objectPosition: "center 25%",
  },
  {
    src: "/images/hero/hero-3.jpg",
    alt: "Golden Dragons travel squad at airport wearing custom team hoodies",
    title: "Championship Travel Squad",
    subtitle: "Charlotte Douglas International Airport",
    objectPosition: "center 38%",
  },
  {
    src: "/images/hero/hero-4.jpg",
    alt: "Canadian Rockies Premier Event Winner banner and team flag celebration",
    title: "Canadian Rockies Champions",
    subtitle: "Premier Event Winner & Control Award",
    objectPosition: "center center",
  },
  {
    src: "/images/hero/hero-5.jpg",
    alt: "Championship competition arena with robots, banners, and trophies",
    title: "Championship Arena & Robots",
    subtitle: "State & Regional Champions 2026",
    objectPosition: "center 55%",
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const goToNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  }, []);

  // Auto-advance photos every 5 seconds (pauses on hover or manual interaction)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      goToNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, goToNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const diff = touchStartXRef.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goToNext();
      else goToPrev();
    }
    touchStartXRef.current = null;
  };


  // Intersection Observer for reveal animations
  useEffect(() => {
    const els = document.querySelectorAll(".reveal-up, .reveal-stagger");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px 40px 0px" }
    );

    els.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="home" className="relative overflow-x-clip pt-24 md:pt-32 pb-4 md:pb-6">
      <div className="container relative z-10">
        {/* Eyebrow — fewer alignment lines, readable medium weight */}
        <div
          className="hero-stagger-1 mb-4 flex items-center gap-3 text-[15px] sm:text-[17px] font-semibold tracking-[0.18em] sm:tracking-[0.22em] text-[#FFD876]"
          style={{ fontVariantCaps: "all-small-caps" }}
        >
          <span className="h-2 w-2 rounded-full bg-[#FFBA24] flex-shrink-0" aria-hidden="true" />
          <span>FTC <span className="font-num">772</span> · Hartsville, South Carolina</span>
        </div>

        {/* Wordmark Title with Automatically Looping Gold Shine on "Golden" */}
        <div className="relative inline-block overflow-visible py-2 max-w-full">
          <h1
            className="text-[clamp(2.15rem,10.5vw,3.75rem)] sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7rem] lowercase leading-[1.1] tracking-[0.06em] sm:tracking-[0.08em] select-none overflow-visible"
            style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
            aria-label="golden dragons"
          >
            <span className="hero-stagger-2 inline-block overflow-visible filter drop-shadow-[0_0_24px_rgba(255,186,36,0.35)]">
              <span className="gold-shine overflow-visible pl-1 pr-6 sm:pr-10 md:pr-14 pt-2 pb-3">
                golden
              </span>
            </span>
            <br />
            <span className="hero-stagger-3 inline-block text-white filter drop-shadow-[0_0_16px_rgba(255,255,255,0.15)] pl-1 pr-4 sm:pr-6 pt-1 pb-2 overflow-visible">
              dragons
            </span>
          </h1>
        </div>

        {/* Unified Hero Card: Copy + Inline Media (Tier 1 blur / Tier 2 Chromium refraction) */}
        <div className="hero-stagger-4 glass-hero mt-8 sm:mt-10 rounded-[28px] p-5 sm:p-8">
          <div className="grid items-stretch gap-8 lg:grid-cols-[5fr_7fr]">
            {/* Left: Copy */}
            <div className="flex flex-col justify-between">
              <div>
                <p className="max-w-xl text-base sm:text-lg font-normal leading-relaxed text-white/80">
                  Student-run FTC team at the SC Governor&apos;s School for Science &amp;
                  Mathematics. We build custom competition robots,{" "}
                  <span className="text-[#FFBA24] font-medium">publish our CAD and code</span>, and
                  run STEM workshops across South Carolina.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                  <Link href="/sponsor/" className="glass-btn-solid !leading-none whitespace-nowrap max-sm:!px-5 max-sm:!py-3.5 max-sm:!text-xs">
                    Support the Team <span className="text-base sm:text-lg leading-none" aria-hidden="true">→</span>
                  </Link>
                  <Link href="/robot/" className="glass-btn-ghost !leading-none whitespace-nowrap max-sm:!px-5 max-sm:!py-3.5 max-sm:!text-xs">
                    See Our Robots
                  </Link>
                </div>
              </div>

              {/* Honours List */}
              <ul className="mt-8 border-t border-white/10">
                {honours.map((h, i) => (
                  <li
                    key={i}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 py-3 text-sm ${
                      i < honours.length - 1 ? "border-b border-white/10" : ""
                    }`}
                  >
                    <span className="text-white/90 leading-snug">{h.award}</span>
                    <span
                      className="font-num text-[12px] font-medium tracking-[0.08em] text-white/55 sm:text-right flex-shrink-0 sm:ml-auto self-start sm:self-auto whitespace-nowrap"
                      style={{ fontVariantCaps: "all-small-caps" }}
                    >
                      {h.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Interactive Top Picture Slot (Aligned inline with copy beside it) */}
            <div
              className="relative flex flex-col"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="relative group flex-1 overflow-hidden rounded-[22px] border border-white/10 bg-black/50 aspect-[16/10] lg:aspect-auto lg:min-h-[340px] lg:h-full">
                {/* Image Slide Track */}
                <div
                  className="flex h-full w-full transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {heroImages.map((img, i) => (
                    <div key={i} className="relative h-full w-full flex-shrink-0 overflow-hidden">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        priority={i === 0}
                        loading={i === 0 ? undefined : "eager"}
                        className={`object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          currentSlide === i ? "scale-100" : "scale-[1.06]"
                        }`}
                        style={{ objectPosition: img.objectPosition || "center center" }}
                        sizes="(max-width: 992px) 100vw, 58vw"
                      />
                    </div>
                  ))}
                </div>

                {/* Top Overlay Badge: Slide Counter */}
                <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1 font-num text-[11px] font-medium tracking-wider text-white/90 border border-white/15 shadow-lg">
                  <span className="text-[#FFBA24] font-semibold">{String(currentSlide + 1).padStart(2, "0")}</span>
                  <span className="text-white/40">/</span>
                  <span className="text-white/60">{String(heroImages.length).padStart(2, "0")}</span>
                </div>

                {/* Left / Right Chevron Controls (visible on hover) */}
                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white/85 border border-white/15 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#FFBA24] hover:text-[#080808] hover:scale-105 focus:opacity-100"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white/85 border border-white/15 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#FFBA24] hover:text-[#080808] hover:scale-105 focus:opacity-100"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>

                {/* Bottom Caption & Pagination Overlay (cubic-eased scrim) */}
                <div className="scrim-bottom-eased absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5 pt-14 flex flex-col sm:flex-row sm:items-end justify-between gap-3 pointer-events-none">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FFBA24]" />
                      <p className="text-sm sm:text-base font-semibold tracking-wide text-white drop-shadow-sm">
                        {heroImages[currentSlide].title}
                      </p>
                    </div>
                    <p className="text-xs text-white/70 font-normal mt-0.5 pl-3.5">
                      {heroImages[currentSlide].subtitle}
                    </p>
                  </div>

                  {/* Dot Indicators */}
                  <div className="flex items-center gap-1.5 pointer-events-auto self-start sm:self-end">
                    {heroImages.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCurrentSlide(idx)}
                        aria-label={`Go to slide ${idx + 1}`}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          currentSlide === idx
                            ? "w-6 bg-gradient-to-r from-[#FFBA24] to-[#FFD876] shadow-[0_0_10px_rgba(255,186,36,0.5)]"
                            : "w-2 bg-white/30 hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row (Liquid Glass Banner Strip — Supercharge Expand stats) */}
        <div className="hero-stagger-5 mt-12 md:mt-14 glass-panel glass-banner rounded-[34px] px-4 sm:px-8 py-2 grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`px-3 py-5 sm:px-5 lg:px-6 ${i > 0 ? "lg:border-l lg:border-white/10" : ""} ${i % 2 === 1 ? "max-lg:border-l max-lg:border-white/10" : ""} ${i >= 2 ? "max-lg:border-t max-lg:border-white/10" : ""}`}
            >
              <AnimatedStat
                value={stat.value}
                className="text-[#FFBA24] text-[clamp(1.2rem,5.4vw,1.875rem)] sm:text-3xl md:text-4xl lg:text-[2.15rem] xl:text-[2.65rem] whitespace-nowrap"
              />
              <span
                className="mt-2.5 block text-[12px] sm:text-[13px] font-medium tracking-[0.12em] text-white/65"
                style={{ fontVariantCaps: "all-small-caps" }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
