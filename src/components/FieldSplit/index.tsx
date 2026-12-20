"use client";

import Link from "next/link";
import Image from "next/image";
import { TEAM_STATS } from "@/data/teamStats";
import { NETWORK_COUNTRY_COUNT, NETWORK_TEAM_COUNT } from "@/data/network";

export default function FieldSplit() {
  return (
    <section className="relative py-10 md:py-14">
      <div className="container relative z-10">
        <div
          className="mb-6 flex items-center gap-3 text-[13px] font-semibold tracking-[0.16em] text-white/60"
          style={{ fontVariantCaps: "all-small-caps" }}
        >
          <span className="font-num text-[#FFBA24]">01</span> <span>What We Build</span>
        </div>

        <div className="reveal-stagger grid items-stretch gap-6 lg:grid-cols-2">
          {/* On the Field */}
          <div className="glass-panel-strong group relative flex flex-col justify-between overflow-hidden rounded-[32px] p-6 sm:p-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5">
            <div className="relative z-10">
              <div
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FFBA24]/30 bg-[#FFBA24]/10 px-3.5 py-1 text-[12px] font-semibold tracking-[0.14em] text-[#FFD876]"
                style={{ fontVariantCaps: "all-small-caps" }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFBA24]" />
                On the Field
              </div>

              <h2
                className="text-[clamp(1.48rem,6.5vw,2.25rem)] sm:text-4xl lowercase !leading-[1.12] tracking-[0.06em] text-white overflow-visible pr-2"
                style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
              >
                custom robots, <span className="text-[#FFBA24]">built in-house.</span>
              </h2>

              <p className="mt-4 max-w-[54ch] text-sm sm:text-base leading-relaxed text-white/75">
                Every season we design, build, wire, and program a new 18-inch competition robot at
                GSSM, from turreted passthrough shooters like Botsune Miku II to custom drivetrains
                and autonomous vision.
              </p>

              <div className="mt-6 grid grid-cols-2 items-stretch gap-3">
                <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 sm:p-4">
                  <div className="stat-num text-[clamp(1.05rem,4.4vw,1.5rem)] sm:text-2xl text-[#FFBA24] whitespace-nowrap">2x sc</div>
                  <div
                    className="mt-1.5 text-[11.5px] sm:text-xs font-medium leading-snug tracking-[0.06em] text-white/65"
                    style={{ fontVariantCaps: "all-small-caps" }}
                  >
                    State Champion &amp; INSPIRE Winner
                  </div>
                </div>
                <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 sm:p-4">
                  <div className="stat-num text-[clamp(1.05rem,4.4vw,1.5rem)] sm:text-2xl text-white whitespace-nowrap">1st</div>
                  <div
                    className="mt-1.5 text-[11.5px] sm:text-xs font-medium leading-snug tracking-[0.06em] text-white/65"
                    style={{ fontVariantCaps: "all-small-caps" }}
                  >
                    Canadian Rockies Premier Event
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-8 flex min-h-[48px] flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-xl border border-white/15 bg-black/40 p-1">
                  <Image
                    src="/images/robot/render/Miku2_poster.webp"
                    alt="Botsune Miku II render"
                    fill
                    className="object-contain"
                    sizes="48px"
                  />
                </div>
                <div className="text-xs">
                  <div className="font-semibold text-white">Botsune Miku II</div>
                  <div
                    className="font-num text-[11.5px] font-medium tracking-[0.06em] text-white/60"
                    style={{ fontVariantCaps: "all-small-caps" }}
                  >
                    2025-26 Decode Flagship
                  </div>
                </div>
              </div>
              <Link href="/robot/" className="glass-btn-ghost whitespace-nowrap !py-2.5 !px-5 !text-xs">
                Explore Robots →
              </Link>
            </div>
          </div>

          {/* Off the Field */}
          <div className="glass-panel-strong group relative flex flex-col justify-between overflow-hidden rounded-[32px] p-6 sm:p-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5">
            <div className="relative z-10">
              <div
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1 text-[12px] font-semibold tracking-[0.14em] text-white/85"
                style={{ fontVariantCaps: "all-small-caps" }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                Off the Field
              </div>

              <h2
                className="text-[clamp(1.48rem,6.5vw,2.25rem)] sm:text-4xl lowercase !leading-[1.12] tracking-[0.06em] text-white overflow-visible pr-2"
                style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
              >
                open tools &amp; <span className="text-[#FFBA24]">community impact.</span>
              </h2>

              <p className="mt-4 max-w-[54ch] text-sm sm:text-base leading-relaxed text-white/75">
                Between tournaments we publish our Onshape CAD assemblies and competition
                codebases, maintain DragonScouter and GDocs for other teams, and run workshops
                through LearnFIRST and #FIRSTLikeaGirl.
              </p>

              <div className="mt-6 grid grid-cols-2 items-stretch gap-3">
                <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 sm:p-4">
                  <div className="stat-num text-[clamp(1.05rem,4.4vw,1.5rem)] sm:text-2xl text-[#FFBA24] whitespace-nowrap">
                    {TEAM_STATS.outreachHoursShort.replace(/0/g, "o")}
                  </div>
                  <div
                    className="mt-1.5 text-[11.5px] sm:text-xs font-medium leading-snug tracking-[0.06em] text-white/65"
                    style={{ fontVariantCaps: "all-small-caps" }}
                  >
                    Outreach &amp; Mentoring Hours
                  </div>
                </div>
                <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 sm:p-4">
                  <div className="stat-num text-[clamp(1.05rem,4.4vw,1.5rem)] sm:text-2xl text-white whitespace-nowrap">
                    {NETWORK_TEAM_COUNT}
                  </div>
                  <div
                    className="mt-1.5 text-[11.5px] sm:text-xs font-medium leading-snug tracking-[0.06em] text-white/65"
                    style={{ fontVariantCaps: "all-small-caps" }}
                  >
                    Allied Teams Across {NETWORK_COUNTRY_COUNT} Countries
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-8 flex min-h-[48px] flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
              <Link href="/open-source/" className="glass-btn-solid whitespace-nowrap !py-2.5 !px-5 !text-xs">
                Open Source →
              </Link>
              <Link href="/outreach/" className="glass-btn-ghost whitespace-nowrap !py-2.5 !px-5 !text-xs">
                Our Outreach
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
