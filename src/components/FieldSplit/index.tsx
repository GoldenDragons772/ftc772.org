"use client";

import Link from "next/link";
import Image from "next/image";

export default function FieldSplit() {
  return (
    <section className="relative py-10 md:py-14">
      <div className="container relative z-10">
        <div className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
          <span className="text-[#FFBA24]">01</span> What We Build
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* On the Field */}
          <div className="glass-panel-strong group relative flex flex-col justify-between overflow-hidden rounded-[32px] p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1">
            <div className="relative z-10">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FFBA24]/30 bg-[#FFBA24]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFD876]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFBA24]" />
                On the Field
              </div>

              <h2
                className="text-3xl lowercase leading-[1.05] tracking-[0.06em] text-white sm:text-4xl"
                style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
              >
                custom robots, <span className="text-[#FFBA24]">built in-house.</span>
              </h2>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/75">
                Every season our students design, machine, wire, and program a new competition robot
                from scratch—from turreted passthrough shooters like Botsune Miku II to custom
                drivetrains and autonomous vision pipelines.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="glass-panel rounded-2xl p-4">
                  <div className="text-xl font-bold text-[#FFBA24]" style={{ fontFamily: '"Supercharge Expand", sans-serif' }}>
                    2x sc
                  </div>
                  <div className="mt-1 text-xs text-white/60">State Champion &amp; INSPIRE Winner</div>
                </div>
                <div className="glass-panel rounded-2xl p-4">
                  <div className="text-xl font-bold text-white" style={{ fontFamily: '"Supercharge Expand", sans-serif' }}>
                    1st
                  </div>
                  <div className="mt-1 text-xs text-white/60">Canadian Rockies Premier Event</div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-white/15 bg-black/30 p-1">
                  <Image
                    src="/images/robot/render/Miku2_poster.webp"
                    alt="Botsune Miku II"
                    fill
                    className="object-contain"
                    sizes="48px"
                  />
                </div>
                <div className="text-xs">
                  <div className="font-semibold text-white">Botsune Miku II</div>
                  <div className="text-white/50">2025–26 Decode Flagship</div>
                </div>
              </div>
              <Link href="/robot/" className="glass-btn-ghost !py-2.5 !px-5 !text-xs">
                Explore Robots →
              </Link>
            </div>
          </div>

          {/* Off the Field */}
          <div className="glass-panel-strong group relative flex flex-col justify-between overflow-hidden rounded-[32px] p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1">
            <div className="relative z-10">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                Off the Field
              </div>

              <h2
                className="text-3xl lowercase leading-[1.05] tracking-[0.06em] text-white sm:text-4xl"
                style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
              >
                open tools &amp; <span className="text-[#FFBA24]">community impact.</span>
              </h2>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/75">
                Between tournaments we share our full Onshape CAD assemblies and competition
                codebases publicly, build free FTC scouting &amp; documentation tools, and mentor
                hundreds of students through LearnFIRST and FIRST Like a Girl.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="glass-panel rounded-2xl p-4">
                  <div className="text-xl font-bold text-[#FFBA24]" style={{ fontFamily: '"Supercharge Expand", sans-serif' }}>
                    7.5k+
                  </div>
                  <div className="mt-1 text-xs text-white/60">Outreach &amp; Mentoring Hours</div>
                </div>
                <div className="glass-panel rounded-2xl p-4">
                  <div className="text-xl font-bold text-white" style={{ fontFamily: '"Supercharge Expand", sans-serif' }}>
                    21
                  </div>
                  <div className="mt-1 text-xs text-white/60">Allied Teams Across 6 Countries</div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
              <Link href="/open-source/" className="glass-btn-solid !py-2.5 !px-5 !text-xs">
                Open Source →
              </Link>
              <Link href="/outreach/" className="glass-btn-ghost !py-2.5 !px-5 !text-xs">
                Our Outreach
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
