"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import OutreachSignupModals, { OutreachModalType } from "@/components/OutreachSection/OutreachSignupModals";
import OutreachSideNav from "@/components/OutreachSection/OutreachSideNav";
import OutreachScrollTheme from "@/components/OutreachSection/OutreachScrollTheme";
import "./outreach.css";

function BridgeAccentTrace() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 40"
      fill="none"
      className="pointer-events-none mx-auto mb-5 h-6 w-full max-w-md opacity-80"
    >
      <path
        d="M8 20 H210 L228 8 H412 L430 20 H632"
        stroke="var(--or-p)"
        strokeWidth="1.25"
        strokeOpacity="0.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M96 30 H248 L264 20 H376 L392 30 H544"
        stroke="var(--or-s)"
        strokeWidth="1"
        strokeOpacity="0.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="320" cy="8" r="2.75" fill="var(--or-p)" fillOpacity="0.85" />
      <circle cx="228" cy="8" r="2" fill="var(--or-s)" fillOpacity="0.7" />
      <circle cx="412" cy="8" r="2" fill="var(--or-s)" fillOpacity="0.7" />
    </svg>
  );
}

export default function OutreachPage() {
  const themeRootRef = useRef<HTMLDivElement>(null);
  const [activeSectionId, setActiveSectionId] = useState<string>("learnfirst");
  const [activeModal, setActiveModal] = useState<OutreachModalType>(null);

  return (
    <div ref={themeRootRef} className="outreach-theme-root relative overflow-x-clip">
      <OutreachScrollTheme
        rootRef={themeRootRef}
        onActiveSectionChange={setActiveSectionId}
      />

      {/* Fixed 100svh scroll-interpolated background gradient + subtle geometric grid */}
      <div aria-hidden="true" className="outreach-ambient-bg" />

      <div className="relative z-10">
        <OutreachSideNav activeId={activeSectionId} onOpenModal={setActiveModal} />

        {/* ─── INITIATIVE I: LearnFIRST ─── */}
        <section
          id="learnfirst"
          className="relative flex min-h-[88svh] items-center justify-center overflow-hidden bg-transparent pt-28 pb-20 select-none scroll-mt-24"
        >
          {/* ─── LearnFIRST Hero Background Splash Art ─── */}
          {/* Top-Left Red Fluid Splash & Interlocking Gears */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 w-[200px] sm:w-[400px] lg:w-[500px] h-[200px] sm:h-[400px] lg:h-[500px] z-0"
          >
            <svg
              className="absolute top-0 left-0 w-[180px] sm:w-[360px] lg:w-[440px] drop-shadow-[0_15px_35px_rgba(229,34,67,0.38)]"
              viewBox="0 0 500 500"
              fill="#E52243"
              fillOpacity={0.88}
            >
              <path d="M0,0 L500,0 C450,110 320,60 260,180 C200,300 130,340 0,440 Z" />
            </svg>
            <svg
              className="hidden sm:block absolute top-8 left-6 w-28 h-28 text-black/35 motion-safe:animate-[spin_40s_linear_infinite]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5m7.43-2.92c.04-.3.07-.61.07-.92 0-.31-.03-.62-.07-.92l2.09-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 13.5 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.05 11.66c-.04.3-.07.61-.07.92 0 .31.03.62.07.92L1.96 15.13c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.31.61.22l2.49-1c.52.39 1.06.73 1.69.98l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.25 1.17-.59 1.69-.98l2.49 1c.22.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.09-1.63Z" />
            </svg>
            <svg
              className="hidden sm:block absolute top-24 left-36 w-20 h-20 text-black/30 motion-safe:animate-[spin_30s_linear_infinite_reverse]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5m7.43-2.92c.04-.3.07-.61.07-.92 0-.31-.03-.62-.07-.92l2.09-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 13.5 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.05 11.66c-.04.3-.07.61-.07.92 0 .31.03.62.07.92L1.96 15.13c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.31.61.22l2.49-1c.52.39 1.06.73 1.69.98l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.25 1.17-.59 1.69-.98l2.49 1c.22.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.09-1.63Z" />
            </svg>
          </div>

          {/* Top-Right Subtle Industrial Gear */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 w-56 h-56 opacity-15 z-0 hidden md:block"
          >
            <svg
              className="w-48 h-48 text-white/50 ml-auto motion-safe:animate-[spin_60s_linear_infinite]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5m7.43-2.92c.04-.3.07-.61.07-.92 0-.31-.03-.62-.07-.92l2.09-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 13.5 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.05 11.66c-.04.3-.07.61-.07.92 0 .31.03.62.07.92L1.96 15.13c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.31.61.22l2.49-1c.52.39 1.06.73 1.69.98l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.25 1.17-.59 1.69-.98l2.49 1c.22.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.09-1.63Z" />
            </svg>
          </div>

          {/* Bottom-Right Blue Fluid Splash & Gear */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 w-[200px] sm:w-[400px] lg:w-[500px] h-[200px] sm:h-[400px] lg:h-[500px] z-0"
          >
            <svg
              className="absolute bottom-0 right-0 w-[180px] sm:w-[360px] lg:w-[440px] drop-shadow-[0_-15px_35px_rgba(0,112,210,0.38)]"
              viewBox="0 0 500 500"
              fill="#0070D2"
              fillOpacity={0.88}
              style={{ transform: "scaleX(-1) scaleY(-1)" }}
            >
              <path d="M0,0 L500,0 C450,110 320,60 260,180 C200,300 130,340 0,440 Z" />
            </svg>
            <svg
              className="hidden sm:block absolute bottom-8 right-8 w-24 h-24 text-black/35 motion-safe:animate-[spin_35s_linear_infinite]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5m7.43-2.92c.04-.3.07-.61.07-.92 0-.31-.03-.62-.07-.92l2.09-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 13.5 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.05 11.66c-.04.3-.07.61-.07.92 0 .31.03.62.07.92L1.96 15.13c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.31.61.22l2.49-1c.52.39 1.06.73 1.69.98l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.25 1.17-.59 1.69-.98l2.49 1c.22.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.09-1.63Z" />
            </svg>
          </div>

          {/* Bottom-Left STEM Line-Art Doodles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 left-10 z-0 hidden md:block w-80 h-80 opacity-65"
          >
            <svg className="absolute bottom-44 left-12 w-16 h-16 text-[#FFBA24]/75" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-1 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
              <path d="M9 18h6" />
              <path d="M10 22h4" />
            </svg>
            <svg className="absolute bottom-4 left-4 w-32 h-32 text-white/60 drop-shadow-[0_10px_24px_rgba(0,0,0,0.6)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="10" rx="2" />
              <circle cx="12" cy="5" r="2" />
              <path d="M12 7v4" />
              <line x1="8" y1="16" x2="8" y2="16.01" />
              <line x1="16" y1="16" x2="16" y2="16.01" />
              <circle cx="12" cy="5" r="1.2" fill="#E52243" stroke="none" />
            </svg>
          </div>
          {/* ─── CENTRAL HERO CONTENT ─── */}
          <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 text-center">
            {/* Initiative I Tagline Badge */}
            <div className="outreach-eyebrow-pill mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5">
              <span
                className="h-2 w-2 flex-shrink-0 rounded-full"
                style={{ backgroundColor: "var(--or-p)" }}
              />
              <span
                className="font-sans text-[11px] sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.14em]"
                style={{ color: "var(--or-text)" }}
              >
                Outreach Initiative I · <span className="normal-case">LearnFIRST</span>
              </span>
            </div>

            {/* ─── ACTUAL CONSTRUCTED LearnFIRST LOGO ─── */}
            <div className="group relative flex flex-col items-center justify-center cursor-default pt-2 sm:pt-4">
              <div
                className="relative inline-flex flex-col items-start select-none w-[min(280px,calc(100vw-2.5rem))] sm:w-[440px] md:w-[560px] lg:w-[640px]"
                style={{ containerType: "inline-size" }}
              >
                <div
                  className="pointer-events-none relative z-10 pl-[5.6%] mb-[0.6%] tracking-[-0.02em]"
                  style={{
                    fontFamily: "'Spicy Sale', cursive, sans-serif",
                    fontSize: "14cqw",
                    lineHeight: 0.95,
                    filter: "drop-shadow(0 4px 10px rgba(0, 0, 0, 0.65))",
                  }}
                >
                  <span
                    className="inline-block bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(90deg, #FF2A52 0%, #FF6B8B 22%, #FFAAC0 35%, #FFFFFF 50%, #BCE0FF 68%, #47A7FF 84%, #0073E6 100%)",
                    }}
                  >
                    LEARN
                  </span>
                </div>

                <img
                  src="/images/logo/first.png"
                  alt="FIRST Logo"
                  className="w-full h-auto object-contain drop-shadow-[0_16px_36px_rgba(0,0,0,0.9)]"
                />
              </div>
            </div>

            {/* Unboxed Plain-Text Primary Heading Directly on Background */}
            <div className="mt-8 max-w-3xl">
              <h1 className="font-display lowercase text-xl sm:text-3xl lg:text-4xl text-white tracking-[0.04em] leading-[1.18] pr-1">
                <span style={{ color: "var(--or-text)" }}>robotics</span> for everyone,{" "}
                <span className="text-[#FFD876]">everywhere</span>.
              </h1>
              <p className="mt-4 mx-auto max-w-[60ch] font-sans text-base sm:text-lg text-white/75 leading-relaxed font-normal">
                Connecting FLL, FTC, and FRC teams through open guides, workshops, and peer mentoring.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 font-sans">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSfuT_VqdRqk0dqTzB9s7Z0ofqE1BcNTjCJSkl6wF_Wl5o_LRQ/viewform?usp=header"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-btn-solid normal-case [font-variant-caps:all-small-caps] !py-2.5 !px-5 sm:!py-3 sm:!px-7 !text-xs whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
              >
                Become an Ambassador
              </a>
              <a
                href="https://instagram.com/learnfirstrobotics"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-btn-ghost normal-case !py-2.5 !px-5 sm:!py-3 sm:!px-7 !text-xs whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
              >
                @learnfirstrobotics
              </a>
            </div>

            {/* Bottom Presentation Badge */}
            <div
              className="mt-10 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-2xl border bg-[#0E0D0B]/90 px-4 sm:px-5 py-2.5 text-center transition-colors font-sans"
              style={{
                borderColor: "rgba(var(--or-p-rgb), 0.28)",
                boxShadow: "0 12px 30px rgba(var(--or-p-rgb), 0.14)",
              }}
            >
              <img
                src="/images/logo/logo.png"
                alt="FTC 772 Golden Dragons"
                className="h-6 w-6 object-contain"
              />
              <span className="text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.1em] text-white/80">
                Presented by FTC <span className="font-num">772</span>
              </span>
              <span className="text-white/30" aria-hidden="true">•</span>
              <span className="text-sm font-bold text-[#FFBA24]">
                Golden Dragons
              </span>
            </div>
          </div>
        </section>

        {/* ─── SECTION 2: OFFICIAL BRAND POSTER & MISSION STATEMENT ─── */}
        <section id="mission-statement" className="relative py-24 bg-transparent">
          <div className="outreach-divider-eased absolute top-0 left-0 right-0" />
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
              {/* Left: The Official Poster Image in a Floating Showcase Card */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative group w-full max-w-[380px]">
                  <div
                    className="relative overflow-hidden rounded-2xl border bg-black/65 p-2.5 transition-transform duration-300 group-hover:-translate-y-1"
                    style={{
                      borderColor: "rgba(var(--or-p-rgb), 0.34)",
                      boxShadow: "0 24px 56px rgba(12, 8, 2, 0.6), 0 12px 38px rgba(var(--or-p-rgb), 0.22)",
                    }}
                  >
                    <img
                      src="/images/outreach/learnfirst-hero.png"
                      alt="LearnFIRST Official Brand Poster"
                      className="w-full h-auto rounded-xl object-cover shadow-inner"
                    />
                    <div className="mt-3 px-2 py-1 flex items-center justify-between gap-2 font-sans text-xs">
                      <span className="font-semibold [font-variant-caps:all-small-caps] tracking-[0.08em] text-white/75">
                        Official Brand Poster
                      </span>
                      <span className="font-num font-bold whitespace-nowrap" style={{ color: "var(--or-text)" }}>
                        FTC 772
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Mission Statement Beside the Official Brand Poster */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="self-start mb-6">
                  <span
                    className="font-sans text-xs sm:text-sm font-semibold [font-variant-caps:all-small-caps] tracking-[0.18em] block mb-2"
                    style={{ color: "var(--or-text)" }}
                  >
                    Our Mission
                  </span>

                  <h2 className="font-display lowercase text-2xl sm:text-4xl lg:text-[42px] text-white leading-[1.12] tracking-[0.04em] pr-1">
                    Raising the Bar for STEM
                  </h2>
                </div>

                {/* Mission Statement Glass Card */}
                <div className="glass-panel outreach-card-reactive relative rounded-2xl p-5 sm:p-9">
                  <p className="font-sans text-white/90 text-base sm:text-lg leading-relaxed font-normal max-w-[60ch] relative z-10">
                    We started an initiative aimed to help bridge the knowledge gap between FIRST Robotics Teams! We believe that creating unity between the 3 FIRST Programs is vital to everyone&apos;s success.
                  </p>
                </div>

                {/* Tagline footer badge (sibling outside .glass-panel) */}
                <div className="glass-pill mt-6 inline-flex self-start items-center gap-2 rounded-full px-4 py-2 font-sans text-xs sm:text-[13px] text-white/80">
                  <span style={{ color: "var(--or-text)" }} aria-hidden="true">★</span>
                  <span>Bridging FLL, FTC, and FRC through open knowledge &amp; community</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SECTION 3: OUR PROGRAMS ─── */}
        <section className="py-20 sm:py-24 bg-transparent">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
              <span
                className="font-sans text-xs sm:text-sm font-semibold [font-variant-caps:all-small-caps] tracking-[0.18em]"
                style={{ color: "var(--or-text)" }}
              >
                What We Do
              </span>
              <h2 className="mt-2 font-display lowercase text-2xl sm:text-4xl lg:text-[42px] text-white leading-[1.12] tracking-[0.04em] pr-1">
                Our Programs
              </h2>
              <p className="mt-3 font-sans text-white/70 text-base leading-relaxed">
                Connecting young engineers across FIRST programs with real-world guidance and hands-on experiences.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
              {/* Program 1: FLL & FTC Team Mentorship */}
              <div className="glass-panel outreach-card-reactive group relative rounded-2xl p-5 sm:p-8 flex flex-col hover:-translate-y-1">
                <div
                  className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-105"
                  style={{
                    backgroundColor: "rgba(var(--or-p-rgb), 0.16)",
                    color: "var(--or-text)",
                    border: "1px solid rgba(var(--or-p-rgb), 0.3)",
                  }}
                >
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="font-sans text-xl sm:text-2xl font-bold text-white mb-3">
                  FLL &amp; FTC Team Mentorship
                </h3>
                <p className="font-sans text-white/75 text-sm sm:text-base leading-relaxed">
                  Direct peer-to-peer mentoring for rookie FIRST LEGO League and FTC teams, providing programming guidance, mechanical design reviews, and match strategy.
                </p>
              </div>

              {/* Program 2: Local Community STEM Expos */}
              <div className="glass-panel outreach-card-reactive group relative rounded-2xl p-5 sm:p-8 flex flex-col hover:-translate-y-1">
                <div
                  className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-105"
                  style={{
                    backgroundColor: "rgba(var(--or-s-rgb), 0.16)",
                    color: "var(--or-text)",
                    border: "1px solid rgba(var(--or-s-rgb), 0.3)",
                  }}
                >
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h3 className="font-sans text-xl sm:text-2xl font-bold text-white mb-3">
                  Local Community STEM Expos
                </h3>
                <p className="font-sans text-white/75 text-sm sm:text-base leading-relaxed">
                  Bringing live robot driving stations, interactive STEM games, and engineering showcases to schools, libraries, and public technology festivals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SECTION 4: CALL TO ACTION ─── */}
        <section className="py-16 sm:py-20 bg-transparent text-center px-4">
          <div className="glass-panel outreach-card-reactive container mx-auto px-5 py-7 sm:px-10 sm:py-12 max-w-3xl rounded-[32px]">
            <h3 className="font-display lowercase text-2xl sm:text-4xl text-white mb-4 leading-[1.12] tracking-[0.04em] pr-1">
              Connect With LearnFIRST
            </h3>
            <p className="font-sans text-white/75 text-sm sm:text-base md:text-lg mb-8 max-w-[54ch] mx-auto leading-relaxed">
              Want to bring a LearnFIRST robotics workshop to your school or partner with FTC <span className="font-num">772</span>? Reach out or follow our official social channels.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 font-sans">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSfuT_VqdRqk0dqTzB9s7Z0ofqE1BcNTjCJSkl6wF_Wl5o_LRQ/viewform?usp=header"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs sm:px-7 sm:py-3 sm:text-sm font-bold text-black shadow-lg shadow-white/10 hover:bg-white/90 whitespace-nowrap hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
              >
                <span>Become an Ambassador</span>
              </a>
              <a
                href="https://instagram.com/learnfirstrobotics"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs sm:px-7 sm:py-3 sm:text-sm font-bold text-black hover:bg-white/90 whitespace-nowrap hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
              >
                <span>Follow @learnfirstrobotics</span>
              </a>
              <Link
                href="/team"
                className="outreach-ghost-pill inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs sm:px-7 sm:py-3 sm:text-sm font-semibold whitespace-nowrap hover:scale-[1.02] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
              >
                <span>Meet Team <span className="font-num">772</span></span>
              </Link>
            </div>
          </div>
        </section>

        {/* ─── SMOOTH SCROLL TRANSITION BRIDGE TO #FIRSTLikeaGirl ─── */}
        <section className="relative py-16 sm:py-20 bg-transparent overflow-x-clip px-4">
          <div className="outreach-bridge-wash absolute inset-0 pointer-events-none" />
          <div className="outreach-divider-eased absolute top-0 left-0 right-0" />
          <div className="glass-panel outreach-card-reactive container mx-auto px-5 py-7 sm:px-10 sm:py-10 text-center relative z-10 max-w-4xl rounded-[32px]">
            <BridgeAccentTrace />
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0E0D0B]/90 px-4 py-1.5 font-sans text-[11px] sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.14em] text-white/85 mb-4">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--or-p)" }} />
              <span>Outreach Initiative II</span>
            </div>
            <h3 className="font-sans text-2xl sm:text-4xl font-extrabold text-white tracking-wide mb-3">
              Explore <span className="text-[#E52243]">#FIRST</span>
              <span className="italic">
                <span className="text-white">Like</span>
                <span className="text-[#CBD5E1]">A</span>
                <span className="text-[#0070D2]">Girl</span>
              </span>
            </h3>
            <p className="font-sans text-white/75 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
              Highlighting girls and women in STEM across competitions, workshops, and social media.
            </p>
            <a
              href="#first-like-a-girl"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("first-like-a-girl")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="outreach-bridge-btn inline-flex items-center gap-2.5 sm:gap-3 rounded-full px-5 py-3 font-sans text-[11px] sm:px-8 sm:py-3.5 sm:text-sm font-bold whitespace-nowrap hover:scale-[1.02] active:scale-[0.98] group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
            >
              <span>Scroll to #FIRSTLikeaGirl</span>
              <svg
                className="w-4 h-4 text-white group-hover:translate-y-1 transition-transform flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </a>
          </div>
        </section>

        {/* ─── INITIATIVE II: #FIRSTLikeaGirl ─── */}
        <section
          id="first-like-a-girl"
          className="relative py-20 sm:py-28 bg-transparent text-white overflow-x-clip scroll-mt-24"
        >
          <div className="container mx-auto px-4 max-w-6xl relative z-10">
            {/* Header & Official Logo Lockup Showcase */}
            <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 flex flex-col items-center">
              {/* Ambassador Tag Badge */}
              <div className="outreach-eyebrow-pill inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full px-4 sm:px-5 py-2 font-sans text-[11px] sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.14em] text-white/90 mb-6">
                <span style={{ color: "var(--or-text)" }} aria-hidden="true">★</span>
                <span>Official Ambassador Program</span>
                <span className="text-white/30" aria-hidden="true">•</span>
                <span className="font-num font-bold" style={{ color: "var(--or-text)" }}>
                  FTC 772
                </span>
              </div>

              {/* Unboxed Plain-Text Primary Heading Directly on Background */}
              <h2 className="font-display lowercase text-2xl sm:text-4xl lg:text-[42px] text-white tracking-[0.04em] leading-[1.12] mb-8 pr-1">
                Empowering Women in <span style={{ color: "var(--or-text)" }}>STEM</span>
              </h2>

              {/* Official #FIRSTLikeaGirl Logo Lockup */}
              <div className="glass-panel outreach-card-reactive relative p-5 sm:p-12 rounded-3xl w-full max-w-lg mb-8 flex flex-col items-center group">
                <img
                  src="/images/logo/first-full.png"
                  alt="FIRST Official Logo"
                  className="w-full max-w-[340px] sm:max-w-[400px] h-auto object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.8)] relative z-10"
                />

                {/* #LikeAGirl in Default Font */}
                <div
                  className="text-3xl sm:text-5xl md:text-[3.25rem] font-black italic tracking-tight select-none mt-3 drop-shadow-[0_6px_16px_rgba(0,0,0,0.7)] relative z-10 text-center leading-none"
                  style={{ fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Montserrat', sans-serif" }}
                >
                  <span className="text-white drop-shadow-[0_2px_8px_rgba(255,255,255,0.4)]">#</span>
                  <span className="text-[#E52243] drop-shadow-[0_4px_12px_rgba(229,34,67,0.5)]">Like</span>
                  <span className="text-[#CBD5E1] drop-shadow-[0_2px_8px_rgba(203,213,225,0.4)]">A</span>
                  <span className="text-[#0070D2] drop-shadow-[0_4px_12px_rgba(0,112,210,0.5)]">Girl</span>
                </div>

                {/* Caption */}
                <div className="mt-5 pt-4 border-t border-white/10 w-full flex flex-wrap items-center justify-between gap-2 font-sans text-[11px] sm:text-xs font-medium [font-variant-caps:all-small-caps] tracking-[0.08em] text-white/65 relative z-10">
                  <span>
                    Created by FRC <span className="font-num">1902</span>
                  </span>
                  <span className="font-semibold" style={{ color: "var(--or-text)" }}>
                    Championed by <span className="font-num">772</span>
                  </span>
                </div>
              </div>

              {/* Tagline & Links */}
              <p className="font-sans text-base sm:text-xl text-white/80 font-normal leading-relaxed max-w-2xl mb-6">
                A global social media movement to inspire, celebrate, and empower girls and women in STEM and FIRST.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <a
                  href="https://explodingbacon.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-sans text-[11px] sm:px-6 sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.12em] text-black hover:bg-white/90 whitespace-nowrap hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                >
                  <span>Exploding Bacon <span className="font-num">1902</span></span>
                  <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
                <a
                  href="#learnfirst"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("learnfirst")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="outreach-ghost-pill inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-sans text-[11px] sm:px-6 sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.12em] whitespace-nowrap hover:scale-[1.02] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                >
                  <span>Back to <span className="normal-case">LearnFIRST</span> ↑</span>
                </a>
              </div>
            </div>

            {/* ─── MISSION STATEMENTS ─── */}
            <div className="mb-20 sm:mb-24">
              <div className="text-center max-w-xl mx-auto mb-10">
                <span className="font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.16em]" style={{ color: "var(--or-text)" }}>
                  Our Mission &amp; Purpose
                </span>
                <h3 className="font-sans text-2xl sm:text-4xl font-bold text-white mt-1.5">
                  Why #FIRSTLikeaGirl Matters
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
                {/* Mission Card 1 */}
                <div className="glass-panel outreach-card-reactive relative rounded-3xl p-5 sm:p-10 flex flex-col justify-between group hover:-translate-y-1">
                  <div>
                    <div
                      className="h-12 w-12 rounded-2xl flex items-center justify-center mb-6"
                      style={{
                        backgroundColor: "rgba(var(--or-p-rgb), 0.16)",
                        color: "var(--or-text)",
                        border: "1px solid rgba(var(--or-p-rgb), 0.28)",
                      }}
                    >
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                      </svg>
                    </div>
                    <h4 className="font-sans text-xl font-bold text-white mb-4">Representation &amp; Role Models</h4>
                    <p className="hanging-quote font-sans text-white/85 text-base sm:text-lg leading-relaxed italic ml-5 sm:ml-6">
                      A social media movement to encourage girls and women in STEM and FIRST. By showcasing the many incredible women of FIRST and their stories, girls can find role models who they identify with and are inspired by.
                    </p>
                  </div>
                  <div
                    className="mt-8 pt-4 border-t border-white/10 flex items-center gap-2 font-sans text-[11px] sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.12em]"
                    style={{ color: "var(--or-text)" }}
                  >
                    <span>★ Inspiring Future Leaders</span>
                  </div>
                </div>

                {/* Mission Card 2 */}
                <div className="glass-panel outreach-card-reactive relative rounded-3xl p-5 sm:p-10 flex flex-col justify-between group hover:-translate-y-1">
                  <div>
                    <div
                      className="h-12 w-12 rounded-2xl flex items-center justify-center mb-6"
                      style={{
                        backgroundColor: "rgba(var(--or-s-rgb), 0.16)",
                        color: "var(--or-text)",
                        border: "1px solid rgba(var(--or-s-rgb), 0.28)",
                      }}
                    >
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <h4 className="font-sans text-xl font-bold text-white mb-4">Confidence &amp; Community</h4>
                    <p className="hanging-quote font-sans text-white/85 text-base sm:text-lg leading-relaxed italic ml-5 sm:ml-6">
                      Through this social media campaign, we empower girls with the confidence to overcome cultural pressures, follow their dreams in STEM, and become active members of the FIRST community.
                    </p>
                  </div>
                  <div
                    className="mt-8 pt-4 border-t border-white/10 flex items-center gap-2 font-sans text-[11px] sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.12em]"
                    style={{ color: "var(--or-text)" }}
                  >
                    <span>★ Breaking Barriers in STEM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ─── STATEMENT ON HOW 772 IS A #FIRSTLikeAGirl AMBASSADOR ─── */}
            <div className="mb-20 sm:mb-24 glass-panel-strong outreach-card-reactive rounded-3xl p-5 sm:p-12 relative overflow-x-clip">
              <div className="relative z-10 max-w-4xl mx-auto">
                <div className="flex items-center gap-3 mb-5">
                  <span className="h-3 w-3 flex-shrink-0 rounded-full" style={{ backgroundColor: "var(--or-p)" }} />
                  <span className="font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.16em]" style={{ color: "var(--or-text)" }}>
                    Ambassador Program Story
                  </span>
                </div>

                <h3 className="font-sans text-2xl sm:text-4xl font-extrabold text-white mb-6 leading-tight">
                  Team <span className="font-num">772</span> as a Proud #FIRSTLikeAGirl Ambassador
                </h3>

                <div className="space-y-5 font-sans text-white/80 text-base sm:text-lg leading-relaxed">
                  <p>
                    Over the years, and even throughout the pandemic, many teams reached out to the founding team,{" "}
                    <a
                      href="https://explodingbacon.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline underline-offset-4 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                      style={{ color: "var(--or-text)" }}
                    >
                      Exploding Bacon <span className="font-num">1902</span>,
                    </a>{" "}
                    and asked how they could do more to build the #FIRSTLikeAGirl movement. Their enthusiasm inspired <span className="font-num">1902</span> to create the #FIRSTLikeAGirl Ambassador Program.
                  </p>
                  <p>
                    Ever since, ambassadors are making this campaign their own by sharing their stories and making buttons/signs for their home regions and competitions, thereby changing the culture in their own countries. As we all strive to build stronger relationships, we develop a more united FIRST community of sustainable teams that support each other.
                  </p>
                </div>
              </div>
            </div>

            {/* ─── THE TWO CORE PILLARS ─── */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 mb-16 sm:mb-20 items-stretch">
              {/* Left Pillar: Who Ambassadors Are (5 cols) */}
              <div className="lg:col-span-5 glass-panel outreach-card-reactive rounded-3xl p-5 sm:p-10 flex flex-col justify-between">
                <div>
                  <span className="font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.16em] block mb-2" style={{ color: "var(--or-text)" }}>
                    Role &amp; Qualities
                  </span>
                  <h4 className="font-sans text-2xl sm:text-3xl font-bold text-white mb-6">
                    #FIRSTLikeAGirl Ambassadors:
                  </h4>

                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div
                        className="h-9 w-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                        style={{
                          backgroundColor: "rgba(var(--or-p-rgb), 0.18)",
                          color: "var(--or-text)",
                        }}
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                      <div>
                        <h5 className="text-white font-semibold text-base mb-1">Progression of Programs</h5>
                        <p className="text-white/70 text-sm leading-relaxed">
                          Understand the FIRST progression of programs
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div
                        className="h-9 w-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                        style={{
                          backgroundColor: "rgba(var(--or-s-rgb), 0.18)",
                          color: "var(--or-text)",
                        }}
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <h5 className="text-white font-semibold text-base mb-1">Robot &amp; Business Knowledge</h5>
                        <p className="text-white/70 text-sm leading-relaxed">
                          Have knowledge about both the robot and business sides of their team
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div
                        className="h-9 w-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                        style={{
                          backgroundColor: "rgba(var(--or-p-rgb), 0.18)",
                          color: "var(--or-text)",
                        }}
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </div>
                      <div>
                        <h5 className="text-white font-semibold text-base mb-1">Passionate Advocates</h5>
                        <p className="text-white/70 text-sm leading-relaxed">
                          Are passionate about sharing their story and encouraging girls in STEM
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-3">
                  <img
                    src="/images/logo/logo.png"
                    alt="FTC 772 Logo"
                    className="h-7 w-7 object-contain"
                  />
                  <span className="text-xs text-white/60">
                    Golden Dragons active commitment to representation
                  </span>
                </div>
              </div>

              {/* Right Pillar: What Ambassadors Can Do in Community (7 cols) */}
              <div className="lg:col-span-7 glass-panel outreach-card-reactive rounded-3xl p-5 sm:p-10 flex flex-col justify-between">
                <div>
                  <span className="font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.16em] block mb-2" style={{ color: "var(--or-text)" }}>
                    Community Action &amp; Impact
                  </span>
                  <h4 className="font-sans text-2xl sm:text-3xl font-bold text-white mb-6">
                    In their community, Ambassadors can:
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {[
                      {
                        num: "01",
                        title: "Competition Outreach",
                        desc: "Work directly with competitions to promote #FIRSTLikeAGirl",
                      },
                      {
                        num: "02",
                        title: "Signs & Button Templates",
                        desc: "Download signs and button templates and create their own to share at their events",
                      },
                      {
                        num: "03",
                        title: "Regional Event Support",
                        desc: "Contact local FLL Jr. and FLL regional partners about helping events in their area",
                      },
                      {
                        num: "04",
                        title: "Robot Demonstrations",
                        desc: "Attend FLL and FLL Jr. competitions with their robot",
                      },
                      {
                        num: "05",
                        title: "Mentoring & Progression",
                        desc: "Talk to girls about FTC and FRC teams in their area and opportunities for them to continue in FIRST",
                      },
                      {
                        num: "06",
                        title: "Meetups & Connections",
                        desc: "Visit teams or create #FIRSTLikeAGirl opportunities to connect FIRST girls in their area through social meetups",
                      },
                    ].map((action) => (
                      <div
                        key={action.num}
                        className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[rgba(var(--or-p-rgb),0.4)] transition-colors"
                      >
                        <div
                          className="font-num h-8 w-8 rounded-lg flex items-center justify-center font-bold text-xs mb-3"
                          style={{
                            backgroundColor: "rgba(var(--or-p-rgb), 0.16)",
                            color: "var(--or-text)",
                          }}
                        >
                          {action.num}
                        </div>
                        <h5 className="text-white font-semibold text-sm mb-1.5">{action.title}</h5>
                        <p className="text-white/70 text-xs leading-relaxed">{action.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
                  <span>Direct community outreach</span>
                  <span className="font-semibold" style={{ color: "var(--or-text)" }}>
                    Active in Hartsville &amp; SC
                  </span>
                </div>
              </div>
            </div>

            {/* ─── CALL TO ACTION FOR #FIRSTLikeaGirl ─── */}
            <div className="glass-panel outreach-card-reactive text-center rounded-3xl p-5 sm:p-10">
              <h4 className="font-sans text-2xl sm:text-4xl font-extrabold text-white mb-4">
                Get Involved with #FIRSTLikeaGirl
              </h4>
              <p className="font-sans text-white/75 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
                Join the movement, download campaign materials, or connect with our team to bring #FIRSTLikeaGirl resources to your next FIRST robotics tournament.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <a
                  href="https://explodingbacon.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-sans text-xs sm:px-7 sm:py-3 sm:text-sm font-bold text-black shadow-lg hover:bg-white/90 whitespace-nowrap hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                >
                  <span>Exploding Bacon <span className="font-num">1902</span></span>
                </a>
                <a
                  href="mailto:contact@ftc772.org"
                  className="outreach-ghost-pill inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-sans text-xs sm:px-7 sm:py-3 sm:text-sm font-semibold whitespace-nowrap hover:scale-[1.02] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                >
                  <span>Contact <span className="font-num">772</span> Ambassadors</span>
                </a>
                <a
                  href="#learnfirst"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("learnfirst")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="outreach-ghost-pill inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-sans text-xs sm:px-6 sm:py-3 sm:text-sm font-medium text-white/85 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                >
                  <span>Back to LearnFIRST ↑</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SMOOTH SCROLL TRANSITION BRIDGE TO M.E. FIRST ─── */}
        <section className="relative py-16 sm:py-20 bg-transparent overflow-x-clip px-4">
          <div className="outreach-bridge-wash absolute inset-0 pointer-events-none" />
          <div className="outreach-divider-eased absolute top-0 left-0 right-0" />
          <div className="glass-panel outreach-card-reactive container mx-auto px-5 py-7 sm:px-10 sm:py-10 text-center relative z-10 max-w-4xl rounded-[32px]">
            <BridgeAccentTrace />
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0E0D0B]/90 px-4 py-1.5 font-sans text-[11px] sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.14em] text-white/85 mb-4">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--or-p)" }} />
              <span>Outreach Initiative III</span>
            </div>
            <h3 className="font-sans text-2xl sm:text-4xl font-extrabold text-white tracking-wide mb-3">
              Explore <span className="text-[#F48FB1]">M.E.</span>{" "}
              <span className="italic text-[#E11D48]">FIRST</span>
            </h3>
            <p className="font-sans text-white/75 text-sm sm:text-base max-w-2xl mx-auto mb-7 leading-relaxed">
              Menstrual Equity FIRST — stocking and refilling free pads and tampons in restrooms and pits at FIRST competitions.
            </p>
            <a
              href="#me-first"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("me-first")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="outreach-bridge-btn inline-flex items-center gap-2.5 sm:gap-3 rounded-full px-5 py-3 font-sans text-[11px] sm:px-8 sm:py-3.5 sm:text-sm font-bold whitespace-nowrap hover:scale-[1.02] active:scale-[0.98] group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
            >
              <span>Scroll to M.E. FIRST</span>
              <svg
                className="w-4 h-4 text-white group-hover:translate-y-1 transition-transform flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </a>
          </div>
        </section>

        {/* ─── INITIATIVE III: M.E. FIRST ─── */}
        <section
          id="me-first"
          className="relative py-20 sm:py-28 bg-transparent text-white overflow-x-clip scroll-mt-24"
        >
          <div className="container mx-auto px-4 max-w-6xl relative z-10">
            {/* Header & M.E. FIRST Lockup */}
            <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
              <div className="outreach-eyebrow-pill inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full px-4 sm:px-5 py-2 font-sans text-[11px] sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.14em] text-white/90 mb-6">
                <span className="h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: "var(--or-p)" }} />
                <span>Regional Coordinator &amp; Ambassador Team</span>
                <span className="text-white/30" aria-hidden="true">•</span>
                <span className="font-num font-bold" style={{ color: "var(--or-text)" }}>
                  FTC 772
                </span>
              </div>

              {/* Unboxed Plain-Text Primary Heading Directly on Background */}
              <h2 className="font-names lowercase text-3xl sm:text-5xl tracking-[0.06em] text-white leading-[1.1] mb-8 pr-1">
                me <span style={{ color: "var(--or-text)" }}>first</span>
              </h2>

              <div className="glass-panel outreach-card-reactive relative p-5 sm:p-10 rounded-3xl w-full max-w-lg mb-8 flex flex-col items-center group">
                <div className="flex flex-col xs:flex-row items-center justify-center gap-3 sm:gap-4 mb-4 text-center xs:text-left">
                  <img
                    src="/images/outreach/me-first-logo.png"
                    alt="M.E. FIRST Logo"
                    className="h-14 w-14 sm:h-20 sm:w-20 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)] flex-shrink-0"
                  />
                  <div>
                    <div
                      className="text-3xl sm:text-5xl tracking-wide lowercase text-[#F48FB1] leading-none"
                      style={{ fontFamily: '"Supercharge", sans-serif' }}
                    >
                      me <span className="text-white">first</span>
                    </div>
                    <div className="font-sans text-[11px] sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.18em] text-white/70 mt-1.5">
                      Menstrual Equity FIRST
                    </div>
                  </div>
                </div>

                <div className="mt-2 pt-4 border-t border-white/10 w-full flex flex-wrap items-center justify-between gap-2 font-sans text-[11px] sm:text-xs font-medium [font-variant-caps:all-small-caps] tracking-[0.08em] text-white/65">
                  <span>
                    Founded by FRC <span className="font-num">1868</span> (<span className="normal-case">Space Cookies</span>)
                  </span>
                  <span className="font-semibold" style={{ color: "var(--or-text)" }}>
                    Coordinated by <span className="font-num">FTC 772</span>
                  </span>
                </div>
              </div>

              <p className="font-sans text-base sm:text-xl text-white/80 font-normal leading-relaxed max-w-2xl mb-6">
                Promoting menstrual equity across FIRST by providing and restocking free pads and tampons at robotics events so every student can compete with confidence.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSch8xSyHlAff_5F3b-9QngJA15Mlxkde_eOHfTzRkt3uv7L6Q/viewform?usp=dialog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F48FB1] px-4 py-2.5 font-sans text-[11px] sm:px-6 sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.12em] text-black hover:bg-[#FDA4AF] whitespace-nowrap hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                >
                  <span>Become an Ambassador</span>
                  <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
                <a
                  href="https://frc.spacecookies.org/menstrual-equity"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-sans text-[11px] sm:px-6 sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.12em] text-black hover:bg-white/90 whitespace-nowrap hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                >
                  <span>Space Cookies <span className="font-num">1868</span> Hub</span>
                </a>
                <a
                  href="https://www.instagram.com/goldendragons772/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-sans text-[11px] sm:px-6 sm:text-xs font-semibold tracking-[0.06em] text-white hover:border-[rgba(var(--or-p-rgb),0.55)] whitespace-nowrap hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                >
                  <span>@goldendragons772</span>
                </a>
              </div>
            </div>

            {/* ─── MISSION & STATS SHOWCASE ─── */}
            <div className="space-y-8 mb-16">
              {/* Impact Counter Strip */}
              <div className="glass-panel outreach-card-reactive rounded-3xl p-5 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center text-center sm:text-left">
                <div className="border-b sm:border-b-0 sm:border-r border-white/10 pb-5 sm:pb-0 sm:pr-6">
                  <div
                    className="font-display lowercase text-4xl sm:text-5xl leading-none"
                    style={{ color: "var(--or-text)" }}
                  >
                    126+
                  </div>
                  <div className="mt-2 font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.16em] text-white/75">
                    Products Distributed
                  </div>
                </div>
                <div className="sm:pl-2">
                  <div className="font-display lowercase text-4xl sm:text-5xl text-white leading-none">
                    5
                  </div>
                  <div className="mt-2 font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.16em] text-white/75">
                    Competitions Stocked &amp; Supported
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
                {/* Mission Breakdown */}
                <div className="glass-panel outreach-card-reactive rounded-3xl p-5 sm:p-8 flex flex-col justify-between">
                  <div>
                    <span className="font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.16em] block mb-2" style={{ color: "var(--or-text)" }}>
                      Our Goals &amp; Pit Support
                    </span>
                    <h4 className="font-sans text-xl sm:text-2xl font-bold text-white mb-4">
                      Making Every FIRST Event Equitable
                    </h4>
                    <ul className="space-y-3 font-sans text-sm sm:text-base text-white/80 leading-relaxed">
                      <li className="flex items-start gap-3">
                        <span className="mt-2 h-2 w-2 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--or-p)" }} />
                        <span>Promote menstrual equity by providing and restocking free menstrual products in restrooms and team pits at FIRST events.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-2 h-2 w-2 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--or-p)" }} />
                        <span>Empower women in STEM so unexpected cycles never cause stress, stigma, or missed competition time.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-2 h-2 w-2 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--or-p)" }} />
                        <span>
                          Serve as M.E. FIRST Regional Coordinators — teams can stop by the FTC <span className="font-num">772</span> pit anytime for supplies or ambassador info.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Tournaments Supported */}
                <div className="glass-panel outreach-card-reactive rounded-3xl p-5 sm:p-8">
                  <span className="font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.16em] block mb-2" style={{ color: "var(--or-text)" }}>
                    Events Supplied
                  </span>
                  <h4 className="font-sans text-xl sm:text-2xl font-bold text-white mb-4">
                    Where We&apos;ve Provided Products
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { code: "01", name: "SC Midlands Quals", scope: "South Carolina Qualifier" },
                      { code: "02", name: "SC Championships", scope: "South Carolina State Event" },
                      { code: "03", name: "World Championships", scope: "Houston, TX" },
                      { code: "04", name: "Multinational Technical Invitational", scope: "Invitational Event" },
                      { code: "05", name: "Canadian Rockies Premier Event", scope: "International Premier Event" },
                    ].map((ev, idx) => (
                      <div
                        key={ev.code}
                        className={`flex items-start gap-3 rounded-2xl bg-white/[0.04] border border-white/10 p-3.5 hover:border-[rgba(var(--or-p-rgb),0.35)] transition-colors ${
                          idx === 4 ? "sm:col-span-2" : ""
                        }`}
                      >
                        <span
                          className="font-num flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg text-xs font-bold"
                          style={{
                            backgroundColor: "rgba(var(--or-p-rgb), 0.16)",
                            color: "var(--or-text)",
                          }}
                        >
                          {ev.code}
                        </span>
                        <div className="min-w-0">
                          <div className="font-sans text-sm font-semibold text-white leading-snug">{ev.name}</div>
                          <div className="font-sans text-[11px] font-medium [font-variant-caps:all-small-caps] tracking-[0.06em] text-white/65 mt-0.5">{ev.scope}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ─── CALL TO ACTION FOR M.E. FIRST ─── */}
            <div className="glass-panel outreach-card-reactive text-center rounded-3xl p-5 sm:p-10">
              <h4 className="font-sans text-2xl sm:text-4xl font-extrabold text-white mb-4">
                Bring M.E. FIRST to Your Event
              </h4>
              <p className="font-sans text-white/75 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
                Register as an M.E. FIRST ambassador through our application or connect with FTC <span className="font-num">772</span> at our pit to stock supplies at your next competition.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSch8xSyHlAff_5F3b-9QngJA15Mlxkde_eOHfTzRkt3uv7L6Q/viewform?usp=dialog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F48FB1] px-4 py-2.5 font-sans text-xs sm:px-7 sm:py-3 sm:text-sm font-bold text-black shadow-lg hover:bg-[#FDA4AF] whitespace-nowrap hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                >
                  <span>Ambassador Registration</span>
                </a>
                <a
                  href="mailto:contact@ftc772.org"
                  className="outreach-ghost-pill inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-sans text-xs sm:px-7 sm:py-3 sm:text-sm font-semibold whitespace-nowrap hover:scale-[1.02] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                >
                  <span>Contact <span className="font-num">772</span> Coordinators</span>
                </a>
                <a
                  href="#learnfirst"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("learnfirst")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="outreach-ghost-pill inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-sans text-xs sm:px-6 sm:py-3 sm:text-sm font-medium text-white/85 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                >
                  <span>Back to Top ↑</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SMOOTH SCROLL TRANSITION BRIDGE TO ORIGINAL CHILDREN'S BOOK ─── */}
        <section className="relative py-16 sm:py-20 bg-transparent overflow-x-clip px-4">
          <div className="outreach-bridge-wash absolute inset-0 pointer-events-none" />
          <div className="outreach-divider-eased absolute top-0 left-0 right-0" />
          <div className="glass-panel outreach-card-reactive container mx-auto px-5 py-7 sm:px-10 sm:py-10 text-center relative z-10 max-w-4xl rounded-[32px]">
            <BridgeAccentTrace />
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0E0D0B]/90 px-4 py-1.5 font-sans text-[11px] sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.14em] text-white/85 mb-4">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--or-p)" }} />
              <span>Outreach Initiative IV</span>
            </div>
            <h3 className="font-display lowercase text-2xl sm:text-4xl tracking-[0.04em] leading-[1.12] text-white mb-3 pr-1">
              original <span style={{ color: "var(--or-text)" }}>children&apos;s book</span>
            </h3>
            <p className="font-sans text-white/75 text-sm sm:text-base max-w-2xl mx-auto mb-7 leading-relaxed">
              Written, drawn, and translated by Team <span className="font-num">772</span> students to introduce young readers to engineering.
            </p>
            <a
              href="#childrens-book"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("childrens-book")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="outreach-bridge-btn inline-flex items-center gap-2.5 sm:gap-3 rounded-full px-5 py-3 font-sans text-[11px] sm:px-8 sm:py-3.5 sm:text-sm font-bold whitespace-nowrap hover:scale-[1.02] active:scale-[0.98] group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
            >
              <span>Scroll to Children&apos;s Book</span>
              <svg
                className="w-4 h-4 text-white group-hover:translate-y-1 transition-transform flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </a>
          </div>
        </section>

        {/* ─── INITIATIVE IV: ORIGINAL CHILDREN'S BOOK ─── */}
        <section
          id="childrens-book"
          className="relative py-20 sm:py-28 bg-transparent text-white overflow-x-clip scroll-mt-24"
        >
          <div className="container mx-auto px-4 max-w-6xl relative z-10">
            {/* Unboxed Plain-Text Heading Directly on Background */}
            <div className="mb-10 max-w-3xl">
              <div
                className="outreach-eyebrow-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-sans text-[11px] sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.14em] mb-5"
                style={{ color: "var(--or-text)" }}
              >
                <span className="h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: "var(--or-p)" }} />
                <span>Global STEM Literacy Initiative</span>
              </div>

              <h2 className="font-names lowercase text-2xl sm:text-4xl lg:text-5xl tracking-[0.05em] text-white leading-[1.1] pr-1">
                original <span style={{ color: "var(--or-text)" }}>children&apos;s book</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center mb-14">
              {/* Left: Main Story & Stats */}
              <div className="lg:col-span-7 glass-panel outreach-card-reactive rounded-[32px] p-5 sm:p-10">
                <ul className="space-y-3.5 font-sans text-sm sm:text-base text-white/85 leading-relaxed">
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--or-p)" }} />
                    <span>Handcrafted our very own children&apos;s storybook to teach kids about robotics and engineering!</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--or-p)" }} />
                    <span>Completely drawn, written, and produced by our team members.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--or-p)" }} />
                    <span>Reached out to international teams to connect across borders and expand STEM education.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--or-p)" }} />
                    <span>Donated books to a kindergarten in Kaiserslautern, Germany.</span>
                  </li>
                </ul>

                {/* Dual Stats Row */}
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 text-center">
                    <div className="font-sans text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.18em] text-white/65 mb-1.5">
                      Translated Into
                    </div>
                    <div
                      className="font-display lowercase text-4xl leading-none"
                      style={{ color: "var(--or-text)" }}
                    >
                      2
                    </div>
                    <div className="font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.1em] text-white/80 mt-2">
                      Languages (EN &amp; DE)
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 text-center">
                    <div className="font-sans text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.18em] text-white/65 mb-1.5">
                      Distributed
                    </div>
                    <div className="font-display lowercase text-4xl text-white leading-none">
                      285
                    </div>
                    <div className="font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.1em] text-white/80 mt-2">
                      Books Globally
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveModal("books")}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFBA24] px-4 py-2.5 font-sans text-[11px] sm:px-7 sm:py-3 sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.12em] text-black shadow-lg hover:bg-[#FFD876] whitespace-nowrap hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                  >
                    <span>Book Mailing List →</span>
                  </button>
                  <a
                    href="mailto:contact@ftc772.org"
                    className="outreach-ghost-pill inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-sans text-[11px] sm:px-6 sm:py-3 sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.1em] whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                  >
                    <span>Request Classroom Copies</span>
                  </a>
                </div>
              </div>

              {/* Right: Symmetric Level Bilingual Book Cover Showcase */}
              <div className="lg:col-span-5 grid grid-cols-1 xs:grid-cols-2 gap-4 sm:gap-5 items-stretch">
                {/* German Edition Cover */}
                <div className="glass-panel outreach-card-reactive rounded-3xl p-3 sm:p-4 flex flex-col h-full w-full max-w-[240px] mx-auto xs:max-w-none">
                  <div className="aspect-[3/4] w-full flex-1 rounded-2xl bg-[#F8FAFC] text-[#111827] p-4 flex flex-col justify-between relative overflow-hidden border border-black/10 shadow-xl">
                    <div className="text-center flex flex-col items-center">
                      <span className="inline-flex items-center justify-center rounded-full bg-[#16A34A]/15 border border-[#16A34A]/30 px-2.5 py-0.5 font-sans text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.08em] text-[#15803D] mb-2 whitespace-nowrap">
                        German Edition
                      </span>
                      <h4 className="min-h-[2.6em] flex items-start justify-center font-sans text-[15px] sm:text-base font-extrabold leading-tight text-[#111827]">
                        Wie man ein Auto baut!
                      </h4>
                    </div>
                    <div className="my-auto flex items-center justify-center py-2">
                      <svg viewBox="0 0 120 72" className="w-full max-w-[116px]" aria-hidden="true">
                        <path d="M12 62 L24 22 L42 62 L58 18" fill="none" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                        <rect x="34" y="34" width="66" height="24" rx="8" fill="#DC2626" />
                        <path d="M46 34 L56 18 L84 18 L92 34 Z" fill="#EF4444" />
                        <circle cx="50" cy="58" r="9" fill="#1F2937" />
                        <circle cx="84" cy="58" r="9" fill="#1F2937" />
                      </svg>
                    </div>
                    <div className="border-t border-black/10 pt-2.5 text-center font-sans text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.06em] text-[#374151]">
                      Von: The Golden Dragons
                    </div>
                  </div>
                </div>

                {/* English Edition Cover */}
                <div className="glass-panel outreach-card-reactive rounded-3xl p-3 sm:p-4 flex flex-col h-full w-full max-w-[240px] mx-auto xs:max-w-none">
                  <div className="aspect-[3/4] w-full flex-1 rounded-2xl bg-[#F8FAFC] text-[#111827] p-4 flex flex-col justify-between relative overflow-hidden border border-black/10 shadow-xl">
                    <div className="text-center flex flex-col items-center">
                      <span className="inline-flex items-center justify-center rounded-full bg-[#080808] border border-[#080808] px-2.5 py-0.5 font-sans text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.08em] text-[#FFBA24] mb-2 whitespace-nowrap">
                        English Edition
                      </span>
                      <h4 className="min-h-[2.6em] flex items-start justify-center font-sans text-[15px] sm:text-base font-extrabold leading-tight text-[#111827]">
                        How to Build a Car!
                      </h4>
                    </div>
                    <div className="my-auto flex items-center justify-center py-2">
                      <svg viewBox="0 0 120 72" className="w-full max-w-[116px]" aria-hidden="true">
                        <path d="M12 62 L24 22 L42 62 L58 18" fill="none" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                        <rect x="34" y="34" width="66" height="24" rx="8" fill="#DC2626" />
                        <path d="M46 34 L56 18 L84 18 L92 34 Z" fill="#EF4444" />
                        <circle cx="50" cy="58" r="9" fill="#1F2937" />
                        <circle cx="84" cy="58" r="9" fill="#1F2937" />
                      </svg>
                    </div>
                    <div className="border-t border-black/10 pt-2.5 text-center font-sans text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.06em] text-[#374151]">
                      By: The Golden Dragons
                    </div>
                  </div>
                </div>

                <div className="xs:col-span-2 glass-panel outreach-card-reactive rounded-2xl px-4 py-3 text-center font-sans text-xs text-white/75">
                  Read with students across{" "}
                  <span className="font-semibold" style={{ color: "var(--or-text)" }}>
                    South Carolina
                  </span>{" "}
                  and <span className="font-semibold text-white">Kaiserslautern, Germany</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SMOOTH SCROLL TRANSITION BRIDGE TO ROBOT SHOWCASES ─── */}
        <section className="relative py-16 sm:py-20 bg-transparent overflow-x-clip px-4">
          <div className="outreach-bridge-wash absolute inset-0 pointer-events-none" />
          <div className="outreach-divider-eased absolute top-0 left-0 right-0" />
          <div className="glass-panel outreach-card-reactive container mx-auto px-5 py-7 sm:px-10 sm:py-10 text-center relative z-10 max-w-4xl rounded-[32px]">
            <BridgeAccentTrace />
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0E0D0B]/90 px-4 py-1.5 font-sans text-[11px] sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.14em] text-white/85 mb-4">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--or-p)" }} />
              <span>Outreach Initiative V</span>
            </div>
            <h3 className="font-display lowercase text-2xl sm:text-4xl tracking-[0.04em] leading-[1.12] text-white mb-3 pr-1">
              robot <span style={{ color: "var(--or-text)" }}>showcases</span>
            </h3>
            <p className="font-sans text-white/75 text-sm sm:text-base max-w-2xl mx-auto mb-7 leading-relaxed">
              Live robot demos at schools and community expos across South Carolina.
            </p>
            <a
              href="#robot-showcases"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("robot-showcases")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="outreach-bridge-btn inline-flex items-center gap-2.5 sm:gap-3 rounded-full px-5 py-3 font-sans text-[11px] sm:px-8 sm:py-3.5 sm:text-sm font-bold whitespace-nowrap hover:scale-[1.02] active:scale-[0.98] group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
            >
              <span>Scroll to Robot Showcases</span>
              <svg
                className="w-4 h-4 text-white group-hover:translate-y-1 transition-transform flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </a>
          </div>
        </section>

        {/* ─── INITIATIVE V: ROBOT SHOWCASES ─── */}
        <section
          id="robot-showcases"
          className="relative py-20 sm:py-28 bg-transparent text-white overflow-x-clip scroll-mt-24"
        >
          <div className="container mx-auto px-4 max-w-6xl relative z-10">
            {/* Unboxed Plain-Text Heading Directly on Background */}
            <div className="mb-10 max-w-3xl">
              <div
                className="outreach-eyebrow-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-sans text-[11px] sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.14em] mb-5"
                style={{ color: "var(--or-text)" }}
              >
                <span className="h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: "var(--or-p)" }} />
                <span>Local School &amp; Expo Demonstrations</span>
              </div>

              <h2 className="font-names lowercase text-2xl sm:text-4xl lg:text-5xl tracking-[0.05em] text-white leading-[1.1] pr-1">
                robot <span style={{ color: "var(--or-text)" }}>showcases</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start mb-16">
              {/* Left: Schools & Events Directory */}
              <div className="lg:col-span-7 glass-panel outreach-card-reactive rounded-[32px] p-5 sm:p-10">
                <p className="font-sans text-sm sm:text-base text-white/85 leading-relaxed max-w-[60ch]">
                  We visit different schools across the state and invite students to our robotics lab at GSSM to give live demonstrations on FIRST robotics and teach them about FTC.
                </p>

                {/* 2-Column Locations List */}
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/10">
                  <div
                    className="sm:border-r sm:pr-6"
                    style={{ borderColor: "rgba(var(--or-p-rgb), 0.3)" }}
                  >
                    <div
                      className="font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.16em] mb-3"
                      style={{ color: "var(--or-text)" }}
                    >
                      Partner Schools Visited
                    </div>
                    <ul className="space-y-2.5 font-sans text-[13px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.06em] text-white/90">
                      {[
                        "Delmae Elementary",
                        "Edwards Elementary",
                        "Sandel Elementary",
                        "Fisher Middle",
                        "Sneed Middle",
                        "Marlboro County High",
                      ].map((school) => (
                        <li key={school} className="flex items-center gap-2.5">
                          <span
                            className="h-1.5 w-1.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: "var(--or-p)" }}
                          />
                          <span>{school}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div
                      className="font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.16em] mb-3"
                      style={{ color: "var(--or-text)" }}
                    >
                      Community Events
                    </div>
                    <ul className="space-y-2.5 font-sans text-[13px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.06em] text-white/90">
                      {["Treats on the Street", "4-H STEM Expo"].map((ev) => (
                        <li key={ev} className="flex items-center gap-2.5">
                          <span
                            className="h-1.5 w-1.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: "var(--or-p)" }}
                          />
                          <span>{ev}</span>
                        </li>
                      ))}
                    </ul>

                    <div
                      className="mt-6 rounded-2xl border p-4 font-sans text-xs text-white/80 leading-relaxed"
                      style={{
                        borderColor: "rgba(var(--or-p-rgb), 0.28)",
                        backgroundColor: "rgba(var(--or-p-rgb), 0.08)",
                      }}
                    >
                      Are you an educator or STEM coordinator in South Carolina? Invite FTC <span className="font-num font-semibold">772</span> for a hands-on robot driving demo or assembly!
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveModal("showcase")}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFBA24] px-4 py-2.5 font-sans text-[11px] sm:px-7 sm:py-3 sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.12em] text-black shadow-lg hover:bg-[#FFD876] whitespace-nowrap hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                  >
                    <span>Request a Showcase →</span>
                  </button>
                  <a
                    href="#learnfirst"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("learnfirst")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="outreach-ghost-pill inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-sans text-[11px] sm:px-6 sm:py-3 sm:text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.12em] text-white/85 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                  >
                    <span>Back to Top ↑</span>
                  </a>
                </div>
              </div>

              {/* Right: Showcase Action Photo Grid */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
                <div className="glass-panel outreach-card-reactive rounded-3xl p-3">
                  <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-black/50">
                    <img
                      src="/images/outreach/outreach-1.jpg"
                      alt="FTC 772 presenting robotics concepts to local students"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-2.5 px-2 flex items-center justify-between gap-2 font-sans text-[11px] sm:text-xs text-white/70">
                    <span className="[font-variant-caps:all-small-caps] font-medium tracking-[0.06em]">
                      Classroom &amp; Lab Demonstrations
                    </span>
                    <span className="font-num font-semibold whitespace-nowrap" style={{ color: "var(--or-text)" }}>
                      FTC 772
                    </span>
                  </div>
                </div>

                <div className="glass-panel outreach-card-reactive rounded-3xl p-3">
                  <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-black/50">
                    <img
                      src="/images/outreach/outreach-2.jpg"
                      alt="Students driving FTC 772 robots during community STEM expo"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-2.5 px-2 flex items-center justify-between gap-2 font-sans text-[11px] sm:text-xs text-white/70">
                    <span className="[font-variant-caps:all-small-caps] font-medium tracking-[0.06em]">
                      Hands-On Robot Driving Stations
                    </span>
                    <span className="font-semibold [font-variant-caps:all-small-caps] tracking-[0.06em] whitespace-nowrap" style={{ color: "var(--or-text)" }}>
                      SC Schools
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* ─── TRADEMARK ATTRIBUTION DISCLAIMER ─── */}
            <div className="glass-panel outreach-card-reactive mt-16 rounded-2xl px-5 sm:px-6 py-5 text-center max-w-3xl mx-auto">
              <p className="font-sans text-xs text-white/60 leading-relaxed max-w-2xl mx-auto">
                All FIRST® logos and trademarks are property of FIRST® (For Inspiration and Recognition of Science and Technology). All rights reserved.
              </p>
            </div>
          </div>
        </section>

        <OutreachSignupModals activeModal={activeModal} onClose={() => setActiveModal(null)} />
      </div>
    </div>
  );
}
