"use client";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#080807] shadow-[0_-20px_60px_rgba(12,8,2,0.82)] pt-16 pb-20 md:pt-20 lg:pt-24">
      {/* Subtle eased gold highlight rule */}
      <div className="divider-eased absolute top-0 left-0 right-0 h-px" />

      <div className="container">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] lg:gap-8 xl:gap-12">
          {/* Brand Column */}
          <div>
            <div className="max-w-md">
              <Link href="/" className="mb-5 inline-flex items-center gap-3">
                <Image
                  src="/images/logo/logo.png"
                  alt="Golden Dragons logo"
                  className="h-14 w-auto sm:h-20 flex-shrink-0"
                  width={80}
                  height={80}
                />
                <span
                  className="text-xl sm:text-2xl lowercase tracking-wider overflow-visible pr-2"
                  style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
                >
                  <span className="text-[#FFBA24]">golden</span>{" "}
                  <span className="text-white/80">dragons</span>
                </span>
              </Link>
              <p
                className="mb-7 text-[13px] font-medium tracking-[0.08em] leading-relaxed text-white/55"
                style={{ fontVariantCaps: "all-small-caps" }}
              >
                <span className="block">
                  FTC <span className="font-num">772</span> — South Carolina Governor&apos;s School
                </span>
                <span className="block">for Science and Mathematics</span>
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.instagram.com/goldendragons772/"
                  aria-label="Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/50 transition-all duration-300 hover:bg-white/5 hover:text-[#FFBA24] hover:-translate-y-0.5"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M4 4m0 4a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z" />
                    <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
                    <path d="M16.5 7.5l0 .01" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@GoldenDragons772"
                  aria-label="YouTube"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/50 transition-all duration-300 hover:bg-white/5 hover:text-[#FFBA24] hover:-translate-y-0.5"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M18 3a5 5 0 0 1 5 5v8a5 5 0 0 1 -5 5h-12a5 5 0 0 1 -5 -5v-8a5 5 0 0 1 5 -5zm-9 6v6a1 1 0 0 0 1.514 .857l5 -3a1 1 0 0 0 0 -1.714l-5 -3a1 1 0 0 0 -1.514 .857z" />
                  </svg>
                </a>
                <a
                  href="https://github.com/GoldenDragons772"
                  aria-label="GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/50 transition-all duration-300 hover:bg-white/5 hover:text-[#FFBA24] hover:-translate-y-0.5"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <div>
              <h2
                className="mb-6 text-[13px] font-semibold tracking-[0.18em] text-white/65"
                style={{ fontVariantCaps: "all-small-caps" }}
              >
                Navigate
              </h2>
              <ul className="space-y-3">
                {[
                  { label: "Home", href: "/" },
                  { label: "Team", href: "/team/" },
                  { label: "Robot", href: "/robot/" },
                  { label: "Sponsors", href: "/sponsor/" },
                  { label: "Open Source", href: "/open-source/" },
                  { label: "Media", href: "/media/" },
                  { label: "Outreach", href: "/outreach/" },
                  { label: "Contact", href: "/contact/" },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 transition-all duration-300 hover:text-[#FFBA24] hover:translate-x-1 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <div>
              <h2
                className="mb-6 text-[13px] font-semibold tracking-[0.18em] text-white/65"
                style={{ fontVariantCaps: "all-small-caps" }}
              >
                FIRST Robotics
              </h2>
              <ul className="space-y-3">
                {/* TODO(team-verify): Confirm current FTC season label (2026-27 BIOBUZZ vs 2025-26 DECODE) across footer and docs.ftc772.org */}
                {[
                  { label: "FIRST", href: "https://www.firstinspires.org/" },
                  { label: "FTC", href: "https://www.firstinspires.org/robotics/ftc" },
                  { label: "BIOBUZZ (2026–27)", href: "https://www.firstinspires.org/robotics/ftc/game-and-season" },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      target="_blank"
                      rel="noopener noreferrer"
                      href={link.href}
                      className="text-sm text-white/50 transition-all duration-300 hover:text-[#FFBA24] hover:translate-x-1 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <div>
              <h2
                className="mb-6 text-[13px] font-semibold tracking-[0.18em] text-white/65"
                style={{ fontVariantCaps: "all-small-caps" }}
              >
                GSSM
              </h2>
              <ul className="space-y-3">
                {[
                  { label: "Robotics", href: "https://www.scgssm.org/robotics" },
                  { label: "About", href: "https://www.scgssm.org/who-we-are" },
                  { label: "Contact", href: "https://www.scgssm.org/contact" },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      target="_blank"
                      rel="noopener noreferrer"
                      href={link.href}
                      className="text-sm text-white/50 transition-all duration-300 hover:text-[#FFBA24] hover:translate-x-1 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar — spacing replaces extra divider line */}
        <div className="mt-12 flex flex-col sm:flex-row flex-wrap items-center justify-between gap-3 pt-6 text-center sm:text-left lg:mt-16">
          <p
            className="text-xs font-medium tracking-[0.1em] text-white/50"
            style={{ fontVariantCaps: "all-small-caps" }}
          >
            © <span className="font-num">2026</span> Golden Dragons. All Rights Reserved.
          </p>
          <p
            className="text-xs font-medium tracking-[0.1em] text-white/50"
            style={{ fontVariantCaps: "all-small-caps" }}
          >
            All FIRST® logos are property of FIRST®.
          </p>
          <p
            className="text-xs font-medium tracking-[0.1em] text-white/45"
            style={{ fontVariantCaps: "all-small-caps" }}
          >
            Built with 🐉 &amp; Oro in Hartsville, SC
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
