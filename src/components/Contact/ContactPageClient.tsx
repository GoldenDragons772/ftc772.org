"use client";

import { useState } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Common/Breadcrumb";

interface SocialLink {
  label: "Instagram" | "YouTube" | "GitHub" | "Discord";
  href: string;
}

interface GssmTeam {
  number: string;
  name: string;
  url: string;
  color: string;
  email: string;
  note: string;
  socials: SocialLink[];
  isCurrent?: boolean;
}

const gssmTeams: GssmTeam[] = [
  {
    number: "22972",
    name: "Excalibur",
    url: "https://22972excalibur.wixsite.com/home",
    color: "#C084FC",
    email: "22972Excalibur@gmail.com",
    note: "Tight-knit SCGSSM team focused on modular robot designs, expanding outreach, and friendly intra-school rivalry with 772.",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/gssmexcalibur_22972/" },
      { label: "YouTube", href: "https://www.youtube.com/@22972Excalibur" },
    ],
  },
  {
    number: "22534",
    name: "Function Machine",
    url: "https://sites.google.com/view/functionmachine22534/home",
    color: "#FF8EC7",
    email: "functionmachines22534@gmail.com",
    note: "SCGSSM robotics team prioritizing community and family while connecting through team interviews and live robotics demos.",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/ftcfunctionmachine/" },
      { label: "YouTube", href: "https://www.youtube.com/@ftcfunctionmachine/featured" },
    ],
  },
  {
    number: "25068",
    name: "Raptoria",
    url: "https://raptoriaftc.com/",
    color: "#EF4444",
    email: "25068raptoriagssm@gmail.com",
    note: "Student-led SCGSSM team building fast, sharing open-source CAD & tools, and bringing robotics where it's missing (home of Dinky!).",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/25068raptoria/" },
      { label: "YouTube", href: "https://www.youtube.com/@raptoria25068" },
      { label: "GitHub", href: "https://github.com/Raptoria25068" },
      { label: "Discord", href: "https://discord.gg/TjVyU83Kmj" },
    ],
  },
  {
    number: "327",
    name: "Lobotomists",
    url: "https://sites.google.com/view/327lobotomists?usp=sharing",
    color: "#60A5FA",
    email: "327lobotomists@gmail.com",
    note: "Student-led, all-girls SCGSSM FTC team creating a supportive environment that empowers women in robotics and engineering.",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/327_lobotomists/" },
    ],
  },
];

function SocialIcon({ label }: { label: SocialLink["label"] }) {
  if (label === "Instagram") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (label === "YouTube") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    );
  }
  if (label === "GitHub") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
      </svg>
    );
  }
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028z" />
    </svg>
  );
}

const smallCapsStyle: React.CSSProperties = {
  fontFamily: '"Montserrat", system-ui, sans-serif',
  fontVariantCaps: "all-small-caps",
};

