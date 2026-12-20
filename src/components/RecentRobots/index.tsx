"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";

const robots = [
  {
    name: "Botsune Miku I",
    season: "2025-26",
    id: "botsune",
    image: "/images/robot/render/Miku1_poster.webp",
    accentColor: "rgba(34, 211, 238, 0.35)",
    borderHover: "hover:border-cyan-400/40",
    hoverTextColor: "group-hover:text-cyan-400",
    dotColor: "bg-cyan-400",
    scale: "scale-[1.22]",
  },
  {
    name: "Botsune Miku II",
    season: "2025-26",
    id: "miku2",
    image: "/images/robot/render/Miku2_poster.webp",
    accentColor: "rgba(220, 38, 38, 0.35)",
    borderHover: "hover:border-red-500/40",
    hoverTextColor: "group-hover:text-red-500",
    dotColor: "bg-red-500",
    scale: "scale-100",
  },
  {
    name: "Hydra",
    season: "2024-25",
    id: "hydra",
    image: "/images/robot/render/Hydra_poster.webp",
    accentColor: "rgba(255, 186, 36, 0.35)",
    borderHover: "hover:border-[#FFBA24]/40",
    hoverTextColor: "group-hover:text-[#FFBA24]",
    dotColor: "bg-[#FFBA24]",
    scale: "scale-[0.98]",
  },
];

const RecentRobots = () => {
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
    <section className="relative overflow-x-clip py-12 md:py-16">
      <div className="container relative z-10">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div
              className="mb-4 flex items-center gap-3 text-[13px] font-semibold tracking-[0.16em] text-white/60"
              style={{ fontVariantCaps: "all-small-caps" }}
            >
              <span className="font-num text-[#FFBA24]">02</span> <span>The Build</span>
            </div>
            <h2
              className="text-[clamp(1.85rem,8.4vw,3rem)] md:text-5xl lg:text-6xl lowercase leading-[1.05] tracking-[0.06em] overflow-visible pr-2"
              style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
            >
              <span className="text-white">Our latest</span>
              <br />
              <span className="text-[#FFBA24]">creations.</span>
            </h2>
          </div>
          <Link href="/robot/" className="glass-btn-ghost mb-2 whitespace-nowrap">
            All Robots <span className="text-lg" aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Robot Cards */}
        <div className="reveal-stagger mt-12 grid items-stretch gap-6 md:grid-cols-3">
          {robots.map((robot, index) => (
            <Link
              key={index}
              href={`/robot/#${robot.id}`}
              className={`liquid-glass-card glass-panel group flex flex-col overflow-hidden rounded-[26px] p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 ${robot.borderHover}`}
            >
              {/* Image */}
              <div className="mb-8 flex flex-grow items-center justify-center">
                <div className="relative h-52 w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                  <div className={`relative w-full h-full flex items-center justify-center ${robot.scale || ''}`}>
                    <Image
                      src={robot.image}
                      alt={robot.name}
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                </div>
              </div>

              {/* Info */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span
                    className="font-num text-[11.5px] sm:text-xs font-semibold tracking-[0.12em] text-white/55"
                    style={{ fontVariantCaps: "all-small-caps" }}
                  >
                    {robot.season}
                  </span>
                  <div className={`h-2 w-2 rounded-full ${robot.dotColor} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
                </div>
                <h3
                  className={`text-lg lg:text-xl lowercase leading-[1.15] tracking-[0.08em] text-white transition-colors duration-300 overflow-visible pr-2 ${robot.hoverTextColor}`}
                  style={{ fontFamily: '"Supercharge Straight Expand", sans-serif' }}
                >
                  {robot.name.toLowerCase()}
                </h3>
                <div
                  className={`mt-4 flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-white/60 transition-colors duration-300 ${robot.hoverTextColor}`}
                  style={{ fontVariantCaps: "all-small-caps" }}
                >
                  <span>View Details</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                </div>
              </div>

              {/* Hover glow (eased radial wash, no circular blur blob) */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(ellipse 65% 55% at 96% 4%, ${robot.accentColor} 0%, transparent 72%)`,
                }}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentRobots;
