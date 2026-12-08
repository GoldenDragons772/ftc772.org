"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";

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
    desc: "Custom CNC metal, electronics, sensors, and prototyping materials so we can design, machine, and iterate all season.",
  },
  {
    title: "Competition & Travel",
    desc: "Event registration, shipping, and student travel that take our team to qualifiers, SC State, and World Championship.",
  },
  {
    title: "Open Tools & Outreach",
    desc: "Free public CAD & code repositories, scouting tools, and hands-on STEM camps reaching 500+ students across South Carolina.",
  },
];

export function PartnerMarquee() {
  return (
    <div className="glass-panel !rounded-none border-y border-white/10 py-7 sm:py-9">
      <div className="container mb-5 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FFBA24]">
          ● Backed By Our Sponsors
        </p>
        <Link
          href="/sponsor/"
          className="text-xs font-medium uppercase tracking-[0.15em] text-white/60 hover:text-[#FFBA24] transition-colors"
        >
          Become a Partner →
        </Link>
      </div>
      <div className="marquee-viewport py-2">
        <div className="marquee-track items-center">
          {[...sponsors, ...sponsors].map((s, i) => (
            <Link
              key={i}
              href="/sponsor/"
              aria-label={`View ${s.name} sponsorship details`}
              className="group flex h-20 sm:h-24 md:h-28 w-44 sm:w-52 md:w-60 flex-shrink-0 items-center justify-center px-4 transition-transform duration-300 hover:scale-110"
            >
              <div className="relative h-14 sm:h-16 md:h-20 w-36 sm:w-44 md:w-52 flex items-center justify-center">
                <Image
                  src={s.src}
                  alt={s.name}
                  fill
                  sizes="(max-width: 640px) 180px, (max-width: 768px) 220px, 260px"
                  className="object-contain object-center brightness-0 invert opacity-75 transition-all duration-300 group-hover:opacity-100 drop-shadow-[0_0_12px_rgba(255,255,255,0.15)]"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

const SponsorBand = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal-up").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Where Your Support Goes (Hivemind-inspired 3-column breakdown) */}
      <section className="relative overflow-hidden py-10 md:py-14">
        <div className="container relative z-10">
          <div className="glass-panel mb-8 inline-block max-w-2xl rounded-[28px] px-6 py-5 sm:px-8 sm:py-6">
            <div className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
              <span className="text-[#FFBA24]">07</span> Where Your Support Goes
            </div>
            <h2
              className="text-3xl lowercase leading-[1.02] tracking-[0.06em] md:text-4xl lg:text-5xl"
              style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
            >
              <span className="text-white">built by students,</span>{" "}
              <span className="text-[#FFBA24]">fueled by partners.</span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {supportPillars.map((pillar, i) => (
              <div key={i} className="glass-panel rounded-[26px] p-7">
                <div className="mb-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[#FFBA24]">
                  0{i + 1}
                </div>
                <h3
                  className="text-xl lowercase tracking-[0.06em] text-white"
                  style={{ fontFamily: '"Supercharge Straight Expand", sans-serif' }}
                >
                  {pillar.title.toLowerCase()}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsor CTA Band */}
      <section className="relative overflow-hidden py-12 md:py-16">
        <div className="container relative z-10">
          <div className="reveal-up glass-panel-strong flex flex-col items-center gap-10 rounded-[32px] px-8 sm:px-12 py-16 md:py-20 text-center md:flex-row md:justify-between md:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Image
                src="/images/logo/logo.png"
                alt="Golden Dragons logo"
                width={64}
                height={64}
                className="flex-shrink-0"
              />
              <div>
                <div className="mb-4 sm:mb-5 flex items-center justify-center md:justify-start gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                  <span className="text-[#FFBA24]">08</span> Sponsor the season
                </div>
                <h2
                  className="text-3xl lowercase leading-[1.05] tracking-[0.06em] md:text-4xl lg:text-5xl mb-3 md:mb-0"
                  style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
                >
                  <span className="text-white">fund our journey</span>
                  <br />
                  <span className="text-[#FFBA24]">around the world.</span>
                </h2>
              </div>
            </div>
            <div className="flex flex-wrap justify-center md:justify-end gap-4 mt-3 md:mt-0">
              <Link href="/sponsor/" className="glass-btn-solid">
                Become a Sponsor <span className="text-lg">→</span>
              </Link>
              <Link
                href="/contact/"
                className="glass-btn-ghost"
              >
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
