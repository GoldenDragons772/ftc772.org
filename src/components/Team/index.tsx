"use client";
import React, { useState, useEffect, useCallback } from "react";
import teamData from "./teamData";
import { Team as TeamType } from "@/types/team";

function getInitials(name: string): string {
  const cleaned = name.replace(/["']/g, "").trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}

function TeamAvatar({
  src,
  name,
  sizeClass,
  eager = false,
  className = "",
}: {
  src: string;
  name: string;
  sizeClass: string;
  eager?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        aria-hidden="true"
        className={`${sizeClass} flex items-center justify-center rounded-full border border-[#FFBA24]/45 bg-gradient-to-br from-[#FFBA24]/25 via-[#181510] to-[#0B0A08] font-num font-extrabold text-[#FFD876] tracking-wider leading-none select-none ${className}`}
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt=""
      loading={eager ? "eager" : "lazy"}
      decoding={eager ? "sync" : "async"}
      onError={() => setFailed(true)}
      className={`${sizeClass} rounded-full border border-white/15 bg-[#121218] object-cover ${className}`}
    />
  );
}

function Team() {
  const [selectedMember, setSelectedMember] = useState<TeamType | null>(null);

  const captains = teamData
    .filter((user) => user.type === "captain")
    .sort((a, b) => {
      const aLeadershipCount = a.role.filter((r) => r.toLowerCase().includes("captain")).length;
      const bLeadershipCount = b.role.filter((r) => r.toLowerCase().includes("captain")).length;
      if (aLeadershipCount !== bLeadershipCount) {
        return bLeadershipCount - aLeadershipCount;
      }
      return a.name.localeCompare(b.name);
    });
  const members = teamData
    .filter((user) => user.type === "member")
    .sort((a, b) => a.name.localeCompare(b.name));
  const alumni = teamData
    .filter((user) => user.type === "mentor")
    .sort((a, b) => {
      const yearA = a.gradYear ? parseInt(a.gradYear, 10) : 0;
      const yearB = b.gradYear ? parseInt(b.gradYear, 10) : 0;
      if (yearA !== yearB) return yearB - yearA;
      return a.name.localeCompare(b.name);
    });

  const allInteractiveMembers = [...captains, ...members, ...alumni];

  const handlePrevMember = useCallback(() => {
    if (!selectedMember) return;
    const currentIndex = allInteractiveMembers.findIndex((m) => m.id === selectedMember.id);
    if (currentIndex === -1) return;
    const prevIndex = (currentIndex - 1 + allInteractiveMembers.length) % allInteractiveMembers.length;
    setSelectedMember(allInteractiveMembers[prevIndex]);
  }, [selectedMember, allInteractiveMembers]);

  const handleNextMember = useCallback(() => {
    if (!selectedMember) return;
    const currentIndex = allInteractiveMembers.findIndex((m) => m.id === selectedMember.id);
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + 1) % allInteractiveMembers.length;
    setSelectedMember(allInteractiveMembers[nextIndex]);
  }, [selectedMember, allInteractiveMembers]);

  useEffect(() => {
    if (!selectedMember) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedMember(null);
      else if (e.key === "ArrowLeft") handlePrevMember();
      else if (e.key === "ArrowRight") handleNextMember();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedMember, handlePrevMember, handleNextMember]);

  const getRoleStyle = (role: string) => {
    const r = role.toLowerCase();
    const isCaptain = r.includes("captain");

    let baseColor = "gray";
    let borderClass = "border-gray-500/60";

    if (r.includes("mech")) {
      baseColor = isCaptain ? "purple" : "pastel-purple";
      borderClass = isCaptain ? "border-purple-500/60" : "border-purple-400/60";
    } else if (r.includes("soft")) {
      baseColor = isCaptain ? "blue" : "pastel-blue";
      borderClass = isCaptain ? "border-blue-500/60" : "border-blue-400/60";
    } else if (r.includes("drive")) {
      baseColor = isCaptain ? "orange" : "pastel-orange";
      borderClass = "border-orange-400/60";
    } else if (r.includes("strat")) {
      baseColor = "orange";
      borderClass = "border-orange-500/60";
    } else if (r.includes("elect")) {
      baseColor = "yellow";
      borderClass = "border-[#FFBA24]/60";
    } else if (r.includes("outreach") || r.includes("port")) {
      baseColor = isCaptain ? "pink" : "pastel-pink";
      borderClass = isCaptain ? "border-pink-500/60" : "border-pink-400/60";
    } else if (r.includes("scout")) {
      baseColor = "cyan";
      borderClass = "border-cyan-400/60";
    } else if (r.includes("design") || r.includes("media")) {
      baseColor = "green";
      borderClass = "border-green-500/60";
    } else if (r.includes("cnc")) {
      baseColor = "indigo";
      borderClass = "border-indigo-500/60";
    }

    const bgClass = isCaptain
      ? `metallic-${baseColor} border-[rgba(255,255,255,0.4)]`
      : `bg-black/30 ${borderClass}`;
    const textClass = isCaptain
      ? baseColor === "yellow" || baseColor.startsWith("pastel-")
        ? "text-black"
        : "text-white"
      : "text-white/85";

    return { bgClass, textClass };
  };

  const selectedIndex = selectedMember
    ? allInteractiveMembers.findIndex((m) => m.id === selectedMember.id)
    : -1;

  const smallCapsStyle: React.CSSProperties = {
    fontFamily: '"Montserrat", system-ui, sans-serif',
    fontVariantCaps: "all-small-caps",
  };

  return (
    <>
      <section id="team" className="relative overflow-x-clip">
        <div className="container relative z-10 max-w-[1400px] px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
          <div className="mb-7 flex justify-center">
            <h2
              className="glass-pill inline-flex items-center justify-center rounded-full px-6 py-2 min-h-[38px] text-sm sm:text-base font-semibold text-yellow"
              style={smallCapsStyle}
            >
              <span className="leading-[1.05] tracking-[0.26em] sm:tracking-[0.30em] -mr-[0.26em] sm:-mr-[0.30em] whitespace-nowrap [text-box:trim-both_ex_alphabetic]">
                Captains
              </span>
            </h2>
          </div>

          {/* Balanced 1x6 / 2x3 / 3x2 / 6x1 grid — eliminates orphan wrap, badge clipping, and equalizes card heights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 2xl:grid-cols-6 gap-4 2xl:gap-3.5 items-stretch mb-14">
            {captains.map((user) => (
              <div
                key={user.id}
                onClick={() => setSelectedMember(user)}
                role="button"
                tabIndex={0}
                aria-label={`View bio for ${user.name}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedMember(user);
                  }
                }}
                className="team-card captain-card glass-panel relative h-full min-h-[276px] flex flex-col items-center py-5 px-2.5 sm:px-3.5 2xl:px-2.5 rounded-[24px] border-yellow/55 transition-transform duration-300 hover:-translate-y-1.5 hover:border-yellow hover:shadow-[0_18px_48px_rgba(251,176,64,0.35)] cursor-pointer select-none group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow"
              >
                <div
                  className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 border border-yellow/40 text-yellow opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                  aria-hidden="true"
                >
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <TeamAvatar
                  src={`/images/team/members/${user.image}`}
                  name={user.name}
                  sizeClass="w-24 h-24 text-xl flex-shrink-0"
                  eager
                  className="group-hover:ring-2 group-hover:ring-yellow/60 transition-all duration-300"
                />
                <div className="pt-3 px-1.5 text-center font-names lowercase tracking-[0.04em] whitespace-nowrap leading-[1.25] font-bold text-[15px] overflow-visible">
                  <span className="gold-shine">{user.name}</span>
                </div>
                <div className="role mt-3 flex flex-wrap justify-center items-start content-start gap-1.5 text-center w-full flex-grow">
                  {user.role.map((role, idx) => {
                    const style = getRoleStyle(role);
                    const rLower = role.toLowerCase();
                    const isLongBadge =
                      rLower.includes("drive") ||
                      rLower.includes("strat") ||
                      ((rLower.includes("outreach") || rLower.includes("port")) &&
                        rLower.includes("captain"));
                    return (
                      <div
                        key={idx}
                        className={`inline-flex items-center justify-center min-h-[22px] rounded-full border ${style.bgClass} ${isLongBadge ? "px-2.5" : "px-3"} py-1 max-w-full`}
                      >
                        <span
                          className={`text-[11px] font-semibold ${isLongBadge ? "tracking-[0.03em] -mr-[0.03em]" : "tracking-[0.09em] -mr-[0.09em]"} leading-[1.05] whitespace-nowrap [text-box:trim-both_ex_alphabetic] ${style.textClass}`}
                          style={smallCapsStyle}
                        >
                          {role}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 mb-8 flex items-center gap-4 sm:gap-6">
            <h2
              className="glass-pill inline-flex items-center justify-center rounded-full px-5 sm:px-6 py-2 min-h-[38px] text-sm sm:text-base font-semibold text-yellow flex-shrink-0"
              style={smallCapsStyle}
            >
              <span className="leading-[1.05] tracking-[0.22em] sm:tracking-[0.28em] -mr-[0.22em] sm:-mr-[0.28em] whitespace-nowrap [text-box:trim-both_ex_alphabetic]">
                Team Members
              </span>
            </h2>
            <div className="divider-eased h-[1px] flex-grow rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5 items-stretch mb-16">
            {members.map((user) => (
              <div
                key={user.id}
                onClick={() => setSelectedMember(user)}
                role="button"
                tabIndex={0}
                aria-label={`View bio for ${user.name}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedMember(user);
                  }
                }}
                className="team-card member-card glass-panel relative h-full flex items-center gap-3.5 sm:gap-4 py-4 px-4 sm:px-5 rounded-[24px] transition-transform duration-300 hover:-translate-y-1 hover:border-yellow/70 hover:shadow-[0_18px_40px_rgba(251,176,64,0.22)] cursor-pointer select-none group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow"
              >
                <div
                  className="absolute top-2.5 right-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 border border-yellow/40 text-yellow opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                  aria-hidden="true"
                >
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <TeamAvatar
                  src={`/images/team/members/${user.image}`}
                  name={user.name}
                  sizeClass="w-16 h-16 sm:w-[72px] sm:h-[72px] text-lg flex-shrink-0"
                  className="group-hover:ring-2 group-hover:ring-yellow/60 transition-all duration-300"
                />
                <div className="flex flex-col flex-grow min-w-0 text-left">
                  <div className="flex items-center gap-2 mb-2 w-full pr-5">
                    <div className="font-names lowercase tracking-[0.03em] leading-[1.25] text-[15px] sm:text-[16px] text-white group-hover:text-yellow transition-colors duration-200 overflow-visible pr-1">
                      {user.name}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center content-start gap-1.5">
                    {user.role.map((role, idx) => {
                      const style = getRoleStyle(role);
                      return (
                        <div
                          key={idx}
                          className={`inline-flex items-center justify-center min-h-[22px] rounded-full border ${style.bgClass} px-3 py-1`}
                        >
                          <span
                            className={`text-[11px] font-semibold tracking-[0.09em] -mr-[0.09em] leading-[1.05] whitespace-nowrap [text-box:trim-both_ex_alphabetic] ${style.textClass}`}
                            style={smallCapsStyle}
                          >
                            {role}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 mb-8 flex items-center gap-4 sm:gap-6">
            <h2
              className="glass-pill inline-flex items-center justify-center rounded-full px-5 sm:px-6 py-2 min-h-[38px] text-sm sm:text-base font-semibold text-yellow flex-shrink-0"
              style={smallCapsStyle}
            >
              <span className="leading-[1.05] tracking-[0.22em] sm:tracking-[0.28em] -mr-[0.22em] sm:-mr-[0.28em] whitespace-nowrap [text-box:trim-both_ex_alphabetic]">
                Alumni
              </span>
            </h2>
            <div className="divider-eased h-[1px] flex-grow rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 items-stretch mb-12">
            {alumni.map((user) => {
              const isCaptain = user.role.some((role) => role.toLowerCase().includes("captain"));
              return (
                <div
                  key={user.id}
                  onClick={() => setSelectedMember(user)}
                  role="button"
                  tabIndex={0}
                  aria-label={`View profile for ${user.name}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedMember(user);
                    }
                  }}
                  className={`team-card alumni-card glass-panel relative h-full flex items-center gap-3.5 xl:gap-4 py-4 px-4 xl:px-5 rounded-[24px] transition-transform duration-300 hover:-translate-y-1 cursor-pointer select-none group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow ${isCaptain
                    ? "border-yellow/55 hover:shadow-[0_18px_48px_rgba(251,176,64,0.3)]"
                    : "hover:border-yellow/50 hover:shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
                    }`}
                >
                  <div
                    className="absolute top-2.5 right-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 border border-yellow/40 text-yellow opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                    aria-hidden="true"
                  >
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <TeamAvatar
                    src={`/images/team/members/${user.image}`}
                    name={user.name}
                    sizeClass="w-16 h-16 xl:w-[72px] xl:h-[72px] text-lg flex-shrink-0"
                    className="group-hover:ring-2 group-hover:ring-yellow/50 transition-all duration-300"
                  />
                  <div className="flex flex-col flex-grow min-w-0 text-left">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-2 w-full pr-5">
                      <div
                        className={`font-names lowercase tracking-[0.03em] leading-[1.25] text-[15px] xl:text-[16px] overflow-visible pr-1 ${isCaptain
                          ? "font-bold"
                          : "text-white group-hover:text-yellow transition-colors duration-200"
                          }`}
                      >
                        {isCaptain ? <span className="gold-shine">{user.name}</span> : user.name}
                      </div>
                      <span
                        className={`font-num inline-flex items-center justify-center flex-shrink-0 rounded-[6px] ${user.gradYear === "26" ? "metallic-yellow" : "metallic-silver"
                          } px-2 py-1 min-h-[22px] text-[11px] font-bold text-black border border-[rgba(255,255,255,0.4)] whitespace-nowrap`}
                        style={smallCapsStyle}
                      >
                        <span className="leading-[1.05] tracking-[0.06em] -mr-[0.06em] [text-box:trim-both_cap_alphabetic]">
                          C/O &apos;{user.gradYear || "25"}
                        </span>
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center content-start gap-1.5">
                      {user.role.map((role, idx) => {
                        const style = getRoleStyle(role);
                        return (
                          <div
                            key={idx}
                            className={`inline-flex items-center justify-center min-h-[22px] rounded-full border ${style.bgClass} px-3 py-1`}
                          >
                            <span
                              className={`text-[11px] font-semibold tracking-[0.09em] -mr-[0.09em] leading-[1.05] whitespace-nowrap [text-box:trim-both_ex_alphabetic] ${style.textClass}`}
                              style={smallCapsStyle}
                            >
                              {role}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Profile Modal (single backdrop-filter surface on overlay — zero nested blur) */}
      {selectedMember && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-modal-backdrop"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="glass-panel-strong relative w-full max-w-lg md:max-w-xl max-h-[92svh] overflow-y-auto overflow-x-clip rounded-[32px] border-yellow/60 p-6 sm:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.9),0_0_50px_rgba(251,176,64,0.28)] animate-pop-in text-white"
            style={{ backdropFilter: "none", WebkitBackdropFilter: "none", background: "linear-gradient(155deg, rgba(16, 14, 11, 0.96) 0%, rgba(10, 9, 8, 0.98) 60%, rgba(14, 12, 9, 0.97) 100%)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_at_top,rgba(255,186,36,0.14)_0%,rgba(255,186,36,0.04)_42%,transparent_72%)]" />

            <button
              type="button"
              onClick={() => setSelectedMember(null)}
              aria-label="Close profile card"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/80 text-white/75 transition-all duration-200 hover:border-yellow hover:text-yellow hover:scale-105"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="relative mb-5">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1 bg-gradient-to-tr from-yellow via-yellow/40 to-yellow/80 shadow-[0_0_30px_rgba(251,176,64,0.35)]">
                  <TeamAvatar
                    key={selectedMember.id}
                    src={`/images/team/members/${selectedMember.image}`}
                    name={selectedMember.name}
                    sizeClass="w-full h-full text-2xl border-2 border-black"
                    eager
                  />
                </div>
                {selectedMember.type === "captain" && (
                  <div
                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 inline-flex items-center justify-center px-3 py-1 min-h-[22px] rounded-full text-[11px] font-bold metallic-yellow text-black border border-white/50 whitespace-nowrap"
                    style={smallCapsStyle}
                  >
                    <span className="leading-[1.05] tracking-[0.14em] -mr-[0.14em] [text-box:trim-both_ex_alphabetic]">
                      Captain
                    </span>
                  </div>
                )}
                {selectedMember.type === "member" && (
                  <div
                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 inline-flex items-center justify-center px-3 py-1 min-h-[22px] rounded-full text-[11px] font-bold bg-black/90 border border-white/20 text-white/90 whitespace-nowrap"
                    style={smallCapsStyle}
                  >
                    <span className="leading-[1.05] tracking-[0.14em] -mr-[0.14em] [text-box:trim-both_ex_alphabetic]">
                      Member
                    </span>
                  </div>
                )}
                {selectedMember.type === "mentor" && (
                  <div
                    className="font-num absolute -bottom-1.5 left-1/2 -translate-x-1/2 inline-flex items-center justify-center px-3 py-1 min-h-[22px] rounded-full text-[11px] font-bold metallic-silver text-black border border-white/40 whitespace-nowrap"
                    style={smallCapsStyle}
                  >
                    <span className="leading-[1.05] tracking-[0.10em] -mr-[0.10em] [text-box:trim-both_cap_alphabetic]">
                      C/O &apos;{selectedMember.gradYear || "25"}
                    </span>
                  </div>
                )}
              </div>

              <h3
                id="member-modal-title"
                className={`mt-2 px-2 font-names text-2xl sm:text-3xl font-bold lowercase tracking-[0.04em] leading-[1.2] overflow-visible ${selectedMember.type === "captain" ? "" : "text-white"
                  }`}
              >
                {selectedMember.type === "captain" ? (
                  <span className="gold-shine">{selectedMember.name}</span>
                ) : (
                  selectedMember.name
                )}
              </h3>

              <div className="mt-3 flex flex-wrap justify-center items-center gap-1.5 max-w-md">
                {selectedMember.role.map((role, idx) => {
                  const style = getRoleStyle(role);
                  return (
                    <div
                      key={idx}
                      className={`inline-flex items-center justify-center min-h-[24px] rounded-full border ${style.bgClass} px-3.5 py-1`}
                    >
                      <span
                        className={`text-[11px] font-bold tracking-[0.10em] -mr-[0.10em] leading-[1.05] whitespace-nowrap [text-box:trim-both_ex_alphabetic] ${style.textClass}`}
                        style={smallCapsStyle}
                      >
                        {role}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="divider-eased my-5 w-24 h-[1px]" />

              <div className="relative w-full rounded-2xl border border-white/10 bg-[#0B0A08]/85 px-7 py-5 sm:px-10 sm:py-6 text-left">
                <p className="hanging-quote text-gray-200 text-sm sm:text-base leading-relaxed italic font-normal">
                  {selectedMember.bio ||
                    (selectedMember.type === "mentor"
                      ? "FTC 772 Golden Dragons alumnus."
                      : "Member of FTC Team 772 Golden Dragons.")}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-2 w-full pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={handlePrevMember}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/15 bg-white/5 text-[11px] font-semibold tracking-[0.12em] text-gray-200 whitespace-nowrap hover:border-yellow/70 hover:text-yellow hover:bg-yellow/10 transition-colors"
                  style={smallCapsStyle}
                >
                  <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                  </svg>
                  <span className="leading-[1.05] [text-box:trim-both_ex_alphabetic]">Prev</span>
                </button>
                <span
                  className="font-num text-[11px] font-semibold text-white/65 tracking-[0.14em] leading-[1.05] whitespace-nowrap [text-box:trim-both_cap_alphabetic]"
                  style={smallCapsStyle}
                >
                  {selectedIndex + 1} of {allInteractiveMembers.length}
                </span>
                <button
                  type="button"
                  onClick={handleNextMember}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/15 bg-white/5 text-[11px] font-semibold tracking-[0.12em] text-gray-200 whitespace-nowrap hover:border-yellow/70 hover:text-yellow hover:bg-yellow/10 transition-colors"
                  style={smallCapsStyle}
                >
                  <span className="leading-[1.05] [text-box:trim-both_ex_alphabetic]">Next</span>
                  <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <p
                className="mt-3 text-[11px] font-medium text-white/55 tracking-[0.10em]"
                style={smallCapsStyle}
              >
                Tip: Use ← → keys to browse, Esc to close
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Team;
