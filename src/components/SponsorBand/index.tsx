"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { TEAM_STATS } from "@/data/teamStats";

const sponsors = [
  { name: "GSSM", src: "/images/brands/gssm.png" },
  { name: "Duke Energy", src: "/images/brands/dukeEnergy.png" },
  { name: "Anderson Brass", src: "/images/brands/andersonbrass.png" },
  { name: "Foundation", src: "/images/brands/foundation.png" },
  { name: "ISI", src: "/images/brands/isi.png" },
  { name: "Sarji Law", src: "/images/brands/sarjilaw.png" },
  { name: "SC Admin", src: "/images/brands/scadmin.png" },
  { name: "Transnetyx", src: "/images/brands/transnetyx.png" },
  { name: "USCBH", src: "/images/brands/USCBH.png" },
];

const supportPillars = [
  {
    title: "Parts & Fabrication",
    desc: "Vendor hardware and parts from goBILDA, MiSUMI, REV Robotics, and Amazon for our season builds.",
  },
  {
    title: "Competition & Travel",
    desc: "Transportation, lodging, meals, and event travel for qualifiers, SC State, World Championship, and offseason invitationals.",
  },
  {
    title: "Open Tools & Outreach",
    desc: `Public CAD and code, scouting tools, and free STEM outreach reaching ${TEAM_STATS.studentsReached} students across SC.`,
  },
];

export function PartnerMarquee() {
  return (
    <div className="glass-panel glass-banner !rounded-none border-y border-white/10 py-7 sm:py-9">
      <div className="container mb-5 flex flex-col xs:flex-row xs:items-center justify-between gap-2">
        <p
          className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.18em] text-[#FFBA24]"
          style={{ fontVariantCaps: "all-small-caps" }}
        >
          <span className="h-2 w-2 rounded-full bg-[#FFBA24] flex-shrink-0" aria-hidden="true" />
          <span>Backed By Our Sponsors</span>
        </p>
        <Link
          href="/sponsor/"
          style={{ fontVariantCaps: "all-small-caps" }}
          className="text-[13px] font-semibold tracking-[0.12em] text-white/70 hover:text-[#FFBA24] transition-colors whitespace-nowrap self-start xs:self-auto"
        >
          Become a Partner →
        </Link>
      </div>
      <div className="marquee-viewport py-2">
        <div className="marquee-track items-center" style={{ gap: 0 }}>
          {/* Primary set (trailing padding equals gap so -50% loop wrap is pixel-exact) */}
          <div className="flex items-center shrink-0 gap-10 pr-10 sm:gap-14 sm:pr-14 md:gap-[4.5rem] md:pr-[4.5rem]">
            {sponsors.map((s, i) => (
              <Link
                key={`primary-${i}`}
                href="/sponsor/"
                aria-label={`View ${s.name} sponsorship details`}
                className="group flex h-20 sm:h-24 md:h-28 w-40 sm:w-52 md:w-60 flex-shrink-0 items-center justify-center px-3 sm:px-4 transition-transform duration-300 hover:scale-[1.04]"
              >
                <div className="relative h-14 sm:h-16 md:h-20 w-36 sm:w-44 md:w-52 flex items-center justify-center">
                  <Image
                    src={s.src}
                    alt={s.name}
                    fill
                    sizes="(max-width: 640px) 160px, (max-width: 768px) 220px, 260px"
                    className="object-contain object-center brightness-0 invert opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>
              </Link>
            ))}
          </div>
          {/* Seamless clone set — hidden from screen readers and keyboard focus */}
          <div
            className="flex items-center shrink-0 gap-10 pr-10 sm:gap-14 sm:pr-14 md:gap-[4.5rem] md:pr-[4.5rem]"
            aria-hidden="true"
          >
            {sponsors.map((s, i) => (
              <Link
                key={`clone-${i}`}
                href="/sponsor/"
                tabIndex={-1}
                className="group flex h-20 sm:h-24 md:h-28 w-40 sm:w-52 md:w-60 flex-shrink-0 items-center justify-center px-3 sm:px-4 transition-transform duration-300 hover:scale-[1.04]"
              >
                <div className="relative h-14 sm:h-16 md:h-20 w-36 sm:w-44 md:w-52 flex items-center justify-center">
                  <Image
                    src={s.src}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 160px, (max-width: 768px) 220px, 260px"
                    className="object-contain object-center brightness-0 invert opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const SponsorBand = () => {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal-up");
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
    <>
      {/* Where Your Support Goes */}
      <section className="relative overflow-x-clip py-10 md:py-14">
        <div className="container relative z-10">
          <div className="mb-8 max-w-2xl">
            <div
              className="mb-3 flex items-center gap-3 text-[13px] font-semibold tracking-[0.16em] text-white/60"
              style={{ fontVariantCaps: "all-small-caps" }}
            >
              <span className="font-num text-[#FFBA24]">07</span> <span>Where Your Support Goes</span>
            </div>
            <h2
              className="text-[clamp(1.6rem,7vw,2.75rem)] md:text-4xl lg:text-5xl lowercase leading-[1.08] tracking-[0.06em] overflow-visible pr-2"
              style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
            >
              <span className="text-white">built by students,</span>{" "}
              <span className="text-[#FFBA24]">backed by partners.</span>
            </h2>
          </div>

          <div className="grid items-stretch gap-5 md:grid-cols-3">
            {supportPillars.map((pillar, i) => (
              <div key={i} className="glass-panel flex h-full flex-col rounded-[26px] p-6 sm:p-7">
                <h3
                  className="text-lg lg:text-xl lowercase leading-[1.15] tracking-[0.06em] text-[#FFBA24] overflow-visible pr-2"
                  style={{ fontFamily: '"Supercharge Straight Expand", sans-serif' }}
                >
                  {pillar.title.toLowerCase()}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsor CTA Band — symmetrical button alignment */}
      <section className="relative overflow-x-clip py-12 md:py-16">
        <div className="container relative z-10">
          <div className="reveal-up glass-panel-strong flex flex-col items-center gap-8 lg:gap-10 rounded-[32px] px-6 sm:px-10 lg:px-12 py-12 sm:py-14 md:py-16 text-center lg:flex-row lg:justify-between lg:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Image
                src="/images/logo/logo.png"
                alt="Golden Dragons logo"
                width={64}
                height={64}
                className="h-16 w-16 flex-shrink-0"
              />
              <div>
                <div
                  className="mb-3 flex items-center justify-center lg:justify-start gap-3 text-[13px] font-semibold tracking-[0.16em] text-white/60"
                  style={{ fontVariantCaps: "all-small-caps" }}
                >
                  <span className="font-num text-[#FFBA24]">08</span> <span>Sponsor the Season</span>
                </div>
                <h2
                  className="text-[clamp(1.65rem,7.2vw,2.75rem)] md:text-4xl lg:text-5xl lowercase leading-[1.08] tracking-[0.06em] overflow-visible pr-2"
                  style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
                >
                  <span className="text-white">help fund</span>
                  <br />
                  <span className="text-[#FFBA24]">our next season.</span>
                </h2>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto flex-shrink-0">
              <Link href="/sponsor/" className="glass-btn-solid whitespace-nowrap sm:min-w-[215px] max-sm:!px-5 max-sm:!py-3 max-sm:!text-xs">
                Become a Sponsor <span aria-hidden="true">→</span>
              </Link>
              <Link href="/contact/" className="glass-btn-ghost whitespace-nowrap sm:min-w-[180px] max-sm:!px-5 max-sm:!py-3 max-sm:!text-xs">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SponsorBand;
