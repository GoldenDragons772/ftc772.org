"use client";

import { useState } from "react";
import AnimatedStat from "@/components/Common/AnimatedStat";
import {
  AllianceTeam,
  US_ALLIANCE_TEAMS,
  INTERNATIONAL_ALLIANCE_TEAMS,
  NETWORK_TEAM_COUNT,
  NETWORK_US_STATES_COUNT,
  NETWORK_COUNTRY_COUNT,
  NETWORK_INTL_COUNTRY_COUNT,
} from "@/data/network";
import {
  WORLD_COUNTRY_PATHS,
  MAP_PIN_COORDS,
  COUNTRY_SUB_DOTS,
  MAP_VIEWBOX,
  MapPinCoord,
} from "./worldMapData";

interface CountryPin extends MapPinCoord {
  teams: AllianceTeam[];
}

const countryPins: CountryPin[] = MAP_PIN_COORDS.map((pin) => {
  let teams: AllianceTeam[] = [];
  if (pin.id === "usa") teams = US_ALLIANCE_TEAMS;
  else if (pin.id === "canada")
    teams = INTERNATIONAL_ALLIANCE_TEAMS.filter((t) => t.location.includes("Canada"));
  else if (pin.id === "ireland")
    teams = INTERNATIONAL_ALLIANCE_TEAMS.filter((t) => t.location.includes("Ireland"));
  else if (pin.id === "uk")
    teams = INTERNATIONAL_ALLIANCE_TEAMS.filter((t) => t.location.includes("UK"));
  else if (pin.id === "romania")
    teams = INTERNATIONAL_ALLIANCE_TEAMS.filter((t) => t.location.includes("Romania"));
  else if (pin.id === "greece")
    teams = INTERNATIONAL_ALLIANCE_TEAMS.filter((t) => t.location.includes("Greece"));
  else if (pin.id === "kazakhstan")
    teams = INTERNATIONAL_ALLIANCE_TEAMS.filter((t) => t.location.includes("Kazakhstan"));

  return {
    ...pin,
    count: teams.length,
    label: `${pin.id === "usa" ? "USA" : pin.id === "uk" ? "UK" : pin.name} · ${teams.length}`,
    teams,
  };
});

