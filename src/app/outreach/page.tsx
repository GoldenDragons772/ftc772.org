"use client";

import React, { useState } from "react";
import Link from "next/link";
import OutreachSignupModals, { OutreachModalType } from "@/components/OutreachSection/OutreachSignupModals";
import OutreachSideNav from "@/components/OutreachSection/OutreachSideNav";

// Lightweight zero-dependency motion component (eliminates heavy framer-motion dependency for clean CI builds)
const motion = {
  div: ({
    children,
    className = "",
    style = {},
    initial: _initial,
    animate: _animate,
    transition: _transition,
    whileHover: _whileHover,
    whileInView: _whileInView,
    viewport: _viewport,
    ...props
  }: React.HTMLAttributes<HTMLDivElement> & { [key: string]: any }) => (
    <div className={className} style={style} {...props}>
      {children}
    </div>
  ),
};

export default function OutreachPage() {
  const [activeModal, setActiveModal] = useState<OutreachModalType>(null);

  return (
    <>
      {/* Explicit inline font-face declarations ensuring immediate resolution */}
      <style>{`
        @font-face {
          font-family: 'Spicy Sale';
          src: url('/fonts/Spicy%20Sale.ttf') format('truetype'),
               url('/Spicy%20Sale.ttf') format('truetype'),
               url('/fonts/Spicy%20Sale.otf') format('opentype'),
               url('/Spicy%20Sale.otf') format('opentype');
          font-weight: normal;
          font-style: normal;
          font-display: swap;
        }
        @font-face {
          font-family: 'Kelpt A3';
          src: url('/fonts/KelptA3-Regular.ttf') format('truetype'),
               url('/KelptA3-Regular.ttf') format('truetype');
          font-weight: 400;
          font-style: normal;
          font-display: swap;
        }
        @font-face {
          font-family: 'Kelpt A3';
          src: url('/fonts/KelptA3-Bold.ttf') format('truetype'),
               url('/KelptA3-Bold.ttf') format('truetype');
          font-weight: 700;
          font-style: normal;
          font-display: swap;
        }
        @font-face {
          font-family: 'Kelpt A3';
          src: url('/fonts/KelptA3-ExtraBold.ttf') format('truetype'),
               url('/KelptA3-ExtraBold.ttf') format('truetype');
          font-weight: 800;
          font-style: normal;
          font-display: swap;
        }

        @keyframes float-bulb {
          0%, 100% { transform: translateY(0); opacity: 0.4; filter: drop-shadow(0 0 0px rgba(255,186,36,0)); }
          50% { transform: translateY(-12px); opacity: 0.95; filter: drop-shadow(0 0 18px rgba(255,186,36,0.75)); }
        }
        @keyframes float-robot {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }
        @keyframes float-nodes {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.4; filter: drop-shadow(0 0 0px rgba(0,112,210,0)); }
          50% { transform: translateY(-14px) scale(1.06); opacity: 0.85; filter: drop-shadow(0 0 14px rgba(0,112,210,0.55)); }
        }
        .animate-float-bulb {
          animation: float-bulb 3.2s ease-in-out infinite;
        }
        .animate-float-robot {
          animation: float-robot 4.2s ease-in-out infinite 0.3s;
        }
        .animate-float-nodes {
          animation: float-nodes 5s ease-in-out infinite 0.8s;
        }
      `}</style>

      <OutreachSideNav onOpenModal={setActiveModal} />

      {/* ─── HERO SECTION ─── */}
      <section id="learnfirst" className="relative flex min-h-[92vh] items-center justify-center overflow-hidden bg-[#0A0B0E] pt-28 pb-20 select-none scroll-mt-20">

        {/* Subtle grid pattern background */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "32px 32px"
          }}
        />

        {/* ─── Top Left Red Fluid Blob & Gears ─── */}
        <motion.div
          initial={{ opacity: 0, x: -160, y: -160 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-0 left-0 w-[550px] h-[550px] pointer-events-none z-0"
        >
          {/* Ambient Red Glow */}
          <div className="absolute -top-24 -left-24 h-[500px] w-[500px] rounded-full bg-[#E52243] blur-[110px] opacity-40" />

          {/* Organic Fluid Wavy Red Shape */}
          <svg
            className="absolute top-0 left-0 w-[420px] sm:w-[480px] text-[#E52243] drop-shadow-[0_15px_35px_rgba(229,34,67,0.45)]"
            viewBox="0 0 500 500"
            fill="currentColor"
          >
            <path d="M0,0 L500,0 C450,110 320,60 260,180 C200,300 130,340 0,440 Z" />
          </svg>

          {/* Gear Outlines */}
          <svg
            className="absolute top-6 left-6 w-32 h-32 text-black/35 animate-[spin_40s_linear_infinite]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5m7.43-2.92c.04-.3.07-.61.07-.92 0-.31-.03-.62-.07-.92l2.09-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 13.5 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.05 11.66c-.04.3-.07.61-.07.92 0 .31.03.62.07.92L1.96 15.13c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.31.61.22l2.49-1c.52.39 1.06.73 1.69.98l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.25 1.17-.59 1.69-.98l2.49 1c.22.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.09-1.63Z" />
          </svg>
          <svg
            className="absolute top-24 left-36 w-24 h-24 text-black/30 animate-[spin_30s_linear_infinite_reverse]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5m7.43-2.92c.04-.3.07-.61.07-.92 0-.31-.03-.62-.07-.92l2.09-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 13.5 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.05 11.66c-.04.3-.07.61-.07.92 0 .31.03.62.07.92L1.96 15.13c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.31.61.22l2.49-1c.52.39 1.06.73 1.69.98l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.25 1.17-.59 1.69-.98l2.49 1c.22.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.09-1.63Z" />
          </svg>
        </motion.div>

        {/* ─── Top Right Dark Industrial Gears ─── */}
        <motion.div
          initial={{ opacity: 0, y: -80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="absolute top-0 right-0 w-80 h-80 pointer-events-none opacity-20 z-0 hidden sm:block"
        >
          <svg className="w-56 h-56 text-white/50 absolute top-4 right-4 animate-[spin_60s_linear_infinite]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5m7.43-2.92c.04-.3.07-.61.07-.92 0-.31-.03-.62-.07-.92l2.09-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 13.5 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.05 11.66c-.04.3-.07.61-.07.92 0 .31.03.62.07.92L1.96 15.13c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.31.61.22l2.49-1c.52.39 1.06.73 1.69.98l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.25 1.17-.59 1.69-.98l2.49 1c.22.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.09-1.63Z" />
          </svg>
        </motion.div>

        {/* ─── Bottom Right Blue Fluid Blob & Gears ─── */}
        <motion.div
          initial={{ opacity: 0, x: 160, y: 160 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="absolute bottom-0 right-0 w-[550px] h-[550px] pointer-events-none z-0"
        >
          {/* Ambient Blue Glow */}
          <div className="absolute -bottom-24 -right-24 h-[500px] w-[500px] rounded-full bg-[#0070D2] blur-[110px] opacity-40" />

          {/* Organic Fluid Wavy Blue Shape */}
          <svg
            className="absolute bottom-0 right-0 w-[420px] sm:w-[480px] text-[#0070D2] drop-shadow-[0_-15px_35px_rgba(0,112,210,0.45)]"
            viewBox="0 0 500 500"
            fill="currentColor"
            style={{ transform: "scaleX(-1) scaleY(-1)" }}
          >
            <path d="M0,0 L500,0 C450,110 320,60 260,180 C200,300 130,340 0,440 Z" />
          </svg>

          {/* Gears in blue blob */}
          <svg
            className="absolute bottom-8 right-8 w-28 h-28 text-black/35 animate-[spin_35s_linear_infinite]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5m7.43-2.92c.04-.3.07-.61.07-.92 0-.31-.03-.62-.07-.92l2.09-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 13.5 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.05 11.66c-.04.3-.07.61-.07.92 0 .31.03.62.07.92L1.96 15.13c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.31.61.22l2.49-1c.52.39 1.06.73 1.69.98l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.25 1.17-.59 1.69-.98l2.49 1c.22.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.09-1.63Z" />
          </svg>
        </motion.div>

        {/* ─── Bottom Left Animated Doodles (Robot, Lightbulb, Share/Nodes) ─── */}
        <div className="absolute bottom-10 left-10 z-0 pointer-events-none hidden md:block w-96 h-96">

          {/* Animated Glowing Lightbulb */}
          <motion.div
            className="absolute bottom-52 left-12 animate-float-bulb"
          >
            <svg className="w-20 h-20 text-[#FFBA24]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-1 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
              <path d="M9 18h6" />
              <path d="M10 22h4" />
            </svg>
          </motion.div>

          {/* Animated Bobbing Robot Mascot */}
          <motion.div
            className="absolute bottom-4 left-4 animate-float-robot"
          >
            <svg className="w-36 h-36 text-white/70 drop-shadow-[0_10px_24px_rgba(0,0,0,0.6)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="10" rx="2" />
              <circle cx="12" cy="5" r="2" />
              <path d="M12 7v4" />
              <line x1="8" y1="16" x2="8" y2="16.01" />
              <line x1="16" y1="16" x2="16" y2="16.01" />
              {/* Antenna pulsing tip */}
              <circle cx="12" cy="5" r="1.2" fill="#E52243" stroke="none" />
            </svg>
          </motion.div>

          {/* Animated Drifting Share/Network Nodes */}
          <motion.div
            className="absolute bottom-40 left-44 animate-float-nodes"
          >
            <svg className="w-[4.5rem] h-[4.5rem] text-[#0070D2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
          </motion.div>

        </div>

        {/* ─── CENTRAL HERO CONTENT ─── */}
        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 text-center">

          {/* Subtle Tagline Badge with Kelpt A3 Font */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#E52243]" />
            <span
              className="text-xs uppercase tracking-wider text-white/90"
              style={{ fontFamily: "\"Montserrat\", sans-serif" }}
            >
              FTC 772 Community Initiative
            </span>
          </motion.div>

          {/* ─── ACTUAL CONSTRUCTED LearnFIRST LOGO ─── */}
          {/* Transparent FIRST image + clean Spicy Sale "LEARN" aligned to reference */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="group relative flex flex-col items-center justify-center cursor-default pt-4 sm:pt-6"
          >
            {/* Ambient backlight glow */}
            <div className="absolute inset-0 -m-8 rounded-full bg-gradient-to-r from-[#E52243]/25 via-white/10 to-[#0070D2]/25 blur-3xl opacity-70 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            {/* The Logo Lockup Container */}
            <div
              className="relative inline-flex flex-col items-start select-none w-[300px] sm:w-[450px] md:w-[580px] lg:w-[660px] transition-transform duration-500 group-hover:scale-105"
              style={{ containerType: "inline-size" }}
            >
              {/* "LEARN" wordmark stacked snugly above the "FI" of FIRST */}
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

              {/* Transparent FIRST Logo Image */}
              <img
                src="/images/logo/first.png"
                alt="FIRST Logo"
                className="w-full h-auto object-contain drop-shadow-[0_16px_36px_rgba(0,0,0,0.9)]"
              />
            </div>
          </motion.div>

          {/* Subheading in Kelpt A3 Font (Strictly level with 0 tilt) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="glass-panel mt-8 max-w-2xl rounded-[28px] px-6 py-5 sm:px-8 sm:py-6 transform-none rotate-0"
            style={{ transform: "none", rotate: "0deg" }}
          >
            <p
              className="text-2xl sm:text-3xl text-white font-medium tracking-wide drop-shadow-md"
              style={{ fontFamily: "'Spicy Sale', cursive, sans-serif" }}
            >
              <span className="text-[#E52243]">Robotics</span> for Everyone,{" "}
              <span className="text-[#0070D2]">Everywhere</span>.
            </p>
            <p
              className="mt-3 text-base sm:text-lg text-white/70 leading-relaxed font-normal not-italic transform-none rotate-0"
              style={{ fontFamily: "\"Montserrat\", sans-serif", fontStyle: "normal", transform: "none" }}
            >
              Empowering the next generation of engineers, coders, and makers through hands-on workshops, accessible mentorship, and competitive robotics.
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
            style={{ fontFamily: "\"Montserrat\", sans-serif" }}
          >
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSfuT_VqdRqk0dqTzB9s7Z0ofqE1BcNTjCJSkl6wF_Wl5o_LRQ/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-7 py-3 text-sm font-bold text-black shadow-lg shadow-white/10 hover:bg-white/90 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Become an Ambassador
            </a>
            <a
              href="https://instagram.com/learnfirstrobotics"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 bg-white/[0.05] px-7 py-3 text-sm font-semibold text-white/90 backdrop-blur-md hover:bg-white/[0.1] hover:border-white/40 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              @learnfirstrobotics
            </a>
          </motion.div>

          {/* Quick Initiative Navigator */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: "first-like-a-girl", label: "#FIRSTLikeaGirl" },
              { id: "me-first", label: "M.E. FIRST" },
              { id: "childrens-book", label: "Children's Book" },
              { id: "robot-showcases", label: "Robot Showcases" },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
                }}
                className="glass-pill rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/75 hover:text-[#FFBA24] hover:border-[#FFBA24]/40 transition-colors"
              >
                {item.label} ↓
              </a>
            ))}
          </div>

          {/* ─── Bottom Presentation Badge ─── */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-12 flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-black/40 px-5 py-2.5 backdrop-blur-xl"
            style={{ fontFamily: "\"Montserrat\", sans-serif" }}
          >
            <img
              src="/images/logo/logo.png"
              alt="FTC 772 Golden Dragons"
              className="h-6 w-6 object-contain"
            />
            <span className="text-xs uppercase font-bold tracking-wider text-white/80">
              Presented by FTC 772
            </span>
            <span className="text-white/30">•</span>
            <span className="text-sm font-bold text-[#FFBA24]">
              Golden Dragons
            </span>
          </motion.div>
        </div>
      </section>

      {/* ─── SECTION 2: OFFICIAL BRAND POSTER & MISSION STATEMENT ─── */}
      <section id="mission-statement" className="relative py-24 bg-[#0E1015] border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">

            {/* Left: The Official Poster Image in a Floating Showcase Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group">
                {/* Glow backlight */}
                <div className="absolute -inset-2 bg-gradient-to-tr from-[#E52243]/30 via-transparent to-[#0070D2]/40 rounded-3xl blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Card border and image */}
                <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-black/60 shadow-2xl p-2 transition-transform duration-500 group-hover:-translate-y-2">
                  <img
                    src="/images/outreach/learnfirst-hero.png"
                    alt="LearnFIRST Official Brand Poster"
                    className="w-full max-w-[380px] h-auto rounded-xl object-cover shadow-inner"
                  />
                  <div className="mt-3 px-2 py-1 flex items-center justify-between text-xs" style={{ fontFamily: "\"Montserrat\", sans-serif" }}>
                    <span className="font-semibold text-white/70">Official Brand Poster</span>
                    <span className="font-bold text-[#FFBA24]">FTC 772</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Mission Statement Beside the Official Brand Poster */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="glass-panel glass-float glass-float-delay-1 inline-block self-start rounded-[24px] px-6 py-4 mb-6">
                <span
                  className="text-sm uppercase tracking-widest text-[#E52243] font-bold block mb-1.5"
                  style={{ fontFamily: "\"Montserrat\", sans-serif" }}
                >
                  Our Mission
                </span>

                <h2
                  className="text-3xl sm:text-5xl font-bold text-white leading-tight tracking-wide"
                  style={{ fontFamily: "\"Montserrat\", sans-serif" }}
                >
                  Raising the Bar for STEM
                </h2>
              </div>

              {/* Mission Statement Glass Card */}
              <div className="glass-panel glass-float-2 glass-float-delay-2 relative rounded-2xl p-7 sm:p-9">
                <p
                  className="text-white/90 text-lg sm:text-xl leading-relaxed font-medium relative z-10"
                  style={{ fontFamily: "\"Montserrat\", sans-serif" }}
                >
                  We started an initiative aimed to help bridge the knowledge gap between FIRST Robotics Teams! We believe that creating unity between the 3 FIRST Programs is vital to everyone&apos;s success.
                </p>
              </div>

              {/* Tagline footer badge */}
              <div className="glass-pill glass-float-3 glass-float-delay-3 mt-6 inline-flex self-start items-center gap-2 rounded-full px-4 py-2 text-sm text-white/70" style={{ fontFamily: "\"Montserrat\", sans-serif" }}>
                <span className="text-[#E52243]">★</span>
                <span>Bridging FLL, FTC, and FRC through open knowledge & community</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── SECTION 3: OUR PROGRAMS ─── */}
      <section className="py-24 bg-[#080808]">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="glass-panel glass-float glass-float-delay-4 text-center max-w-2xl mx-auto mb-16 rounded-[28px] px-6 py-5 sm:px-8 sm:py-6">
            <span
              className="text-sm font-bold uppercase tracking-wider text-[#0070D2]"
              style={{ fontFamily: "\"Montserrat\", sans-serif" }}
            >
              What We Do
            </span>
            <h2
              className="mt-2 text-4xl sm:text-5xl font-bold text-white tracking-wide"
              style={{ fontFamily: "\"Montserrat\", sans-serif" }}
            >
              Our Programs
            </h2>
            <p
              className="mt-3 text-white/60 text-base"
              style={{ fontFamily: "\"Montserrat\", sans-serif" }}
            >
              Connecting young engineers across FIRST programs with real-world guidance and hands-on experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Program 1: FLL & FTC Team Mentorship */}
            <div className="glass-panel glass-float-2 glass-float-delay-5 group relative rounded-2xl p-8 transition-all duration-300 hover:border-[#E52243]/50 hover:-translate-y-1">
              <div className="h-14 w-14 rounded-xl bg-[#E52243]/15 flex items-center justify-center text-[#E52243] mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3
                className="text-2xl sm:text-3xl font-bold text-white mb-4"
                style={{ fontFamily: "\"Montserrat\", sans-serif" }}
              >
                FLL & FTC Team Mentorship
              </h3>
              <p
                className="text-white/70 text-base leading-relaxed"
                style={{ fontFamily: "\"Montserrat\", sans-serif" }}
              >
                Direct peer-to-peer mentoring for rookie FIRST LEGO League and FTC teams, providing programming guidance, mechanical design reviews, and match strategy.
              </p>
            </div>

            {/* Program 2: Local Community STEM Expos */}
            <div className="glass-panel glass-float-3 glass-float-delay-6 group relative rounded-2xl p-8 transition-all duration-300 hover:border-[#0070D2]/50 hover:-translate-y-1">
              <div className="h-14 w-14 rounded-xl bg-[#0070D2]/15 flex items-center justify-center text-[#0070D2] mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3
                className="text-2xl sm:text-3xl font-bold text-white mb-4"
                style={{ fontFamily: "\"Montserrat\", sans-serif" }}
              >
                Local Community STEM Expos
              </h3>
              <p
                className="text-white/70 text-base leading-relaxed"
                style={{ fontFamily: "\"Montserrat\", sans-serif" }}
              >
                Bringing live robot driving stations, interactive STEM games, and engineering showcases to schools, libraries, and public technology festivals.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ─── SECTION 4: CALL TO ACTION ─── */}
      <section className="py-20 bg-gradient-to-b from-[#080808] to-[#0D1017] text-center border-t border-white/5 px-4">
        <div className="glass-panel glass-float glass-float-delay-7 container mx-auto px-6 py-10 sm:px-10 sm:py-12 max-w-3xl rounded-[32px]">
          <h2
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "\"Montserrat\", sans-serif" }}
          >
            Connect With LearnFIRST
          </h2>
          <p
            className="text-white/70 text-base sm:text-lg mb-8"
            style={{ fontFamily: "\"Montserrat\", sans-serif" }}
          >
            Want to bring a LearnFIRST robotics workshop to your school or partner with FTC 772? Reach out or follow our official social channels.
          </p>
          <div
            className="flex flex-wrap items-center justify-center gap-4"
            style={{ fontFamily: "\"Montserrat\", sans-serif" }}
          >
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSfuT_VqdRqk0dqTzB9s7Z0ofqE1BcNTjCJSkl6wF_Wl5o_LRQ/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-black shadow-lg shadow-white/10 hover:bg-white/90 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <span>Become an Ambassador</span>
            </a>
            <a
              href="https://instagram.com/learnfirstrobotics"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-black hover:bg-white/90 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <span>Follow @learnfirstrobotics</span>
            </a>
            <Link
              href="/team"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-7 py-3 text-sm font-semibold text-white hover:bg-white/[0.1] hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <span>Meet Team 772</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── SMOOTH SCROLL TRANSITION BRIDGE TO #FIRSTLikeaGirl ─── */}
      <section className="relative py-20 bg-[#07080C] overflow-hidden border-t border-b border-white/5 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-[#E52243]/15 via-transparent to-[#0070D2]/15 pointer-events-none" />
        <div className="glass-panel glass-float-2 glass-float-delay-8 container mx-auto px-6 py-8 sm:px-10 sm:py-10 text-center relative z-10 max-w-4xl rounded-[32px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-widest text-white/70 mb-4 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E52243]" />
            <span>Outreach Initiative II</span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-wide mb-3">
            Explore <span className="text-[#E52243]">#FIRST</span><span className="italic"><span className="text-white">Like</span><span className="text-[#CBD5E1]">A</span><span className="text-[#0070D2]">Girl</span></span>
          </h3>
          <p className="text-white/60 text-base max-w-xl mx-auto mb-8 leading-relaxed">
            Empowering girls and women in STEM, celebrating role models, and building a united FIRST robotics culture.
          </p>
          <a
            href="#first-like-a-girl"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('first-like-a-girl')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-3 rounded-full border border-[#E52243]/40 bg-gradient-to-r from-[#E52243]/20 via-white/5 to-[#0070D2]/20 px-8 py-3.5 text-sm font-bold text-white shadow-xl backdrop-blur-md hover:border-white/60 hover:scale-105 active:scale-95 transition-all duration-300 group cursor-pointer"
          >
            <span>Scroll to #FIRSTLikeaGirl</span>
            <svg
              className="w-4 h-4 text-white group-hover:translate-y-1 transition-transform"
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

      {/* ─── #FIRSTLikeaGirl SECTION ─── */}
      <section id="first-like-a-girl" className="relative py-28 bg-[#090A0E] text-white overflow-hidden scroll-mt-20">

        {/* Ambient Glow Orbs */}
        <div className="absolute top-0 left-1/4 h-[520px] w-[520px] rounded-full bg-[#E52243]/15 blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 h-[520px] w-[520px] rounded-full bg-[#0070D2]/15 blur-[140px] pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "32px 32px"
          }}
        />

        <div className="container mx-auto px-4 max-w-6xl relative z-10">

          {/* Header & Official Logo Lockup Showcase */}
          <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col items-center">

            {/* Ambassador Tag Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2 text-xs font-bold uppercase tracking-widest text-white/80 backdrop-blur-xl mb-8 shadow-lg"
            >
              <span className="text-[#FFBA24]">★</span>
              <span>Official Ambassador Program</span>
              <span className="text-white/30">•</span>
              <span className="text-[#E52243]">FTC 772</span>
            </motion.div>

            {/* Official #FIRSTLikeaGirl Logo Lockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative p-8 sm:p-12 rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.01] backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] w-full max-w-lg mb-8 flex flex-col items-center group"
            >
              {/* Backlight glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#E52243]/20 via-transparent to-[#0070D2]/20 rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Official FULL FIRST Logo */}
              <img
                src="/images/logo/first-full.png"
                alt="FIRST Official Logo"
                className="w-full max-w-[340px] sm:max-w-[400px] h-auto object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.8)] relative z-10 group-hover:scale-105 transition-transform duration-300"
              />

              {/* #LikeAGirl in Default Font */}
              <div
                className="text-4xl sm:text-5xl md:text-[3.25rem] font-black italic tracking-tight select-none mt-3 drop-shadow-[0_6px_16px_rgba(0,0,0,0.7)] relative z-10 text-center leading-none"
                style={{ fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Montserrat', sans-serif" }}
              >
                <span className="text-white drop-shadow-[0_2px_8px_rgba(255,255,255,0.4)]">#</span><span className="text-[#E52243] drop-shadow-[0_4px_12px_rgba(229,34,67,0.5)]">Like</span><span className="text-[#CBD5E1] drop-shadow-[0_2px_8px_rgba(203,213,225,0.4)]">A</span><span className="text-[#0070D2] drop-shadow-[0_4px_12px_rgba(0,112,210,0.5)]">Girl</span>
              </div>

              {/* Caption */}
              <div className="mt-5 pt-4 border-t border-white/10 w-full flex items-center justify-between text-xs text-white/50 relative z-10">
                <span>Created by FRC 1902</span>
                <span className="text-[#FFBA24] font-semibold">Championed by 772</span>
              </div>
            </motion.div>

            {/* Tagline & Links */}
            <p className="glass-panel glass-float-3 glass-float-delay-1 rounded-2xl px-6 py-4 text-lg sm:text-xl text-white/80 font-medium leading-relaxed max-w-2xl mb-6">
              A global social media movement to inspire, celebrate, and empower girls and women in STEM and FIRST.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://explodingbacon.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-black hover:bg-white/90 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg"
              >
                <span>Founding Team Exploding Bacon 1902</span>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <a
                href="#learnfirst"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('learnfirst')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10 hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <span>Back to LearnFIRST ↑</span>
              </a>
            </div>

          </div>

          {/* ─── MISSION STATEMENTS ─── */}
          <div className="mb-24">
            <div className="glass-panel glass-float glass-float-delay-2 text-center max-w-xl mx-auto mb-10 rounded-[28px] px-6 py-5 sm:px-8 sm:py-6">
              <span className="text-xs uppercase font-bold tracking-widest text-[#E52243]">
                Our Mission &amp; Purpose
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold text-white mt-1">
                Why #FIRSTLikeaGirl Matters
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {/* Mission Card 1 */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="glass-panel glass-float-2 glass-float-delay-3 relative rounded-3xl p-8 sm:p-10 flex flex-col justify-between group hover:border-[#E52243]/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#E52243]/10 rounded-full blur-2xl pointer-events-none group-hover:bg-[#E52243]/20 transition-all" />
                <div>
                  <div className="h-12 w-12 rounded-2xl bg-[#E52243]/15 flex items-center justify-center text-[#E52243] mb-6">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-bold text-white mb-4">Representation &amp; Role Models</h4>
                  <p className="text-white/80 text-base sm:text-lg leading-relaxed italic">
                    &ldquo;A social media movement to encourage girls and women in STEM and FIRST. By showcasing the many incredible women of FIRST and their stories, girls can find role models who they identify with and are inspired by.&rdquo;
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-[#E52243] font-semibold tracking-wider uppercase">
                  <span>★ Inspiring Future Leaders</span>
                </div>
              </motion.div>

              {/* Mission Card 2 */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="glass-panel glass-float-3 glass-float-delay-4 relative rounded-3xl p-8 sm:p-10 flex flex-col justify-between group hover:border-[#0070D2]/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#0070D2]/10 rounded-full blur-2xl pointer-events-none group-hover:bg-[#0070D2]/20 transition-all" />
                <div>
                  <div className="h-12 w-12 rounded-2xl bg-[#0070D2]/15 flex items-center justify-center text-[#0070D2] mb-6">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-bold text-white mb-4">Confidence &amp; Community</h4>
                  <p className="text-white/80 text-base sm:text-lg leading-relaxed italic">
                    &ldquo;Through this social media campaign, we empower girls with the confidence to overcome cultural pressures, follow their dreams in STEM, and become active members of the FIRST community.&rdquo;
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-[#0070D2] font-semibold tracking-wider uppercase">
                  <span>★ Breaking Barriers in STEM</span>
                </div>
              </motion.div>

            </div>
          </div>

          {/* ─── STATEMENT ON HOW 772 IS A #FIRSTLikeAGirl AMBASSADOR ─── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-24 glass-panel-strong glass-float glass-float-delay-5 rounded-3xl p-8 sm:p-12 relative overflow-hidden"
          >
            {/* Ambient Corner Flare */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFBA24]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-6">
                <span className="h-3 w-3 rounded-full bg-[#FFBA24]" />
                <span className="text-xs uppercase font-bold tracking-widest text-[#FFBA24]">
                  Ambassador Program Story
                </span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-6 leading-tight">
                Team 772 as a Proud #FIRSTLikeAGirl Ambassador
              </h3>

              <div className="space-y-5 text-white/80 text-base sm:text-lg leading-relaxed">
                <p>
                  Over the years, and even throughout the pandemic, many teams reached out to the founding team,{" "}
                  <a
                    href="https://explodingbacon.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FFBA24] font-semibold underline underline-offset-4 hover:text-white transition-colors"
                  >
                    Exploding Bacon 1902,
                  </a>{" "}
                  and asked how they could do more to build the #FIRSTLikeAGirl movement. Their enthusiasm inspired 1902 to create the #FIRSTLikeAGirl Ambassador Program.
                </p>
                <p>
                  Ever since, ambassadors are making this campaign their own by sharing their stories and making buttons/signs for their home regions and competitions, thereby changing the culture in their own countries. As we all strive to build stronger relationships, we develop a more united FIRST community of sustainable teams that support each other.
                </p>
              </div>
            </div>
          </motion.div>

          {/* ─── THE TWO CORE PILLARS ─── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-20">

            {/* Left Pillar: Who Ambassadors Are (5 cols) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 glass-panel glass-float-2 glass-float-delay-6 rounded-3xl p-8 sm:p-10 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-[#E52243] block mb-2">
                  Role &amp; Qualities
                </span>
                <h4 className="text-2xl sm:text-3xl font-bold text-white mb-6">
                  #FIRSTLikeAGirl Ambassadors:
                </h4>

                <div className="space-y-6">

                  <div className="flex items-start gap-4">
                    <div className="h-9 w-9 rounded-xl bg-[#E52243]/20 flex items-center justify-center text-[#E52243] shrink-0 mt-0.5">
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
                    <div className="h-9 w-9 rounded-xl bg-[#0070D2]/20 flex items-center justify-center text-[#0070D2] shrink-0 mt-0.5">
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
                    <div className="h-9 w-9 rounded-xl bg-[#FFBA24]/20 flex items-center justify-center text-[#FFBA24] shrink-0 mt-0.5">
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
            </motion.div>

            {/* Right Pillar: What Ambassadors Can Do in Community (7 cols) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 glass-panel glass-float-3 glass-float-delay-7 rounded-3xl p-8 sm:p-10 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-[#0070D2] block mb-2">
                  Community Action &amp; Impact
                </span>
                <h4 className="text-2xl sm:text-3xl font-bold text-white mb-6">
                  In their community, Ambassadors can:
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                  {/* Action 1 */}
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/20 transition-all">
                    <div className="h-8 w-8 rounded-lg bg-[#E52243]/15 text-[#E52243] flex items-center justify-center font-bold text-sm mb-3">
                      01
                    </div>
                    <h5 className="text-white font-semibold text-sm mb-1.5">Competition Outreach</h5>
                    <p className="text-white/70 text-xs leading-relaxed">
                      Work directly with competitions to promote #FIRSTLikeAGirl
                    </p>
                  </div>

                  {/* Action 2 */}
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/20 transition-all">
                    <div className="h-8 w-8 rounded-lg bg-[#0070D2]/15 text-[#0070D2] flex items-center justify-center font-bold text-sm mb-3">
                      02
                    </div>
                    <h5 className="text-white font-semibold text-sm mb-1.5">Signs &amp; Button Templates</h5>
                    <p className="text-white/70 text-xs leading-relaxed">
                      Download signs and button templates and create their own to share at their events
                    </p>
                  </div>

                  {/* Action 3 */}
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/20 transition-all">
                    <div className="h-8 w-8 rounded-lg bg-[#FFBA24]/15 text-[#FFBA24] flex items-center justify-center font-bold text-sm mb-3">
                      03
                    </div>
                    <h5 className="text-white font-semibold text-sm mb-1.5">Regional Event Support</h5>
                    <p className="text-white/70 text-xs leading-relaxed">
                      Contact local FLL Jr. and FLL regional partners about helping events in their area
                    </p>
                  </div>

                  {/* Action 4 */}
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/20 transition-all">
                    <div className="h-8 w-8 rounded-lg bg-[#E52243]/15 text-[#E52243] flex items-center justify-center font-bold text-sm mb-3">
                      04
                    </div>
                    <h5 className="text-white font-semibold text-sm mb-1.5">Robot Demonstrations</h5>
                    <p className="text-white/70 text-xs leading-relaxed">
                      Attend FLL and FLL Jr. competitions with their robot
                    </p>
                  </div>

                  {/* Action 5 */}
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/20 transition-all">
                    <div className="h-8 w-8 rounded-lg bg-[#0070D2]/15 text-[#0070D2] flex items-center justify-center font-bold text-sm mb-3">
                      05
                    </div>
                    <h5 className="text-white font-semibold text-sm mb-1.5">Mentoring &amp; Progression</h5>
                    <p className="text-white/70 text-xs leading-relaxed">
                      Talk to girls about FTC and FRC teams in their area and opportunities for them to continue in FIRST
                    </p>
                  </div>

                  {/* Action 6 */}
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/20 transition-all">
                    <div className="h-8 w-8 rounded-lg bg-[#FFBA24]/15 text-[#FFBA24] flex items-center justify-center font-bold text-sm mb-3">
                      06
                    </div>
                    <h5 className="text-white font-semibold text-sm mb-1.5">Meetups &amp; Connections</h5>
                    <p className="text-white/70 text-xs leading-relaxed">
                      Visit teams or create #FIRSTLikeAGirl opportunities to connect FIRST girls in their area through social meetups
                    </p>
                  </div>

                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
                <span>Direct community outreach</span>
                <span className="text-[#0070D2] font-semibold">Active in Hartsville &amp; SC</span>
              </div>
            </motion.div>

          </div>

          {/* ─── CALL TO ACTION FOR #FIRSTLikeaGirl ─── */}
          <div className="text-center rounded-3xl border border-white/10 bg-gradient-to-b from-[#131622] to-[#0A0B10] p-10 sm:p-14 shadow-2xl">
            <h4 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Get Involved with #FIRSTLikeaGirl
            </h4>
            <p className="text-white/70 text-base max-w-2xl mx-auto mb-8">
              Join the movement, download campaign materials, or connect with our team to bring #FIRSTLikeaGirl resources to your next FIRST robotics tournament.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://explodingbacon.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-black shadow-lg hover:bg-white/90 hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <span>Visit Official Campaign (Exploding Bacon 1902)</span>
              </a>
              <a
                href="mailto:contact@ftc772.org"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-7 py-3 text-sm font-semibold text-white hover:bg-white/10 hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <span>Contact FTC 772 Ambassadors</span>
              </a>
              <a
                href="#learnfirst"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('learnfirst')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-6 py-3 text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-all duration-300"
              >
                <span>Back to LearnFIRST ↑</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SMOOTH SCROLL TRANSITION BRIDGE TO M.E. FIRST ─── */}
      <section className="relative py-20 bg-[#07080C] overflow-hidden border-t border-b border-white/5 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-[#F48FB1]/15 via-transparent to-[#E11D48]/15 pointer-events-none" />
        <div className="glass-panel container mx-auto px-6 py-8 sm:px-10 sm:py-10 text-center relative z-10 max-w-4xl rounded-[32px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-widest text-white/70 mb-4 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F48FB1]" />
            <span>Outreach Initiative III</span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-wide mb-3">
            Explore <span className="text-[#F48FB1]">M.E.</span>{" "}
            <span className="italic text-[#E11D48]">FIRST</span>
          </h3>
          <p className="text-white/70 text-sm sm:text-base max-w-2xl mx-auto mb-7">
            Menstrual Equity FIRST — ensuring every tournament is inclusive and accessible by providing and restocking free menstrual products at FIRST competitions.
          </p>
          <a
            href="#me-first"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('me-first')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-3 rounded-full border border-[#F48FB1]/40 bg-gradient-to-r from-[#F48FB1]/20 via-white/5 to-[#E11D48]/20 px-8 py-3.5 text-sm font-bold text-white shadow-xl backdrop-blur-md hover:border-white/60 hover:scale-105 active:scale-95 transition-all duration-300 group cursor-pointer"
          >
            <span>Scroll to M.E. FIRST</span>
            <svg
              className="w-4 h-4 text-white group-hover:translate-y-1 transition-transform"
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

      {/* ─── M.E. FIRST SECTION ─── */}
      <section id="me-first" className="relative py-28 bg-[#080808] text-white overflow-hidden scroll-mt-20">
        {/* Ambient Glow Orbs */}
        <div className="absolute top-12 left-1/4 h-[520px] w-[520px] rounded-full bg-[#F48FB1]/15 blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 h-[520px] w-[520px] rounded-full bg-[#E11D48]/15 blur-[140px] pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          {/* Header & M.E. FIRST Lockup */}
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
            <div className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest text-white/85 mb-8">
              <span className="h-2 w-2 rounded-full bg-[#F48FB1]" />
              <span>Regional Coordinator &amp; Ambassador Team</span>
              <span className="text-white/30">•</span>
              <span className="text-[#F48FB1]">FTC 772</span>
            </div>

            <div className="glass-panel relative p-8 sm:p-10 rounded-3xl w-full max-w-lg mb-8 flex flex-col items-center group">
              <div className="flex items-center justify-center gap-4 mb-4">
                <img
                  src="/images/outreach/me-first-logo.png"
                  alt="M.E. FIRST Logo"
                  className="h-16 w-16 sm:h-20 sm:w-20 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
                />
                <div className="text-left">
                  <div
                    className="text-3xl sm:text-5xl font-black tracking-wide lowercase text-[#F48FB1] leading-none"
                    style={{ fontFamily: '"Supercharge", sans-serif' }}
                  >
                    me <span className="text-white">first</span>
                  </div>
                  <div className="text-xs uppercase tracking-[0.25em] text-white/60 mt-1.5 font-semibold">
                    Menstrual Equity FIRST
                  </div>
                </div>
              </div>

              <div className="mt-2 pt-4 border-t border-white/10 w-full flex flex-wrap items-center justify-between gap-2 text-xs text-white/55">
                <span>Founded by FRC 1868 (Space Cookies)</span>
                <span className="text-[#F48FB1] font-semibold">Coordinated by FTC 772</span>
              </div>
            </div>

            <p className="glass-panel rounded-2xl px-6 py-4 text-lg sm:text-xl text-white/80 font-medium leading-relaxed max-w-2xl mb-6">
              Promoting menstrual equity across FIRST by providing and restocking free pads and tampons at robotics events so every student can compete with confidence.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSch8xSyHlAff_5F3b-9QngJA15Mlxkde_eOHfTzRkt3uv7L6Q/viewform?usp=dialog"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F48FB1] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-black hover:bg-[#FDA4AF] hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg"
              >
                <span>Sign Up as an Ambassador</span>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <a
                href="https://frc.spacecookies.org/menstrual-equity"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-black hover:bg-white/90 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg"
              >
                <span>Space Cookies 1868 Resource Hub</span>
              </a>
              <a
                href="https://www.instagram.com/goldendragons772/"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#F48FB1]/50 hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <span>@goldendragons772</span>
              </a>
            </div>
          </div>

          {/* ─── MISSION & STATS SHOWCASE ─── */}
          <div className="space-y-8 mb-16">
            {/* Impact Counter Strip */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center text-center sm:text-left">
              <div className="border-b sm:border-b-0 sm:border-r border-white/10 pb-4 sm:pb-0 sm:pr-6">
                <div
                  className="text-4xl sm:text-5xl font-bold text-[#F48FB1] leading-none"
                  style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
                >
                  126+
                </div>
                <div className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                  Products Distributed
                </div>
              </div>
              <div className="sm:pl-2">
                <div
                  className="text-4xl sm:text-5xl font-bold text-white leading-none"
                  style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
                >
                  5
                </div>
                <div className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                  Competitions Stocked &amp; Supported
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {/* Mission Breakdown */}
              <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="text-xs uppercase font-bold tracking-widest text-[#F48FB1] block mb-2">
                    Our Goals &amp; Pit Support
                  </span>
                  <h4 className="text-2xl font-bold text-white mb-4">
                    Making Every FIRST Event Equitable
                  </h4>
                  <ul className="space-y-3 text-sm sm:text-base text-white/80">
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-[#F48FB1] flex-shrink-0" />
                      <span>Promote menstrual equity by providing and restocking free menstrual products in restrooms and team pits at FIRST events.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-[#F48FB1] flex-shrink-0" />
                      <span>Empower women in STEM so unexpected cycles never cause stress, stigma, or missed competition time.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-[#F48FB1] flex-shrink-0" />
                      <span>Serve as M.E. FIRST Regional Coordinators — teams can stop by the FTC 772 pit anytime for supplies or ambassador info.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Tournaments Supported */}
              <div className="glass-panel rounded-3xl p-6 sm:p-8">
                <span className="text-xs uppercase font-bold tracking-widest text-[#E11D48] block mb-2">
                  Events Supplied
                </span>
                <h4 className="text-2xl font-bold text-white mb-4">
                  Where We&apos;ve Provided Products
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { code: "01", name: "SC Midlands Quals", scope: "South Carolina Qualifier" },
                    { code: "02", name: "SC Championships", scope: "South Carolina State Event" },
                    { code: "03", name: "World Championships", scope: "Houston, TX" },
                    { code: "04", name: "Multinational Technical Invitational", scope: "Invitational Event" },
                    { code: "05", name: "Canadian Rockies Premier Event", scope: "International Premier Event" },
                  ].map((ev) => (
                    <div
                      key={ev.code}
                      className="flex items-start gap-3 rounded-2xl bg-white/[0.04] border border-white/10 p-3.5"
                    >
                      <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-[#F48FB1]/15 text-[#F48FB1] text-xs font-bold">
                        {ev.code}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-white leading-snug">{ev.name}</div>
                        <div className="text-[11px] text-white/55 mt-0.5">{ev.scope}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ─── CALL TO ACTION FOR M.E. FIRST ─── */}
          <div className="glass-panel text-center rounded-3xl p-10 sm:p-14">
            <h4 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Bring M.E. FIRST to Your Event
            </h4>
            <p className="text-white/75 text-base max-w-2xl mx-auto mb-8">
              Register as an M.E. FIRST ambassador through our Linktree application or connect with FTC 772 at our pit to stock supplies at your next competition.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSch8xSyHlAff_5F3b-9QngJA15Mlxkde_eOHfTzRkt3uv7L6Q/viewform?usp=dialog"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F48FB1] px-7 py-3 text-sm font-bold text-black shadow-lg hover:bg-[#FDA4AF] hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <span>M.E. FIRST Ambassador Registration</span>
              </a>
              <a
                href="mailto:contact@ftc772.org"
                className="glass-pill inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white hover:border-[#F48FB1]/50 hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <span>Contact FTC 772 Coordinators</span>
              </a>
              <a
                href="#learnfirst"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('learnfirst')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white/75 hover:text-white transition-all duration-300"
              >
                <span>Back to Top ↑</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SMOOTH SCROLL TRANSITION BRIDGE TO ORIGINAL CHILDREN'S BOOK ─── */}
      <section className="relative py-20 bg-[#07080C] overflow-hidden border-t border-b border-white/5 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFBA24]/15 via-transparent to-[#22C55E]/15 pointer-events-none" />
        <div className="glass-panel container mx-auto px-6 py-8 sm:px-10 sm:py-10 text-center relative z-10 max-w-4xl rounded-[32px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-widest text-white/70 mb-4 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFBA24]" />
            <span>Outreach Initiative IV</span>
          </div>
          <h3
            className="text-3xl sm:text-4xl lowercase tracking-wider text-white mb-3"
            style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
          >
            original <span className="text-[#FFBA24]">children&apos;s book</span>
          </h3>
          <p className="text-white/70 text-sm sm:text-base max-w-2xl mx-auto mb-7">
            Handcrafted, written, illustrated, and translated by FTC 772 to introduce young readers around the world to robotics and engineering.
          </p>
          <a
            href="#childrens-book"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("childrens-book")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-3 rounded-full border border-[#FFBA24]/40 bg-gradient-to-r from-[#FFBA24]/20 via-white/5 to-[#22C55E]/20 px-8 py-3.5 text-sm font-bold text-white shadow-xl backdrop-blur-md hover:border-white/60 hover:scale-105 active:scale-95 transition-all duration-300 group cursor-pointer"
          >
            <span>Scroll to Children&apos;s Book</span>
            <svg
              className="w-4 h-4 text-white group-hover:translate-y-1 transition-transform"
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

      {/* ─── ORIGINAL CHILDREN'S BOOK SECTION ─── */}
      <section id="childrens-book" className="relative py-28 bg-[#080808] text-white overflow-hidden scroll-mt-20">
        <div className="pointer-events-none fixed inset-0 bg-triangle-mesh bg-cover bg-center opacity-20" />
        <div className="absolute top-12 left-1/4 h-[480px] w-[480px] rounded-full bg-[#FFBA24]/12 blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 h-[480px] w-[480px] rounded-full bg-[#22C55E]/10 blur-[140px] pointer-events-none" />

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
            {/* Left: Main Story & Stats */}
            <div className="lg:col-span-7 glass-panel rounded-[32px] p-7 sm:p-10">
              <div className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#FFBA24] mb-6">
                <span className="h-2 w-2 rounded-full bg-[#FFBA24]" />
                <span>Global STEM Literacy Initiative</span>
              </div>

              <h2
                className="text-3xl sm:text-5xl lowercase tracking-[0.06em] text-white leading-[1.05]"
                style={{ fontFamily: '"Supercharge Straight Expand", sans-serif' }}
              >
                original <span className="text-[#FFBA24]">children&apos;s book</span>
              </h2>

              <ul className="mt-6 space-y-3.5 text-sm sm:text-base text-white/85">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[#FFBA24] flex-shrink-0" />
                  <span>Handcrafted our very own children&apos;s storybook to teach kids about robotics and engineering!</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[#FFBA24] flex-shrink-0" />
                  <span>Completely drawn, written, and produced by our team members.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[#FFBA24] flex-shrink-0" />
                  <span>Reached out to international teams to connect across borders and expand STEM education.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[#FFBA24] flex-shrink-0" />
                  <span>Donated books to a kindergarten in Kaiserslautern, Germany.</span>
                </li>
              </ul>

              {/* Dual Stats Row */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 text-center">
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60 mb-1">
                    Translated Into
                  </div>
                  <div
                    className="text-4xl font-bold text-[#FFBA24] leading-none"
                    style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
                  >
                    2
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-white/80 mt-1.5">
                    Languages (EN &amp; DE)
                  </div>
                </div>
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 text-center">
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60 mb-1">
                    Distributed
                  </div>
                  <div
                    className="text-4xl font-bold text-white leading-none"
                    style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
                  >
                    285
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-white/80 mt-1.5">
                    Books Globally
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setActiveModal("books")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFBA24] px-7 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-black shadow-lg hover:bg-[#FFD876] hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  <span>Join the Book Mailing List →</span>
                </button>
                <a
                  href="mailto:contact@ftc772.org"
                  className="glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:border-[#FFBA24]/50 transition-all duration-300"
                >
                  <span>Request Classroom Copies</span>
                </a>
              </div>
            </div>

            {/* Right: Illustrated Bilingual Book Cover Showcase */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4 sm:gap-5 items-center">
              {/* German Edition Cover */}
              <div className="glass-panel rounded-3xl p-4 -rotate-2 hover:rotate-0 transition-transform duration-300">
                <div className="aspect-[3/4] rounded-2xl bg-[#F8FAFC] text-[#111827] p-4 flex flex-col justify-between relative overflow-hidden border border-white/20 shadow-xl">
                  <div className="text-center">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#16A34A] mb-1">
                      German Edition
                    </div>
                    <h4 className="text-base sm:text-lg font-extrabold leading-tight text-[#111827]">
                      Wie man ein Auto baut!
                    </h4>
                  </div>
                  <div className="my-auto flex items-center justify-center">
                    <svg viewBox="0 0 120 72" className="w-full max-w-[110px]">
                      <path d="M12 62 L24 22 L42 62 L58 18" fill="none" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                      <rect x="34" y="34" width="66" height="24" rx="8" fill="#DC2626" />
                      <path d="M46 34 L56 18 L84 18 L92 34 Z" fill="#EF4444" />
                      <circle cx="50" cy="58" r="9" fill="#1F2937" />
                      <circle cx="84" cy="58" r="9" fill="#1F2937" />
                    </svg>
                  </div>
                  <div className="border-t border-black/10 pt-2 text-center text-[10px] font-bold text-[#374151]">
                    Von: The Golden Dragons
                  </div>
                </div>
              </div>

              {/* English Edition Cover */}
              <div className="glass-panel rounded-3xl p-4 rotate-2 hover:rotate-0 transition-transform duration-300 mt-6">
                <div className="aspect-[3/4] rounded-2xl bg-[#F8FAFC] text-[#111827] p-4 flex flex-col justify-between relative overflow-hidden border border-white/20 shadow-xl">
                  <div className="text-center">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#FFBA24] bg-[#080808] inline-block px-2 py-0.5 rounded-full mb-1">
                      English Edition
                    </div>
                    <h4 className="text-base sm:text-lg font-extrabold leading-tight text-[#111827] uppercase">
                      How to Build a Car!
                    </h4>
                  </div>
                  <div className="my-auto flex items-center justify-center">
                    <svg viewBox="0 0 120 72" className="w-full max-w-[110px]">
                      <path d="M12 62 L24 22 L42 62 L58 18" fill="none" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                      <rect x="34" y="34" width="66" height="24" rx="8" fill="#DC2626" />
                      <path d="M46 34 L56 18 L84 18 L92 34 Z" fill="#EF4444" />
                      <circle cx="50" cy="58" r="9" fill="#1F2937" />
                      <circle cx="84" cy="58" r="9" fill="#1F2937" />
                    </svg>
                  </div>
                  <div className="border-t border-black/10 pt-2 text-center text-[10px] font-bold text-[#374151]">
                    By: The Golden Dragons
                  </div>
                </div>
              </div>

              <div className="col-span-2 glass-panel rounded-2xl px-4 py-3 text-center text-xs text-white/70">
                Read with students across <span className="font-semibold text-[#FFBA24]">South Carolina</span> and{" "}
                <span className="font-semibold text-white">Kaiserslautern, Germany</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SMOOTH SCROLL TRANSITION BRIDGE TO ROBOT SHOWCASES ─── */}
      <section className="relative py-20 bg-[#07080C] overflow-hidden border-t border-b border-white/5 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFBA24]/15 via-transparent to-[#0070D2]/15 pointer-events-none" />
        <div className="glass-panel container mx-auto px-6 py-8 sm:px-10 sm:py-10 text-center relative z-10 max-w-4xl rounded-[32px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-widest text-white/70 mb-4 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFBA24]" />
            <span>Outreach Initiative V</span>
          </div>
          <h3
            className="text-3xl sm:text-4xl lowercase tracking-wider text-white mb-3"
            style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
          >
            robot <span className="text-[#FFBA24]">showcases</span>
          </h3>
          <p className="text-white/70 text-sm sm:text-base max-w-2xl mx-auto mb-7">
            Live FTC robot demonstrations at schools and community expos across South Carolina—teaching K–12 students how robotics works firsthand.
          </p>
          <a
            href="#robot-showcases"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("robot-showcases")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-3 rounded-full border border-[#FFBA24]/40 bg-gradient-to-r from-[#FFBA24]/20 via-white/5 to-[#0070D2]/20 px-8 py-3.5 text-sm font-bold text-white shadow-xl backdrop-blur-md hover:border-white/60 hover:scale-105 active:scale-95 transition-all duration-300 group cursor-pointer"
          >
            <span>Scroll to Robot Showcases</span>
            <svg
              className="w-4 h-4 text-white group-hover:translate-y-1 transition-transform"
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

      {/* ─── ROBOT SHOWCASES SECTION ─── */}
      <section id="robot-showcases" className="relative py-28 bg-[#090A0E] text-white overflow-hidden scroll-mt-20">
        <div className="absolute top-12 right-1/4 h-[480px] w-[480px] rounded-full bg-[#FFBA24]/10 blur-[140px] pointer-events-none" />

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
            {/* Left: Schools & Events Directory */}
            <div className="lg:col-span-7 glass-panel rounded-[32px] p-7 sm:p-10">
              <div className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#FFBA24] mb-6">
                <span className="h-2 w-2 rounded-full bg-[#FFBA24]" />
                <span>Local School &amp; Expo Demonstrations</span>
              </div>

              <h2
                className="text-3xl sm:text-5xl lowercase tracking-[0.06em] text-white leading-[1.05]"
                style={{ fontFamily: '"Supercharge Straight Expand", sans-serif' }}
              >
                robot <span className="text-[#FFBA24]">showcases</span>
              </h2>

              <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
                We visit different schools across the state and invite students to our robotics lab at GSSM to give live demonstrations on FIRST robotics and teach them about FTC.
              </p>

              {/* 2-Column Locations List */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/10">
                <div className="sm:border-r sm:border-[#FFBA24]/30 sm:pr-6">
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFBA24] mb-3">
                    Partner Schools Visited
                  </div>
                  <ul className="space-y-2.5 text-sm font-semibold uppercase tracking-wide text-white/90">
                    {[
                      "Delmae Elementary",
                      "Edwards Elementary",
                      "Sandel Elementary",
                      "Fisher Middle",
                      "Sneed Middle",
                      "Marlboro County High",
                    ].map((school) => (
                      <li key={school} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FFBA24] flex-shrink-0" />
                        <span>{school}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFBA24] mb-3">
                    Community Events
                  </div>
                  <ul className="space-y-2.5 text-sm font-semibold uppercase tracking-wide text-white/90">
                    {["Treats on the Street", "4-H STEM Expo"].map((ev) => (
                      <li key={ev} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FFBA24] flex-shrink-0" />
                        <span>{ev}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 rounded-2xl border border-[#FFBA24]/20 bg-[#FFBA24]/5 p-4 text-xs text-white/75 leading-relaxed">
                    Are you an educator or STEM coordinator in South Carolina? Invite FTC 772 for a hands-on robot driving demo or assembly!
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setActiveModal("showcase")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFBA24] px-7 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-black shadow-lg hover:bg-[#FFD876] hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  <span>Sign Up for a Robot Showcase →</span>
                </button>
                <a
                  href="#learnfirst"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("learnfirst")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white/75 hover:text-white transition-all duration-300"
                >
                  <span>Back to Top ↑</span>
                </a>
              </div>
            </div>

            {/* Right: Showcase Action Photo Grid */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              <div className="glass-panel rounded-3xl p-3">
                <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-black/50">
                  <img
                    src="/images/outreach/outreach-1.jpg"
                    alt="FTC 772 presenting robotics concepts to local students"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-2.5 px-2 flex items-center justify-between text-xs text-white/65">
                  <span>Classroom &amp; Lab Demonstrations</span>
                  <span className="font-semibold text-[#FFBA24]">FTC 772</span>
                </div>
              </div>

              <div className="glass-panel rounded-3xl p-3">
                <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-black/50">
                  <img
                    src="/images/outreach/outreach-2.jpg"
                    alt="Students driving FTC 772 robots during community STEM expo"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-2.5 px-2 flex items-center justify-between text-xs text-white/65">
                  <span>Hands-On Robot Driving Stations</span>
                  <span className="font-semibold text-[#FFBA24]">SC Schools</span>
                </div>
              </div>
            </div>
          </div>

          {/* ─── TRADEMARK ATTRIBUTION DISCLAIMER ─── */}
          <div className="glass-panel mt-16 rounded-2xl px-6 py-5 text-center max-w-3xl mx-auto">
            <p className="text-xs text-white/50 leading-relaxed max-w-2xl mx-auto">
              All FIRST® logos and trademarks are property of FIRST® (For Inspiration and Recognition of Science and Technology). All rights reserved.
            </p>
          </div>
        </div>
      </section>

      <OutreachSignupModals activeModal={activeModal} onClose={() => setActiveModal(null)} />
    </>
  );
}
