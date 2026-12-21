"use client";

import { useEffect, useRef, useState } from "react";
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
  SC_HQ_COORDS,
  MapPinCoord,
} from "./worldMapData";

interface CountryPin extends MapPinCoord {
  teams: AllianceTeam[];
}

type ZoomTheater = "corridor" | "usa" | "eurasia" | "global";

interface ViewBoxRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

const THEATER_VIEWBOXES: Record<ZoomTheater, ViewBoxRect> = {
  corridor: { x: 155, y: 42, w: 620, h: 310 },
  usa: { x: 172, y: 98, w: 220, h: 110 },
  eurasia: { x: 448, y: 88, w: 280, h: 140 },
  global: { x: 0, y: 0, w: 1000, h: 500 },
};

const THEATER_LABELS: { id: ZoomTheater; label: string }[] = [
  { id: "corridor", label: "Corridor" },
  { id: "usa", label: "USA" },
  { id: "eurasia", label: "Eurasia" },
  { id: "global", label: "Global" },
];

const SONAR_RING_RADII = [55, 115, 185, 265, 355, 455];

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

interface TeamDot {
  id: string;
  countryId: string;
  number: string;
  name: string;
  location: string;
  flag: string;
  x: number;
  y: number;
  isInternational: boolean;
  isHQ?: boolean;
}

const TEAM_DOTS: TeamDot[] = [
  {
    id: "hq-772",
    countryId: "usa",
    number: "772 HQ",
    name: "Golden Dragons",
    location: "Hartsville, SC",
    flag: "🇺🇸",
    x: SC_HQ_COORDS.x,
    y: SC_HQ_COORDS.y,
    isInternational: false,
    isHQ: true,
  },
  ...COUNTRY_SUB_DOTS.map((d) => ({
    id: `${d.countryId}-${d.number}`,
    countryId: d.countryId,
    number: d.number,
    name: d.name,
    location: d.location,
    flag: d.countryId === "romania" ? "🇷🇴" : "🇺🇸",
    x: d.x,
    y: d.y,
    isInternational: d.countryId !== "usa",
  })),
  ...countryPins
    .filter((cp) => cp.id !== "usa" && cp.id !== "romania" && cp.teams.length > 0)
    .map((cp) => ({
      id: `${cp.id}-${cp.teams[0].number}`,
      countryId: cp.id,
      number: cp.teams[0].number,
      name: cp.teams[0].name,
      location: cp.teams[0].location,
      flag: cp.flag,
      x: cp.x,
      y: cp.y,
      isInternational: true,
    })),
];

interface TeamCluster {
  id: string;
  x: number;
  y: number;
  teams: TeamDot[];
  isCluster: boolean;
  isHQ: boolean;
  isInternational: boolean;
  primaryCountryId: string;
}

function buildMapClusters(dots: TeamDot[], threshold: number): TeamCluster[] {
  const visited = new Array<boolean>(dots.length).fill(false);
  const result: TeamCluster[] = [];

  for (let i = 0; i < dots.length; i++) {
    if (visited[i]) continue;
    visited[i] = true;
    const queue = [dots[i]];
    const group: TeamDot[] = [];

    while (queue.length > 0) {
      const cur = queue.shift()!;
      group.push(cur);
      for (let j = 0; j < dots.length; j++) {
        if (visited[j]) continue;
        if (Math.hypot(cur.x - dots[j].x, cur.y - dots[j].y) <= threshold) {
          visited[j] = true;
          queue.push(dots[j]);
        }
      }
    }

    if (group.length > 3) {
      const cx = group.reduce((sum, t) => sum + t.x, 0) / group.length;
      const cy = group.reduce((sum, t) => sum + t.y, 0) / group.length;
      const hasHQ = group.some((t) => t.isHQ);
      const hasIntl = group.every((t) => t.isInternational);
      const sorted = [...group].sort((a, b) => (a.isHQ ? -1 : b.isHQ ? 1 : 0));
      result.push({
        id: `cluster-${sorted.map((t) => t.id).join("_")}`,
        x: cx,
        y: cy,
        teams: sorted,
        isCluster: true,
        isHQ: hasHQ,
        isInternational: hasIntl,
        primaryCountryId: sorted[0].countryId,
      });
    } else {
      for (const t of group) {
        result.push({
          id: t.id,
          x: t.x,
          y: t.y,
          teams: [t],
          isCluster: false,
          isHQ: !!t.isHQ,
          isInternational: t.isInternational,
          primaryCountryId: t.countryId,
        });
      }
    }
  }

  return result;
}