export default function TeamsNetwork() {
  const [viewMode, setViewMode] = useState<"map" | "directory">("map");
  const [selectedCountryId, setSelectedCountryId] = useState<string>("usa");

  const selectedCountry = countryPins.find((c) => c.id === selectedCountryId) || countryPins[0];

  return (
    <section className="relative py-12 md:py-16">
      <div className="container relative z-10">
        {/* Section Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <div
              className="mb-3 flex items-center gap-3 text-[13px] font-semibold tracking-[0.16em] text-[#FFBA24]"
              style={{ fontVariantCaps: "all-small-caps" }}
            >
              <span className="h-2 w-2 rounded-full bg-[#FFBA24] flex-shrink-0" aria-hidden="true" />
              <span className="font-num">04</span> <span>Connected Alliances</span>
            </div>
            <h2
              className="text-[clamp(1.75rem,7.8vw,3rem)] sm:text-4xl md:text-5xl lg:text-6xl lowercase leading-[1.05] tracking-[0.06em] text-white overflow-visible pr-2"
              style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
            >
              Our Robotics <span className="text-[#FFBA24]">Network</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-white/70">
              We trade scouting notes, scrimmage, and share CAD with {NETWORK_TEAM_COUNT} FTC teams
              across {NETWORK_US_STATES_COUNT} US states and {NETWORK_COUNTRY_COUNT} countries
              ({NETWORK_INTL_COUNTRY_COUNT} outside the US).
            </p>
          </div>

          {/* View Switcher: Map View & Directory View */}
          <div className="glass-pill flex items-center gap-2 rounded-full p-1 self-start md:self-auto flex-shrink-0">
            <button
              type="button"
              onClick={() => setViewMode("map")}
              style={{ fontVariantCaps: "all-small-caps" }}
              className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-semibold tracking-[0.1em] transition-all duration-200 ${
                viewMode === "map"
                  ? "bg-[#FFBA24] text-black shadow-lg shadow-[#FFBA24]/30"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20M12 2a14.5 14.5 0 0 1 0 20M2 12h20" />
              </svg>
              <span>Map View</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("directory")}
              style={{ fontVariantCaps: "all-small-caps" }}
              className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-semibold tracking-[0.1em] transition-all duration-200 ${
                viewMode === "directory"
                  ? "bg-white text-black shadow-lg shadow-white/25"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="8" y1="6" x2="21" y2="6" />
                <line x1="8" y1="12" x2="21" y2="12" />
                <line x1="8" y1="18" x2="21" y2="18" />
                <line x1="3" y1="6" x2="3.01" y2="6" />
                <line x1="3" y1="12" x2="3.01" y2="12" />
                <line x1="3" y1="18" x2="3.01" y2="18" />
              </svg>
              <span>Directory</span>
            </button>
          </div>
        </div>

        {/* Main Network Display Card */}
        <div className="glass-panel-strong relative overflow-hidden rounded-[32px] p-4 sm:p-8 md:p-10">
          {/* Compact Legend Bar (duplicate heading removed) */}
          <div className="mb-5 border-b border-white/10 pb-4 flex flex-wrap items-center justify-between gap-3">
            <span
              className="text-[12.5px] font-semibold tracking-[0.12em] text-white/60"
              style={{ fontVariantCaps: "all-small-caps" }}
            >
              Select a country pin or switch to directory
            </span>
            <div
              className="flex flex-wrap items-center gap-4 text-[12px] font-medium tracking-[0.08em] text-white/65"
              style={{ fontVariantCaps: "all-small-caps" }}
            >
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="h-2 w-2 rounded-full bg-white shadow-[0_0_8px_#FFFFFF]" /> US Base
              </span>
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="h-2 w-2 rounded-full bg-[#FFBA24] shadow-[0_0_8px_#FFBA24]" /> International Partner
              </span>
            </div>
          </div>

          {/* 1. GRAPHICAL MAP VIEW (Vector SVG + Docked Roster Panel Below — Zero Map Clipping!) */}
          {viewMode === "map" && (
            <div className="space-y-5">
              {/* Balanced Country Filter Chips */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                {countryPins.map((cp) => (
                  <button
                    key={cp.id}
                    type="button"
                    onClick={() => setSelectedCountryId(cp.id)}
                    style={{ fontVariantCaps: "all-small-caps" }}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold tracking-[0.06em] transition-all duration-200 whitespace-nowrap ${
                      selectedCountryId === cp.id
                        ? "border border-[#FFBA24] bg-[#FFBA24]/20 text-[#FFD876]"
                        : "border border-white/10 bg-white/5 text-white/70 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    <span aria-hidden="true">{cp.flag}</span>
                    <span>{cp.id === "uk" ? "UK" : cp.name}</span>
                    <span className="font-num rounded-full bg-black/40 px-1.5 text-[11px] font-semibold text-white/85">
                      {cp.count}
                    </span>
                  </button>
                ))}
              </div>

              {/* Graphic World Map Frame (Full unobstructed view — no floating popup covering Asia/Australia!) */}
              <div className="relative w-full aspect-[1000/500] min-h-[260px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-white/10 bg-[#08090d] shadow-2xl">
                <svg
                  viewBox={MAP_VIEWBOX}
                  className="w-full h-full select-none"
                  preserveAspectRatio="xMidYMid meet"
                  role="img"
                  aria-label="World map of FTC 772 connected alliance teams"
                >
                  <defs>
                    <linearGradient id="vectorTelemetryGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                      <stop offset="30%" stopColor="#FFBA24" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#FFBA24" stopOpacity="0.35" />
                    </linearGradient>

                    <pattern id="vectorGridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1" />
                    </pattern>

                    <radialGradient id="hqRadialGlow" cx="29%" cy="36%" r="22%">
                      <stop offset="0%" stopColor="#FFBA24" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="#FFBA24" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="euRadialGlow" cx="54%" cy="28%" r="24%">
                      <stop offset="0%" stopColor="#FFBA24" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="#FFBA24" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <rect width="100%" height="100%" fill="url(#vectorGridPattern)" />
                  <rect width="100%" height="100%" fill="url(#hqRadialGlow)" />
                  <rect width="100%" height="100%" fill="url(#euRadialGlow)" />

                  {/* Vector World Countries Layer */}
                  <g className="world-countries-layer">
                    {WORLD_COUNTRY_PATHS.map((country) => {
                      const isPartner = !!country.partnerId;
                      const isSelected = selectedCountryId === country.partnerId;

                      if (isPartner && country.partnerId) {
                        return (
                          <path
                            key={country.id}
                            id={`vector-country-${country.partnerId}`}
                            d={country.d}
                            onClick={() => setSelectedCountryId(country.partnerId!)}
                            className="cursor-pointer transition-colors duration-200"
                            fill={
                              isSelected
                                ? "rgba(255, 186, 36, 0.36)"
                                : "rgba(255, 186, 36, 0.12)"
                            }
                            stroke={isSelected ? "#FFD876" : "#FFBA24"}
                            strokeWidth={isSelected ? 2.0 : 1.0}
                          >
                            <title>{`${country.name} (${countryPins.find((p) => p.id === country.partnerId)?.count ?? 0} Teams)`}</title>
                          </path>
                        );
                      }

                      return (
                        <path
                          key={country.id}
                          d={country.d}
                          fill="rgba(255, 255, 255, 0.025)"
                          stroke="rgba(255, 255, 255, 0.16)"
                          strokeWidth={0.65}
                        />
                      );
                    })}
                  </g>

                  {/* Telemetry Alliance Arcs (lightweight stroke glow instead of expensive feGaussianBlur) */}
                  <g className="arcs-layer">
                    {countryPins
                      .filter((c) => c.arcPath)
                      .map((c) => {
                        const isSelected = selectedCountryId === c.id;
                        return (
                          <g key={`vector-arc-${c.id}`}>
                            {isSelected && (
                              <path
                                d={c.arcPath!}
                                fill="none"
                                stroke="#FFBA24"
                                strokeWidth={5}
                                strokeOpacity={0.22}
                              />
                            )}
                            <path
                              d={c.arcPath!}
                              fill="none"
                              stroke="url(#vectorTelemetryGrad)"
                              strokeWidth={isSelected ? 2.2 : 1.2}
                              strokeDasharray={isSelected ? "6 3" : "4 4"}
                              strokeOpacity={isSelected ? 0.95 : 0.45}
                            />
                          </g>
                        );
                      })}
                  </g>

                  {/* Sub-Dots Layer */}
                  <g className="subdots-layer">
                    {COUNTRY_SUB_DOTS.map((dot) => {
                      const isCountrySelected = selectedCountryId === dot.countryId;
                      return (
                        <g
                          key={`subdot-${dot.countryId}-${dot.number}`}
                          className="cursor-pointer"
                          transform={`translate(${dot.x}, ${dot.y})`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCountryId(dot.countryId);
                          }}
                        >
                          <circle
                            r={isCountrySelected ? 4.4 : 3.2}
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth={0.8}
                            opacity={isCountrySelected ? 0.55 : 0.25}
                          />
                          <circle
                            r={isCountrySelected ? 2.6 : 2.0}
                            fill="#FFFFFF"
                            stroke="rgba(0, 0, 0, 0.85)"
                            strokeWidth={0.8}
                          />
                          <title>{`${dot.number} · ${dot.name} (${dot.location})`}</title>
                        </g>
                      );
                    })}
                  </g>

                  {/* Pins & Non-Overlapping Labels with Subtle Leader Lines */}
                  <g className="pins-layer">
                    {countryPins.map((cp) => {
                      const isSelected = selectedCountryId === cp.id;
                      const isHQ = cp.id === "usa";
                      const ox = cp.labelOffsetX ?? 0;
                      const oy = cp.labelOffsetY ?? (cp.badgePosition === "top" ? -24 : 26);
                      const pillWidth = Math.max(76, Math.round(cp.label.length * 6.8 + 20));

                      return (
                        <g
                          key={`vector-pin-${cp.id}`}
                          onClick={() => setSelectedCountryId(cp.id)}
                          transform={`translate(${cp.x}, ${cp.y})`}
                          className="cursor-pointer group/pin"
                        >
                          {/* Subtle leader line to offset badge */}
                          <line
                            x1={0}
                            y1={0}
                            x2={ox}
                            y2={oy}
                            stroke={isSelected ? "#FFD876" : "rgba(255,255,255,0.28)"}
                            strokeWidth={isSelected ? 1.1 : 0.7}
                          />

                          {/* Halo ring (no heavy feGaussianBlur) */}
                          <circle
                            r={isSelected ? 10 : isHQ ? 8.5 : 6.5}
                            fill={isHQ ? "rgba(255,255,255,0.16)" : "rgba(255,186,36,0.18)"}
                            stroke={isHQ ? "#FFFFFF" : "#FFBA24"}
                            strokeWidth={0.9}
                            strokeOpacity={isSelected ? 0.8 : 0.45}
                          />

                          {/* Center Dot */}
                          <circle
                            r={isHQ ? 5.0 : isSelected ? 4.6 : 3.8}
                            fill={isHQ ? "#FFFFFF" : "#FFBA24"}
                            stroke={isHQ ? "#FFBA24" : "#000000"}
                            strokeWidth={isHQ ? 1.8 : 1.4}
                          />

                          {/* Badge Pill */}
                          <g transform={`translate(${ox}, ${oy})`}>
                            <rect
                              x={-pillWidth / 2}
                              y="-10"
                              width={pillWidth}
                              height="20"
                              rx="10"
                              className={`transition-colors duration-200 ${
                                isSelected
                                  ? "fill-[#FFBA24] stroke-white"
                                  : "fill-[#08090d]/95 stroke-white/25 group-hover/pin:stroke-[#FFBA24]/70"
                              }`}
                              strokeWidth={1}
                            />
                            <text
                              textAnchor="middle"
                              y="3.8"
                              className={`text-[11px] font-bold tracking-[0.06em] select-none ${
                                isSelected ? "fill-black" : "fill-white/95 group-hover/pin:fill-[#FFBA24]"
                              }`}
                              style={{ fontFamily: '"Montserrat", sans-serif', fontVariantCaps: "all-small-caps" }}
                            >
                              {cp.label}
                            </text>
                          </g>
                        </g>
                      );
                    })}
                  </g>
                </svg>
              </div>

              {/* Docked Selected Country Roster Card BELOW the Map (Zero clipping, zero overlap!) */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl" aria-hidden="true">{selectedCountry.flag}</span>
                    <div>
                      <div className="text-sm font-bold text-white tracking-wide">
                        {selectedCountry.name}
                      </div>
                      <div
                        className="text-[11.5px] tracking-[0.08em] text-[#FFBA24] font-semibold"
                        style={{ fontVariantCaps: "all-small-caps" }}
                      >
                        <span className="font-num">{selectedCountry.count}</span>{" "}
                        {selectedCountry.count === 1 ? "Connected Team" : "Connected Teams"}
                      </div>
                    </div>
                  </div>
                  {selectedCountry.id === "usa" && (
                    <span
                      className="rounded-md border border-[#FFBA24]/30 bg-[#FFBA24]/10 px-2.5 py-0.5 text-[11px] font-bold tracking-[0.1em] text-[#FFBA24] whitespace-nowrap"
                      style={{ fontVariantCaps: "all-small-caps" }}
                    >
                      FTC <span className="font-num">772</span> HQ
                    </span>
                  )}
                </div>

                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {selectedCountry.teams.map((team) => (
                    <div
                      key={team.number}
                      className="flex items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-xs transition-colors hover:bg-white/[0.06]"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-num font-bold text-[#FFBA24] tracking-wide flex-shrink-0">
                          {team.number}
                        </span>
                        <span className="font-medium text-white/90 truncate">
                          {team.name}
                        </span>
                      </div>
                      <span className="max-w-[44%] truncate rounded bg-white/10 px-1.5 py-0.5 text-[11px] font-medium text-white/75 flex-shrink-0">
                        {team.location}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. DIRECTORY VIEW (Dual-Column Full Roster) */}
          {viewMode === "directory" && (
            <div className="grid gap-x-12 gap-y-6 lg:grid-cols-2">
              {/* Left Column: US Teams */}
              <div>
                <div
                  className="mb-4 flex items-center justify-between gap-2 border-b border-white/10 pb-2 text-[12px] font-semibold tracking-[0.14em] text-white/60"
                  style={{ fontVariantCaps: "all-small-caps" }}
                >
                  <span className="flex items-center gap-2">
                    <span aria-hidden="true">🇺🇸</span>
                    <span>United States Alliances</span>
                  </span>
                  <span className="font-num whitespace-nowrap">{US_ALLIANCE_TEAMS.length} Teams</span>
                </div>
                <div className="space-y-1">
                  {US_ALLIANCE_TEAMS.map((team) => (
                    <div
                      key={team.number}
                      className="group flex items-center justify-between gap-2 rounded-xl px-2.5 sm:px-4 py-2.5 transition-all duration-200 hover:bg-white/5 hover:translate-x-1"
                    >
                      <div className="flex items-center gap-3 sm:gap-6 min-w-0">
                        <span className="font-num w-14 sm:w-20 flex-shrink-0 text-left text-sm sm:text-lg font-extrabold tracking-wide text-white">
                          {team.number}
                        </span>
                        <span className="text-sm font-medium text-white/90 group-hover:text-white truncate">
                          {team.name}
                        </span>
                      </div>
                      <span className="rounded-md border border-white/10 bg-white/5 px-2 sm:px-2.5 py-0.5 text-[11px] sm:text-xs font-semibold text-white/75 flex-shrink-0">
                        {team.location}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: International Teams */}
              <div>
                <div
                  className="mb-4 flex items-center justify-between gap-2 border-b border-white/10 pb-2 text-[12px] font-semibold tracking-[0.14em] text-[#FFBA24]/85"
                  style={{ fontVariantCaps: "all-small-caps" }}
                >
                  <span className="flex items-center gap-2">
                    <span aria-hidden="true">🌍</span>
                    <span>International Alliances</span>
                  </span>
                  <span className="font-num whitespace-nowrap">{INTERNATIONAL_ALLIANCE_TEAMS.length} Teams</span>
                </div>
                <div className="space-y-1">
                  {INTERNATIONAL_ALLIANCE_TEAMS.map((team) => (
                    <div
                      key={team.number}
                      className="group flex flex-wrap xs:flex-nowrap items-center justify-between gap-x-2 gap-y-1 rounded-xl px-2.5 sm:px-4 py-2.5 transition-all duration-200 hover:bg-[#FFBA24]/5 hover:translate-x-1"
                    >
                      <div className="flex items-center gap-3 sm:gap-6 min-w-0">
                        <span className="font-num w-14 sm:w-20 flex-shrink-0 text-left text-sm sm:text-lg font-extrabold tracking-wide text-[#FFBA24] group-hover:text-[#FFD876]">
                          {team.number}
                        </span>
                        <span className="text-sm font-medium text-white/90 group-hover:text-white truncate">
                          {team.name}
                        </span>
                      </div>
                      <span className="max-w-full xs:max-w-[44%] truncate rounded-md border border-[#FFBA24]/20 bg-[#FFBA24]/10 px-2 sm:px-2.5 py-0.5 text-[11px] sm:text-xs font-semibold text-[#FFBA24] flex-shrink-0 ml-auto">
                        {team.location}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Quick Alliance Stats Bar (computed dynamically from data arrays) */}
          <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div>
              <AnimatedStat value={NETWORK_TEAM_COUNT} className="text-2xl sm:text-[1.7rem] text-white" />
              <div
                className="text-[12px] font-medium tracking-[0.1em] text-white/60 mt-1.5"
                style={{ fontVariantCaps: "all-small-caps" }}
              >
                Connected Teams
              </div>
            </div>
            <div>
              <AnimatedStat value={NETWORK_US_STATES_COUNT} className="text-2xl sm:text-[1.7rem] text-white" />
              <div
                className="text-[12px] font-medium tracking-[0.1em] text-white/60 mt-1.5"
                style={{ fontVariantCaps: "all-small-caps" }}
              >
                US States
              </div>
            </div>
            <div>
              <AnimatedStat value={NETWORK_COUNTRY_COUNT} className="text-2xl sm:text-[1.7rem] text-[#FFBA24]" />
              <div
                className="text-[12px] font-medium tracking-[0.1em] text-white/60 mt-1.5"
                style={{ fontVariantCaps: "all-small-caps" }}
              >
                Countries Total
              </div>
            </div>
            <div>
              <AnimatedStat value="100%" className="text-2xl sm:text-[1.7rem] text-[#FFBA24]" />
              <div
                className="text-[12px] font-medium tracking-[0.1em] text-white/60 mt-1.5"
                style={{ fontVariantCaps: "all-small-caps" }}
              >
                Gracious Professionalism
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
