"use client";

import Link from "next/link";
import { useEffect } from "react";
import HexagonWaterfall from "./HexagonWaterfall";
import { ACTIVE_ROSTER_COUNT } from "@/data/teamStats";

const paths = [
  {
    tag: "For Students",
    title: "Meet the Team",
    description:
      `${ACTIVE_ROSTER_COUNT} GSSM students working on CAD, manufacturing, software, and outreach out of Hartsville.`,
    href: "/team",
  },
  {
    tag: "For the Curious",
    title: "See the Robots",
    description:
      "Every bot from Giles Corey to Botsune Miku II — specs, competition results, and how each season evolved.",
    href: "/robot",
  },
  {
    tag: "For Sponsors",
    title: "Fuel the Dragons",
    description:
      "Help cover hardware, field elements, and competition travel. 501(c)(3) tax-deductible tiers starting at $100.",
    href: "/sponsor",
  },
];

const PathCards = () => {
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
        <div>
          <div
            className="mb-4 flex items-center gap-3 text-[13px] font-semibold tracking-[0.16em] text-white/60"
            style={{ fontVariantCaps: "all-small-caps" }}
          >
            <span className="font-num text-[#FFBA24]">03</span> <span>Start Here</span>
          </div>
          <h2
            className="text-[clamp(1.85rem,8.4vw,3rem)] md:text-5xl lg:text-6xl lowercase leading-[1.05] tracking-[0.06em] overflow-visible pr-2"
            style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
          >
            <span className="text-white">explore</span>
            <br />
            <span className="text-[#FFBA24]">our team.</span>
          </h2>
        </div>

        <div className="reveal-stagger mt-12 grid items-stretch gap-5 md:grid-cols-3">
          {paths.map((path, i) => (
            <Link
              key={i}
              href={path.href}
              className="path-card glass-panel group relative flex min-h-[290px] lg:min-h-[320px] flex-col justify-between overflow-hidden rounded-[34px] p-6 lg:p-8"
            >
              <HexagonWaterfall />

              <div className="relative z-10 flex items-start justify-between gap-3">
                <span
                  className="text-[12px] font-semibold tracking-[0.14em] text-white/55 transition-colors duration-200 ease-out group-hover:text-black/75"
                  style={{ fontVariantCaps: "all-small-caps" }}
                >
                  {path.tag}
                </span>
                <div className="path-arrow relative z-20 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white/75 transition-[background-color,border-color,color,box-shadow] duration-200 ease-out group-hover:border-black/30 group-hover:bg-black group-hover:text-[#FFBA24] group-hover:shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transform origin-center transition-transform duration-200 ease-out group-hover:-rotate-45"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>
              </div>
              <div className="relative z-10">
                <h3
                  className="mb-3 text-[clamp(1.45rem,6vw,1.9rem)] md:text-[1.4rem] lg:text-[1.75rem] xl:text-[2.15rem] lowercase leading-[1.12] tracking-[0.06em] text-white transition-colors duration-200 ease-out group-hover:text-black drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] group-hover:drop-shadow-none overflow-visible pr-2"
                  style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
                >
                  {path.title.toLowerCase()}
                </h3>
                <p className="text-sm leading-relaxed text-white/70 transition-colors duration-200 ease-out group-hover:text-black/85 group-hover:font-medium drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)] group-hover:drop-shadow-none">
                  {path.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PathCards;