export default function TeamsNetwork() {
  const [viewMode, setViewMode] = useState<"map" | "directory">("map");
  const [selectedCountryId, setSelectedCountryId] = useState<string>("usa");
  const [hoveredNode, setHoveredNode] = useState<TeamCluster | null>(null);
  const [theater, setTheater] = useState<ZoomTheater>("corridor");
  const [vb, setVb] = useState<ViewBoxRect>(THEATER_VIEWBOXES.corridor);
  const [isMapInView, setIsMapInView] = useState<boolean>(true);
  const mapFrameRef = useRef<HTMLDivElement | null>(null);
  const vbRef = useRef<ViewBoxRect>(THEATER_VIEWBOXES.corridor);

  const selectedCountry = countryPins.find((c) => c.id === selectedCountryId) || countryPins[0];

  // Pause radar sweep & sonar rings when map scrolls offscreen
  useEffect(() => {
    const el = mapFrameRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        setIsMapInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [viewMode]);

  // Smoothly interpolate SVG viewBox when switching zoom theaters
  useEffect(() => {
    const target = THEATER_VIEWBOXES[theater];
    const start = vbRef.current;
    if (
      Math.abs(start.x - target.x) < 0.2 &&
      Math.abs(start.y - target.y) < 0.2 &&
      Math.abs(start.w - target.w) < 0.2
    ) {
      vbRef.current = target;
      setVb(target);
      return;
    }

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      vbRef.current = target;
      setVb(target);
      return;
    }

    let raf = 0;
    const duration = 420;
    const t0 = performance.now();

    const step = (now: number) => {
      const raw = Math.min(1, (now - t0) / duration);
      const ease = 1 - Math.pow(1 - raw, 3);
      const next: ViewBoxRect = {
        x: start.x + (target.x - start.x) * ease,
        y: start.y + (target.y - start.y) * ease,
        w: start.w + (target.w - start.w) * ease,
        h: start.h + (target.h - start.h) * ease,
      };
      vbRef.current = next;
      setVb(next);
      if (raw < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [theater]);

  const handleSelectCountry = (id: string) => {
    setSelectedCountryId(id);
    const isAmericas = id === "usa" || id === "canada";
    if (theater === "usa" && !isAmericas) {
      setTheater("eurasia");
    } else if (theater === "eurasia" && isAmericas) {
      setTheater("usa");
    }
  };

  // Scale factor relative to default "corridor" (w = 620) so strokes & dots stay crisp at every zoom
  const s = vb.w / 620;
  const viewBoxStr = `${vb.x.toFixed(2)} ${vb.y.toFixed(2)} ${vb.w.toFixed(2)} ${vb.h.toFixed(2)}`;
  const clusterThreshold = 11 * (THEATER_VIEWBOXES[theater].w / 620);
  const mapNodes = buildMapClusters(TEAM_DOTS, clusterThreshold);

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

          {/* 1. GRAPHICAL RADAR MAP VIEW (Zoomable High-Res Vector SVG + Sonar Telemetry + Docked Roster) */}
          {viewMode === "map" && (
            <div className="space-y-5">
              {/* Country Filter Chips (horizontal scroll strip on mobile) + Theater Zoom Controls */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2.5">
                <div
                  className="flex flex-nowrap sm:flex-wrap items-center justify-start gap-1.5 overflow-x-auto sm:overflow-visible -mx-1 px-1 pb-1 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  role="group"
                  aria-label="Filter connected teams by country"
                >
                  {countryPins.map((cp) => (
                    <button
                      key={cp.id}
                      type="button"
                      onClick={() => handleSelectCountry(cp.id)}
                      aria-pressed={selectedCountryId === cp.id}
                      style={{ fontVariantCaps: "all-small-caps" }}
                      className={`flex items-center gap-1.5 flex-shrink-0 rounded-full px-3 py-1.5 sm:py-1 text-[12px] font-semibold tracking-[0.06em] transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] whitespace-nowrap ${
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

                {/* Radar Zoom Theater Presets */}
                <div
                  className="flex items-center gap-1 self-start sm:self-auto rounded-full border border-white/10 bg-black/50 p-1"
                  role="group"
                  aria-label="Map zoom region"
                >
                  {THEATER_LABELS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTheater(item.id)}
                      aria-pressed={theater === item.id}
                      style={{ fontVariantCaps: "all-small-caps" }}
                      className={`rounded-full px-2.5 py-1 sm:py-0.5 text-[11px] font-semibold tracking-[0.08em] transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97] whitespace-nowrap ${
                        theater === item.id
                          ? "bg-[#FFBA24] text-black"
                          : "text-white/65 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Compact Mobile HUD Strip (kept outside map so zero landmass is covered on small screens) */}
              <div className="flex sm:hidden items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.1em]">
                <span className="flex items-center gap-1.5 text-[#FFBA24]" style={{ fontVariantCaps: "all-small-caps" }}>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FFBA24]" aria-hidden="true" />
                  <span>FTC <span className="font-num">772</span> HQ</span>
                </span>
                <span className="text-white/80" style={{ fontVariantCaps: "all-small-caps" }}>
                  {selectedCountry.id === "uk" ? "UK" : selectedCountry.name}{" "}
                  <span className="font-num text-white/55">({selectedCountry.count})</span>
                </span>
              </div>

              {/* Graphic Sonar Radar Map Frame */}
              <div
                ref={mapFrameRef}
                className={`relative w-full aspect-[2/1] min-h-[220px] sm:min-h-[400px] rounded-2xl overflow-hidden border border-[#FFBA24]/20 bg-[#080808] shadow-2xl ${
                  isMapInView ? "" : "is-offscreen"
                }`}
              >
                {/* Top Radar HUD Bar (desktop/tablet only; zero nested backdrop-filter) */}
                <div className="pointer-events-none hidden sm:flex absolute inset-x-3 top-3 z-20 flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 rounded-full border border-[#FFBA24]/25 bg-[#0a0a0a]/92 px-3 py-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FFBA24]" aria-hidden="true" />
                    <span
                      className="text-[11px] font-semibold tracking-[0.12em] text-[#FFBA24]"
                      style={{ fontVariantCaps: "all-small-caps" }}
                    >
                      Sonar // FTC <span className="font-num">772</span> HQ
                    </span>
                    <span className="font-num text-[11px] text-white/55">
                      34.37°N 80.07°W
                    </span>
                  </div>

                  <div
                    className="rounded-full border border-white/15 bg-[#0a0a0a]/92 px-3 py-1 text-[11px] font-semibold tracking-[0.1em] text-white/85"
                    style={{ fontVariantCaps: "all-small-caps" }}
                  >
                    Lock:{" "}
                    <span className="text-[#FFD876]">
                      {selectedCountry.id === "uk" ? "UK" : selectedCountry.name}
                    </span>{" "}
                    <span className="font-num text-white/55">({selectedCountry.count})</span>
                  </div>
                </div>

                {/* Bottom-left subtle radar scale legend */}
                <div className="pointer-events-none absolute bottom-2.5 left-3 z-20 hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-[#0a0a0a]/90 px-2.5 py-0.5 text-[11px] font-medium tracking-[0.08em] text-white/60">
                  <span className="inline-block h-[1px] w-6 bg-[#FFBA24]/70" />
                  <span style={{ fontVariantCaps: "all-small-caps" }}>
                    {theater === "usa"
                      ? "Sector: North America"
                      : theater === "eurasia"
                        ? "Sector: Eurasia"
                        : theater === "global"
                          ? "Sector: Global"
                          : "Sector: Atlantic Corridor"}
                  </span>
                </div>

                <svg
                  viewBox={viewBoxStr}
                  className="w-full h-full select-none"
                  preserveAspectRatio="xMidYMid meet"
                  shapeRendering="geometricPrecision"
                  role="img"
                  aria-label="Sonar radar map of FTC 772 connected alliance teams"
                >
                  <defs>
                    <linearGradient id="radarSweepGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFBA24" stopOpacity="0.16" />
                      <stop offset="55%" stopColor="#FFBA24" stopOpacity="0.06" />
                      <stop offset="100%" stopColor="#FFBA24" stopOpacity="0" />
                    </linearGradient>

                    <pattern
                      id="vectorGridPattern"
                      width={24 * s}
                      height={24 * s}
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d={`M ${24 * s} 0 L 0 0 0 ${24 * s}`}
                        fill="none"
                        stroke="rgba(255, 186, 36, 0.045)"
                        strokeWidth={0.6 * s}
                      />
                    </pattern>

                    <radialGradient id="hqRadialGlow" cx="29%" cy="36%" r="28%">
                      <stop offset="0%" stopColor="#FFBA24" stopOpacity="0.16" />
                      <stop offset="100%" stopColor="#FFBA24" stopOpacity="0" />
                    </radialGradient>

                    <radialGradient id="radarVignette" cx="50%" cy="50%" r="72%">
                      <stop offset="60%" stopColor="#080808" stopOpacity="0" />
                      <stop offset="100%" stopColor="#040404" stopOpacity="0.55" />
                    </radialGradient>
                  </defs>

                  <rect x={-200} y={-200} width={1400} height={900} fill="url(#vectorGridPattern)" />
                  <rect x={0} y={0} width={1000} height={500} fill="url(#hqRadialGlow)" />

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
                            onClick={() => handleSelectCountry(country.partnerId!)}
                            className="cursor-pointer transition-colors duration-200"
                            fill={
                              isSelected
                                ? "rgba(255, 186, 36, 0.34)"
                                : "rgba(255, 186, 36, 0.11)"
                            }
                            stroke={isSelected ? "#FFD876" : "#FFBA24"}
                            strokeWidth={(isSelected ? 1.35 : 0.72) * s}
                            vectorEffect="non-scaling-stroke"
                          >
                            <title>{`${country.name} (${countryPins.find((p) => p.id === country.partnerId)?.count ?? 0} Teams)`}</title>
                          </path>
                        );
                      }

                      return (
                        <path
                          key={country.id}
                          d={country.d}
                          fill="rgba(255, 255, 255, 0.028)"
                          stroke="rgba(255, 255, 255, 0.17)"
                          strokeWidth={0.48 * s}
                        />
                      );
                    })}
                  </g>

                  {/* Polar Radar Range Rings & Crosshair Axes centered on SC HQ */}
                  <g className="radar-grid-layer pointer-events-none" aria-hidden="true">
                    {SONAR_RING_RADII.map((r, idx) => (
                      <circle
                        key={`ring-${r}`}
                        cx={SC_HQ_COORDS.x}
                        cy={SC_HQ_COORDS.y}
                        r={r}
                        fill="none"
                        stroke="rgba(255, 186, 36, 0.11)"
                        strokeWidth={0.55 * s}
                        strokeDasharray={idx % 2 === 1 ? `${3 * s} ${4 * s}` : undefined}
                      />
                    ))}
                    <line
                      x1={SC_HQ_COORDS.x - 520}
                      y1={SC_HQ_COORDS.y}
                      x2={SC_HQ_COORDS.x + 520}
                      y2={SC_HQ_COORDS.y}
                      stroke="rgba(255, 186, 36, 0.08)"
                      strokeWidth={0.5 * s}
                    />
                    <line
                      x1={SC_HQ_COORDS.x}
                      y1={SC_HQ_COORDS.y - 320}
                      x2={SC_HQ_COORDS.x}
                      y2={SC_HQ_COORDS.y + 320}
                      stroke="rgba(255, 186, 36, 0.08)"
                      strokeWidth={0.5 * s}
                    />

                    {/* Rotating Radar Sweep Wedge anchored at SC HQ */}
                    <g
                      className="radar-sweep"
                      style={{ transformOrigin: `${SC_HQ_COORDS.x}px ${SC_HQ_COORDS.y}px` }}
                    >
                      <path
                        d={`M ${SC_HQ_COORDS.x} ${SC_HQ_COORDS.y} L ${SC_HQ_COORDS.x + 520} ${SC_HQ_COORDS.y} A 520 520 0 0 1 ${SC_HQ_COORDS.x + 520 * Math.cos(0.75)} ${SC_HQ_COORDS.y + 520 * Math.sin(0.75)} Z`}
                        fill="url(#radarSweepGrad)"
                      />
                      <line
                        x1={SC_HQ_COORDS.x}
                        y1={SC_HQ_COORDS.y}
                        x2={SC_HQ_COORDS.x + 520}
                        y2={SC_HQ_COORDS.y}
                        stroke="rgba(255, 216, 118, 0.36)"
                        strokeWidth={0.85 * s}
                      />
                    </g>
                  </g>

                  {/* Team Dots & Clump Circles (> 3 teams in proximity collapse to numbered circle) */}
                  <g className="team-dots-layer">
                    {mapNodes.map((node) => {
                      const isCountrySelected = node.teams.some(
                        (t) => t.countryId === selectedCountryId
                      );
                      const isHovered = hoveredNode?.id === node.id;
                      const isHQ = node.isHQ;
                      const dotColor = isHQ
                        ? "#FFFFFF"
                        : node.isInternational
                          ? "#FFBA24"
                          : "#FFFFFF";
                      const ringColor = isHQ ? "#FFFFFF" : "#FFBA24";
                      const bracket = (node.isCluster ? 10.5 : 7.5) * s;
                      const bTick = 3.0 * s;

                      return (
                        <g
                          key={node.id}
                          transform={`translate(${node.x}, ${node.y})`}
                          className="cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBA24]"
                          tabIndex={0}
                          role="button"
                          aria-label={
                            node.isCluster
                              ? `${node.teams.length} connected teams. Press Enter to view roster.`
                              : `${node.teams[0].number} ${node.teams[0].name}, ${node.teams[0].location}`
                          }
                          onMouseEnter={() => setHoveredNode(node)}
                          onMouseLeave={() =>
                            setHoveredNode((prev) => (prev?.id === node.id ? null : prev))
                          }
                          onFocus={() => setHoveredNode(node)}
                          onBlur={() =>
                            setHoveredNode((prev) => (prev?.id === node.id ? null : prev))
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              handleSelectCountry(node.primaryCountryId);
                              setHoveredNode(node);
                            } else if (e.key === "Escape") {
                              setHoveredNode(null);
                            }
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectCountry(node.primaryCountryId);
                            setHoveredNode(node);
                          }}
                        >
                          {/* Invisible hit target for effortless hover/touch */}
                          <circle r={(node.isCluster ? 12 : 9) * s} fill="transparent" />

                          {/* Expanding Sonar Ping Ripple on HQ */}
                          {isHQ && (
                            <circle
                              r={(node.isCluster ? 8.5 : 6.2) * s}
                              fill="none"
                              stroke="#FFFFFF"
                              strokeWidth={0.85 * s}
                              className="sonar-ping"
                            />
                          )}

                          {/* Target-Lock Brackets on hovered dot/cluster */}
                          {isHovered && (
                            <g stroke="#FFD876" strokeWidth={0.9 * s} fill="none" opacity={0.95}>
                              <path d={`M ${-bracket} ${-bracket + bTick} V ${-bracket} H ${-bracket + bTick}`} />
                              <path d={`M ${bracket - bTick} ${-bracket} H ${bracket} V ${-bracket + bTick}`} />
                              <path d={`M ${-bracket} ${bracket - bTick} V ${bracket} H ${-bracket + bTick}`} />
                              <path d={`M ${bracket - bTick} ${bracket} H ${bracket} V ${bracket - bTick}`} />
                            </g>
                          )}

                          {node.isCluster ? (
                            <>
                              <circle
                                r={(isHovered ? 9.0 : 8.0) * s}
                                fill={
                                  isHovered
                                    ? "#FFBA24"
                                    : node.isInternational
                                      ? "rgba(18, 14, 6, 0.94)"
                                      : "rgba(12, 12, 12, 0.94)"
                                }
                                stroke={isHovered ? "#FFFFFF" : ringColor}
                                strokeWidth={(isHovered ? 1.3 : 1.1) * s}
                              />
                              <text
                                x={-0.8 * s}
                                y={0}
                                textAnchor="middle"
                                dominantBaseline="central"
                                fontSize={7.0 * s}
                                style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
                                className={`select-none ${
                                  isHovered ? "fill-black" : "fill-white"
                                }`}
                              >
                                {String(node.teams.length).replace(/0/g, "o")}
                              </text>
                            </>
                          ) : (
                            <>
                              {/* Outer halo */}
                              <circle
                                r={(isHovered ? 6.2 : isHQ ? 5.6 : isCountrySelected ? 4.4 : 3.4) * s}
                                fill={
                                  isHQ
                                    ? "rgba(255,255,255,0.20)"
                                    : node.isInternational
                                      ? "rgba(255,186,36,0.20)"
                                      : "rgba(255,255,255,0.14)"
                                }
                                stroke={ringColor}
                                strokeWidth={(isHovered ? 1.0 : 0.7) * s}
                                strokeOpacity={isHovered ? 0.95 : isCountrySelected ? 0.75 : 0.35}
                              />

                              {/* Core Dot */}
                              <circle
                                r={(isHovered ? 3.5 : isHQ ? 3.4 : isCountrySelected ? 2.6 : 2.1) * s}
                                fill={dotColor}
                                stroke={isHQ ? "#FFBA24" : "#080808"}
                                strokeWidth={(isHQ ? 1.15 : 0.85) * s}
                              />
                            </>
                          )}
                        </g>
                      );
                    })}
                  </g>

                  <rect
                    x={-200}
                    y={-200}
                    width={1400}
                    height={900}
                    fill="url(#radarVignette)"
                    className="pointer-events-none"
                  />
                </svg>

                {/* Per-Team / Cluster Hover Popout */}
                {hoveredNode && (() => {
                  const leftPct = ((hoveredNode.x - vb.x) / vb.w) * 100;
                  const topPct = ((hoveredNode.y - vb.y) / vb.h) * 100;
                  const flipBelow = topPct < (hoveredNode.isCluster ? 42 : 24);
                  const clampedLeft = Math.min(82, Math.max(18, leftPct));
                  if (leftPct < -4 || leftPct > 104 || topPct < -4 || topPct > 104) return null;

                  return (
                    <div
                      role="tooltip"
                      className="pointer-events-none absolute z-30 w-max max-w-[min(280px,calc(100%-16px))] rounded-xl border border-[#FFBA24]/45 bg-[#0a0a0a]/96 px-3 py-2 shadow-xl shadow-black/85"
                      style={{
                        left: `${clampedLeft}%`,
                        top: `${topPct}%`,
                        transform: flipBelow
                          ? "translate(-50%, 16px)"
                          : "translate(-50%, calc(-100% - 16px))",
                      }}
                    >
                      {hoveredNode.isCluster ? (
                        <div className="space-y-1.5">
                          <div
                            className="border-b border-white/10 pb-1 text-[11px] font-semibold tracking-[0.08em] text-white/65"
                            style={{ fontVariantCaps: "all-small-caps" }}
                          >
                            <span className="font-num text-[#FFBA24]">{hoveredNode.teams.length}</span>{" "}
                            Connected Teams
                          </div>
                          <div className="max-h-[190px] space-y-1 overflow-y-auto pr-0.5">
                            {hoveredNode.teams.map((t) => (
                              <div
                                key={t.id}
                                className="flex items-center justify-between gap-2.5 text-[11px] leading-snug"
                              >
                                <div className="flex items-center gap-1.5 min-w-0">
                                  <span aria-hidden="true">{t.flag}</span>
                                  <span className="font-num font-bold text-[#FFBA24] flex-shrink-0">
                                    {t.number}
                                  </span>
                                  <span className="font-medium text-white truncate">
                                    {t.name}
                                  </span>
                                </div>
                                <span className="text-[11px] text-white/55 flex-shrink-0">
                                  {t.location}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-center gap-1.5 text-[11.5px] leading-tight">
                            <span aria-hidden="true">{hoveredNode.teams[0].flag}</span>
                            <span className="font-num font-bold text-[#FFBA24]">
                              {hoveredNode.teams[0].number}
                            </span>
                            <span className="font-semibold text-white truncate">
                              {hoveredNode.teams[0].name}
                            </span>
                          </div>
                          <div className="mt-0.5 text-[11px] font-medium text-white/65 truncate">
                            {hoveredNode.teams[0].location}
                          </div>
                        </>
                      )}
                    </div>
                  );
                })()}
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