export default function ContactPageClient() {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const handleCopy = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(null), 2000);
    } catch {
      // Fallback: ignore if clipboard is unavailable
    }
  };

  return (
    <div className="relative min-h-[100svh] overflow-x-clip bg-transparent pb-24 sm:pb-28">
      <div className="relative z-10">
        <Breadcrumb
          pageName="Contact Us"
          description="Reach Team 772, our faculty coach Dr. Parshall, and the other four FTC teams at GSSM."
          subtitle="Get in Touch"
          subtitleClassName="text-[11px] sm:text-xs text-[#FFBA24] font-semibold normal-case [font-variant-caps:all-small-caps] tracking-[0.22em] sm:tracking-[0.28em]"
        />

        <div className="container max-w-[1400px] px-4 sm:px-6 lg:px-8 mt-8 md:mt-10 space-y-14">
          {/* ─── DIRECT CONTACTS: TEAM & COACH ─── */}
          <div className="grid gap-6 lg:grid-cols-2 items-stretch">
            {/* Golden Dragons Team Contact */}
            <div className="glass-panel-strong h-full rounded-[32px] p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div
                  className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FFBA24]/35 bg-[#FFBA24]/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] leading-none text-[#FFD876]"
                  style={smallCapsStyle}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FFBA24] flex-shrink-0" />
                  <span>
                    Team Contact · FTC <span className="font-num">772</span>
                  </span>
                </div>

                <h2 className="font-display text-[clamp(1.6rem,3vw,2.35rem)] lowercase leading-[1.15] tracking-[0.04em] text-white overflow-visible pr-2">
                  golden <span className="text-[#FFBA24]">dragons</span>
                </h2>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/75 max-w-[54ch]">
                  Reach out to our student leadership for sponsorships, outreach workshops,
                  alliance scrimmages, or open-source engineering questions.
                </p>

                <div className="mt-6 rounded-2xl border border-white/10 bg-black/40 p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div
                      className="text-[11px] font-semibold tracking-[0.14em] text-white/60"
                      style={smallCapsStyle}
                    >
                      Team Email
                    </div>
                    <a
                      href="mailto:contact@ftc772.org"
                      className="mt-1 block text-[14px] sm:text-base font-semibold text-[#FFBA24] hover:underline break-all sm:break-normal"
                    >
                      contact@ftc772.org
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("contact@ftc772.org")}
                    className="flex-shrink-0 whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-semibold tracking-[0.10em] text-white/85 hover:text-[#FFBA24] hover:border-[#FFBA24]/40 transition-colors"
                    style={smallCapsStyle}
                  >
                    {copiedEmail === "contact@ftc772.org" ? "Copied ✓" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                <a
                  href="mailto:contact@ftc772.org"
                  className="glass-btn-solid min-h-[40px] !py-2.5 !px-5 sm:!px-6 !text-[11px] sm:!text-xs whitespace-nowrap"
                >
                  Email Team 772 →
                </a>
                <Link
                  href="/sponsor/"
                  className="glass-btn-ghost min-h-[40px] !py-2.5 !px-5 sm:!px-6 !text-[11px] sm:!text-xs whitespace-nowrap"
                >
                  Sponsorship Tiers
                </Link>
              </div>
            </div>

            {/* Coach Dr. Parshall + GSSM Robotics */}
            <div className="glass-panel-strong h-full rounded-[32px] p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div
                  className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] leading-none text-white/85"
                  style={smallCapsStyle}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white flex-shrink-0" />
                  <span>Coach &amp; Faculty Mentor</span>
                </div>

                <h2 className="font-display text-[clamp(1.6rem,3vw,2.35rem)] lowercase leading-[1.15] tracking-[0.04em] text-white overflow-visible pr-2">
                  dr. <span className="text-[#FFBA24]">parshall</span>
                </h2>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/75 max-w-[54ch]">
                  Faculty coach for GSSM&apos;s FIRST Tech Challenge robotics program in Hartsville,
                  South Carolina. Ideal for institutional inquiries, donations, and school partnerships.
                </p>

                <div className="mt-6 rounded-2xl border border-white/10 bg-black/40 p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div
                      className="text-[11px] font-semibold tracking-[0.14em] text-white/60"
                      style={smallCapsStyle}
                    >
                      Coach Email
                    </div>
                    <a
                      href="mailto:parshall@governors.school"
                      className="mt-1 block text-[14px] sm:text-base font-semibold text-[#FFBA24] hover:underline break-all sm:break-normal"
                    >
                      parshall@governors.school
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("parshall@governors.school")}
                    className="flex-shrink-0 whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-semibold tracking-[0.10em] text-white/85 hover:text-[#FFBA24] hover:border-[#FFBA24]/40 transition-colors"
                    style={smallCapsStyle}
                  >
                    {copiedEmail === "parshall@governors.school" ? "Copied ✓" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                <a
                  href="mailto:parshall@governors.school"
                  className="glass-btn-solid min-h-[40px] !py-2.5 !px-5 sm:!px-6 !text-[11px] sm:!text-xs whitespace-nowrap"
                >
                  Email Dr. Parshall →
                </a>
                <a
                  href="https://www.scgssm.org/robotics"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-btn-ghost min-h-[40px] !py-2.5 !px-5 sm:!px-6 !text-[11px] sm:!text-xs whitespace-nowrap"
                >
                  GSSM Robotics ↗
                </a>
              </div>
            </div>
          </div>

          {/* ─── SISTER GSSM FTC TEAMS (with FTC 772 featured above) ─── */}
          <div>
            <div className="mb-8 max-w-2xl">
              <div
                className="mb-3 flex items-center gap-2.5 text-[11px] sm:text-xs font-semibold tracking-[0.18em] text-white/60"
                style={smallCapsStyle}
              >
                <span className="text-[#FFBA24]" aria-hidden="true">●</span>
                <span>SCGSSM Robotics Program</span>
              </div>
              <h2 className="font-display text-[clamp(1.65rem,3.4vw,2.85rem)] lowercase leading-[1.12] tracking-[0.04em] overflow-visible pr-2">
                <span className="text-white">other gssm</span>{" "}
                <span className="text-[#FFBA24]">ftc teams.</span>
              </h2>
              <p className="mt-3 max-w-[60ch] text-sm sm:text-base leading-relaxed text-white/75">
                Alongside FTC 772, four sister FIRST Tech Challenge teams share the robotics lab at
                the South Carolina Governor&apos;s School for Science &amp; Mathematics.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-5 items-stretch">
              {gssmTeams.map((team) => (
                <div
                  key={team.number}
                  className="glass-panel group relative h-full flex flex-col justify-between rounded-[28px] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1"
                  style={
                    team.isCurrent
                      ? { borderColor: `${team.color}66` }
                      : undefined
                  }
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2.5">
                      <span
                        className="font-num text-lg font-extrabold tracking-wide"
                        style={{ color: team.color }}
                      >
                        {team.number}
                      </span>
                      <a
                        href={team.url}
                        target={team.isCurrent ? undefined : "_blank"}
                        rel={team.isCurrent ? undefined : "noopener noreferrer"}
                        className="whitespace-nowrap flex-shrink-0 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] leading-none text-white/80 hover:text-white transition-colors"
                        style={smallCapsStyle}
                      >
                        {team.isCurrent ? "FTC 772 · Home" : "Visit Site ↗"}
                      </a>
                    </div>

                    <a
                      href={team.url}
                      target={team.isCurrent ? undefined : "_blank"}
                      rel={team.isCurrent ? undefined : "noopener noreferrer"}
                      className="inline-block max-w-full"
                    >
                      <h3
                        className="font-display text-[clamp(1.05rem,1.4vw,1.2rem)] lowercase leading-[1.22] tracking-[0.04em] transition-opacity duration-300 group-hover:opacity-90 overflow-visible pr-1"
                        style={{ color: team.color }}
                      >
                        {team.name.toLowerCase()}
                      </h3>
                    </a>

                    <p className="mt-3 text-sm leading-relaxed text-white/75">{team.note}</p>
                  </div>

                  {/* Contact Email + Socials + Website Footer */}
                  <div className="mt-6 space-y-3 border-t border-white/10 pt-4">
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 min-w-0">
                      <a
                        href={`mailto:${team.email}`}
                        className="truncate min-w-0 text-xs font-medium hover:underline"
                        style={{ color: team.color }}
                      >
                        {team.email}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(team.email)}
                        className="flex-shrink-0 whitespace-nowrap px-1 py-0.5 text-[11px] font-semibold tracking-[0.08em] text-white/60 hover:text-white transition-colors"
                        style={smallCapsStyle}
                      >
                        {copiedEmail === team.email ? "Copied ✓" : "Copy"}
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        {team.socials.map((soc) => (
                          <a
                            key={soc.label}
                            href={soc.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${team.name} ${soc.label}`}
                            title={`${team.name} on ${soc.label}`}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 hover:text-white transition-colors flex-shrink-0"
                          >
                            <SocialIcon label={soc.label} />
                          </a>
                        ))}
                      </div>

                      <a
                        href={team.url}
                        target={team.isCurrent ? undefined : "_blank"}
                        rel={team.isCurrent ? undefined : "noopener noreferrer"}
                        className="whitespace-nowrap flex-shrink-0 text-[11px] font-semibold tracking-[0.10em] text-white/65 hover:text-white transition-colors flex items-center gap-1"
                        style={smallCapsStyle}
                      >
                        <span>Website</span>
                        <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
