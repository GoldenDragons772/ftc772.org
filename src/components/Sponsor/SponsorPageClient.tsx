"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/Common/Breadcrumb";

interface Tier {
  id: string;
  name: string;
  price: string;
  shortDesc: string;
  badge: string;
  primaryColor: string;
  accentColor: string;
  glowColor: string;
  gradient: string;
  bgGradient: string;
  benefits: boolean[];
}

const benefitsList = [
  "Socials Story Shoutout",
  "Logo on Website",
  "Portfolio Acknowledgement",
  "Logo on Robot",
  "Logo on Team Merch",
  "Monthly Updates",
  "End of Season Report",
  "Golden Dragons Gift Bags!",
  "Custom Engraved Metal Thank You!",
];

const tiers: Tier[] = [
  {
    id: "silver",
    name: "Silver",
    price: "$100 – $499",
    shortDesc: "Foundational robotics support including team socials shoutout, website placement, and portfolio acknowledgement.",
    badge: "Tier 01",
    primaryColor: "#E2E8F0",
    accentColor: "#94A3B8",
    glowColor: "rgba(226, 232, 240, 0.35)",
    gradient: "linear-gradient(135deg, #94A3B8 0%, #CBD5E1 50%, #FFFFFF 100%)",
    bgGradient: "radial-gradient(circle 650px at 50% 15%, rgba(226, 232, 240, 0.15) 0%, rgba(148, 163, 184, 0.05) 50%, transparent 80%)",
    benefits: [true, true, true, false, false, false, false, false, false],
  },
  {
    id: "gold",
    name: "Gold",
    price: "$500 – $1,499",
    shortDesc: "Major robotics support directly funding precision parts, featuring your logo on our competition robot and team merchandise.",
    badge: "Tier 02 · Best Value",
    primaryColor: "#FFBA24",
    accentColor: "#FFD876",
    glowColor: "rgba(255, 186, 36, 0.45)",
    gradient: "linear-gradient(135deg, #D97706 0%, #FFBA24 50%, #FFE58F 100%)",
    bgGradient: "radial-gradient(circle 650px at 50% 15%, rgba(255, 186, 36, 0.18) 0%, rgba(206, 141, 0, 0.06) 50%, transparent 80%)",
    benefits: [true, true, true, true, true, false, false, false, false],
  },
  {
    id: "platinum",
    name: "Platinum",
    price: "$1,500 – $2,499",
    shortDesc: "Championship partnership featuring your logo on the robot and merch, plus exclusive monthly progress updates and end-of-season reports.",
    badge: "Tier 03",
    primaryColor: "#00DDFF",
    accentColor: "#66EAFF",
    glowColor: "rgba(0, 221, 255, 0.45)",
    gradient: "linear-gradient(135deg, #0099DD 0%, #00DDFF 50%, #E0F9FF 100%)",
    bgGradient: "radial-gradient(circle 650px at 50% 15%, rgba(0, 221, 255, 0.22) 0%, rgba(0, 153, 221, 0.07) 50%, transparent 80%)",
    benefits: [true, true, true, true, true, true, true, false, false],
  },
  {
    id: "mythic",
    name: "Mythic",
    price: "$2,500+",
    shortDesc: "Premier title sponsorship featuring all deliverables, exclusive Golden Dragons gift bags, and a custom engraved metal thank you plaque.",
    badge: "Tier 04 · Ultimate",
    primaryColor: "#A855F7",
    accentColor: "#C084FC",
    glowColor: "rgba(168, 85, 247, 0.45)",
    gradient: "linear-gradient(135deg, #7C3AED 0%, #A855F7 50%, #E9D5FF 100%)",
    bgGradient: "radial-gradient(circle 650px at 50% 15%, rgba(168, 85, 247, 0.2) 0%, rgba(124, 58, 237, 0.07) 50%, transparent 80%)",
    benefits: [true, true, true, true, true, true, true, true, true],
  },
];

// Clean 2x3 Grid with 6 FTC-relevant funding items
const fundingPurposes = [
  {
    amount: "$50,000+ USD",
    title: "Travel & Lodging",
    desc: "Transportation, lodging/hotels, food and nutrition for State and World Championships.",
    iconType: "travel",
  },
  {
    amount: "$15,000 USD",
    title: "Mechanical Parts",
    desc: "Precision vendor hardware from goBILDA, MiSUMI, REV Robotics, and Amazon.",
    iconType: "mechanical",
  },
  {
    amount: "$3,000 USD",
    title: "Team Merchandise & Accessories",
    desc: "Team jerseys, stickers, hats, safety gear, and collectible competition pins.",
    iconType: "merchandise",
  },
  {
    amount: "$2,500 USD",
    title: "Field & Game Elements",
    desc: "Official FIRST competition perimeter tiles, game pieces, and scoring arena hardware.",
    iconType: "field",
  },
  {
    amount: "$1,250 USD",
    title: "Handouts & Posters",
    desc: "Outreach documentation, advertisements for 772, and flyers for international competitions.",
    iconType: "handouts",
  },
  {
    amount: "$500 USD",
    title: "Filming Equipment",
    desc: "Microphones, match cameras, and mounts/tripods for scouting and outreach media.",
    iconType: "filming",
  },
];

const renderPurposeIcon = (iconType: string) => {
  switch (iconType) {
    case "travel":
      return (
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      );
    case "mechanical":
      return (
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
    case "merchandise":
      return (
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
      );
    case "field":
      return (
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 21h8m-4-4v4M5 4h14a1 1 0 011 1v4a6 6 0 01-6 6h-4a6 6 0 01-6-6V5a1 1 0 011-1zm-2 2H2a1 1 0 00-1 1v1a4 4 0 004 4h.5M21 6h1a1 1 0 011 1v1a4 4 0 01-4 4h-.5" />
        </svg>
      );
    case "handouts":
      return (
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      );
    case "filming":
      return (
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      );
    default:
      return null;
  }
};

const currentSponsors = [
  {
    name: "GSSM & GSSM Foundation",
    href: "https://www.scgssm.org",
    foundationHref: "https://www.scgssm.org/who-we-are/gssm-foundation",
    src: "/images/brands/gssm.png",
    foundationSrc: "/images/brands/foundation.png",
    featured: true,
    badge: "Founding Sponsors",
    padding: "p-2 sm:p-2.5",
  },
  {
    name: "Duke Energy",
    href: "https://www.duke-energy.com/home",
    src: "/images/brands/dukeEnergy.png",
    padding: "p-1.5 sm:p-2",
  },
  { name: "USCB Honors", href: "https://www.uscb.edu/academics/honors/index.html", src: "/images/brands/USCBH.png", padding: "px-2 py-3.5 sm:px-3 sm:py-4" },
  { name: "SC Admin", href: "https://www.admin.sc.gov/", src: "/images/brands/scadmin.png", padding: "p-2 sm:p-2.5" },
  { name: "Sarji Law Firm", href: "https://sarjilawfirm.com", src: "/images/brands/sarjilaw.png", padding: "p-2 sm:p-2.5" },
  { name: "ISI Robots", href: "https://isirobots.com/", src: "/images/brands/isi.png", padding: "p-3 sm:p-4" },
  { name: "Golden Dragon Restaurant", href: "https://www.goldendragon2hartsville.com/", src: "/images/brands/gdlogo.png", padding: "p-2 sm:p-2.5" },
  { name: "Transnetyx", href: "https://transnetyx.com/", src: "/images/brands/transnetyx.png", padding: "p-2 sm:p-2.5" },
  { name: "Anderson Brass", href: "https://andersonbrass.com/", src: "/images/brands/andersonbrass.png", padding: "p-2.5 sm:p-3" },
];

const TIER_RGB: [number, number, number][] = [
  [226, 232, 240], // Silver #E2E8F0
  [255, 186, 36],  // Gold #FFBA24
  [0, 221, 255],   // Platinum #00DDFF
  [168, 85, 247],  // Mythic #A855F7
];

const TIER_BG_VARS: readonly { accent: string; secondary: string; deep: string }[] = [
  // Silver: cool silver-slate #CBD5E1
  { accent: "203, 213, 225", secondary: "148, 163, 184", deep: "38, 44, 54" },
  // Gold: default warm gold #FFBA24
  { accent: "255, 186, 36", secondary: "255, 186, 36", deep: "58, 40, 10" },
  // Platinum: electric cyan #00DDFF
  { accent: "0, 221, 255", secondary: "0, 168, 232", deep: "8, 44, 62" },
  // Mythic: royal violet #A855F7
  { accent: "168, 85, 247", secondary: "124, 58, 237", deep: "46, 20, 74" },
];

function applyGlobalBgVars(tierIndex: number) {
  if (typeof document === "undefined") return;
  const preset = TIER_BG_VARS[tierIndex] ?? TIER_BG_VARS[1];
  const style = document.documentElement.style;
  style.setProperty("--bg-accent-rgb", preset.accent);
  style.setProperty("--bg-accent-secondary-rgb", preset.secondary);
  style.setProperty("--bg-deep-tint-rgb", preset.deep);
}

function resetGlobalBgVars() {
  if (typeof document === "undefined") return;
  const style = document.documentElement.style;
  style.removeProperty("--bg-accent-rgb");
  style.removeProperty("--bg-accent-secondary-rgb");
  style.removeProperty("--bg-deep-tint-rgb");
}

function lerpVal(a: number, b: number, t: number): number {
  return Math.round(a + (b - a) * t);
}

function buildThemeFromRgb(r: number, g: number, b: number) {
  const hex = `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  const rgba = (alpha: number) => `rgba(${r}, ${g}, ${b}, ${alpha})`;

  const rHigh = Math.min(255, Math.round(r * 1.15 + 20));
  const gHigh = Math.min(255, Math.round(g * 1.15 + 20));
  const bHigh = Math.min(255, Math.round(b * 1.15 + 20));
  const rLow = Math.max(0, Math.round(r * 0.72));
  const gLow = Math.max(0, Math.round(g * 0.72));
  const bLow = Math.max(0, Math.round(b * 0.72));

  const gradient = `linear-gradient(135deg, rgb(${rLow}, ${gLow}, ${bLow}) 0%, rgb(${r}, ${g}, ${b}) 50%, rgb(${rHigh}, ${gHigh}, ${bHigh}) 100%)`;
  const glow = `rgba(${r}, ${g}, ${b}, 0.45)`;
  const bgGradient = `radial-gradient(circle 750px at 50% 15%, rgba(${r}, ${g}, ${b}, 0.18) 0%, rgba(${rLow}, ${gLow}, ${bLow}, 0.05) 50%, transparent 80%)`;

  return { hex, r, g, b, rgba, gradient, glow, bgGradient };
}

/* ─── REALISTIC VOLUMETRIC CANVAS FLAMES (Gold, Platinum, Mythic) ─── */
interface FlameProfile {
  height: number;       // Max central tongue height in px
  halfWidth: number;    // Half-width of flame base hugging the knob
  speed: number;        // Oscillation / flicker speed multiplier
  aggression: number;   // Tip whip & side-flare turbulence
  tongues: number;      // Number of sculpted flame ribbons
  emberRate: number;    // Probability per tick to emit a rising ember
  maxEmbers: number;
  // Color layers: [outer, mid, inner, core]
  outer: string;
  mid: string;
  inner: string;
  core: string;
  emberColor: string;
}

const FLAME_PROFILES: Record<number, FlameProfile> = {
  // Silver (0) intentionally omitted — zero flame, zero glow, clean medallion.
  // Gold (1): calm, clearly visible amber-gold flame licking above the crest
  1: {
    height: 60,
    halfWidth: 21,
    speed: 3.6,
    aggression: 0.45,
    tongues: 3,
    emberRate: 0.16,
    maxEmbers: 7,
    outer: "rgba(217, 94, 8, 0.78)",
    mid: "rgba(255, 174, 24, 0.92)",
    inner: "rgba(255, 228, 120, 0.96)",
    core: "rgba(255, 252, 232, 0.99)",
    emberColor: "255, 214, 96",
  },
  // Platinum (2): sharper, taller, livelier electric cyan plasma flame
  2: {
    height: 84,
    halfWidth: 25,
    speed: 6.0,
    aggression: 0.88,
    tongues: 5,
    emberRate: 0.36,
    maxEmbers: 13,
    outer: "rgba(12, 92, 214, 0.80)",
    mid: "rgba(0, 198, 255, 0.92)",
    inner: "rgba(148, 244, 255, 0.96)",
    core: "rgba(244, 255, 255, 1)",
    emberColor: "120, 238, 255",
  },
  // Mythic (3): big, fierce, roaring royal-violet / magenta dragon blaze
  3: {
    height: 114,
    halfWidth: 32,
    speed: 9.0,
    aggression: 1.4,
    tongues: 7,
    emberRate: 0.58,
    maxEmbers: 20,
    outer: "rgba(104, 26, 204, 0.86)",
    mid: "rgba(196, 56, 248, 0.94)",
    inner: "rgba(244, 148, 255, 0.97)",
    core: "rgba(255, 244, 255, 1)",
    emberColor: "240, 150, 255",
  },
};

function drawFlameTongue(
  ctx: CanvasRenderingContext2D,
  baseX: number,
  baseY: number,
  width: number,
  height: number,
  bend: number,
  tipWhip: number,
  fillStyle: CanvasGradient | string
) {
  const steps = 14;
  const leftPts: Array<[number, number]> = [];
  const rightPts: Array<[number, number]> = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps; // 0 = base, 1 = sharp tip
    // Taper smoothly from rounded base to razor-sharp licking tip
    const envelope =
      t < 0.22
        ? Math.sin((t / 0.22) * (Math.PI / 2))
        : Math.pow(1 - (t - 0.22) / 0.78, 1.28);
    const halfW = width * 0.5 * envelope;
    // Organic S-curve sway intensifying toward the tip
    const spineX =
      baseX +
      bend * Math.pow(t, 1.35) +
      Math.sin(t * Math.PI * 1.9) * tipWhip * t;
    const y = baseY - height * t;
    leftPts.push([spineX - halfW, y]);
    rightPts.push([spineX + halfW, y]);
  }

  ctx.beginPath();
  ctx.moveTo(leftPts[0][0], leftPts[0][1]);
  for (let i = 1; i < leftPts.length; i++) {
    const prev = leftPts[i - 1];
    const curr = leftPts[i];
    ctx.quadraticCurveTo(prev[0], prev[1], (prev[0] + curr[0]) / 2, (prev[1] + curr[1]) / 2);
  }
  const tip = leftPts[leftPts.length - 1];
  ctx.lineTo(tip[0], tip[1]);
  for (let i = rightPts.length - 2; i >= 0; i--) {
    const next = rightPts[i + 1];
    const curr = rightPts[i];
    ctx.quadraticCurveTo(next[0], next[1], (next[0] + curr[0]) / 2, (next[1] + curr[1]) / 2);
  }
  ctx.closePath();
  ctx.fillStyle = fillStyle;
  ctx.fill();
}

function SliderDragonEffects({ tierIndex }: { tierIndex: number; color: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const profile = FLAME_PROFILES[tierIndex];

  useEffect(() => {
    if (!profile) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 160;
    const H = 160;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = W / 2;
    const baseY = H - 34; // Anchors cleanly inside upper arc of the medallion so Gold reads clearly

    type Ember = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      age: number;
      life: number;
      size: number;
      phase: number;
    };
    const embers: Ember[] = [];

    const spawnEmber = () => {
      const ox = (Math.random() - 0.5) * profile.halfWidth * 1.45;
      embers.push({
        x: cx + ox,
        y: baseY - profile.height * (0.25 + Math.random() * 0.45),
        vx: ox * 0.6 + (Math.random() - 0.5) * 32 * profile.aggression,
        vy: -(55 + Math.random() * 68) * (0.85 + profile.aggression * 0.42),
        age: 0,
        life: 0.42 + Math.random() * 0.48,
        size: 1.2 + Math.random() * (tierIndex === 3 ? 2.1 : 1.4),
        phase: Math.random() * Math.PI * 2,
      });
    };

    // Deterministic tongue descriptors spread evenly across the medallion crest
    const tongueSeeds = Array.from({ length: profile.tongues }, (_, i) => {
      const norm = profile.tongues === 1 ? 0 : (i / (profile.tongues - 1)) * 2 - 1; // -1..1
      const centerWeight = 1 - Math.abs(norm) * 0.48;
      return {
        offsetX: norm * profile.halfWidth * 0.72,
        offsetY: Math.abs(norm) * 9,
        baseWidth: (tierIndex === 3 ? 25 : tierIndex === 2 ? 20 : 18) * (0.72 + centerWeight * 0.42),
        baseHeight: profile.height * (0.48 + centerWeight * 0.52),
        lean: norm * (tierIndex === 3 ? 16 : tierIndex === 2 ? 10 : 5),
        phase: i * 1.73 + 0.4,
        freq: 0.85 + (i % 3) * 0.22,
      };
    });

    const drawFrame = (t: number, dt: number) => {
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";

      // Pass 1: Outer sculpted flame tongues
      for (const s of tongueSeeds) {
        const w = t * profile.speed * s.freq + s.phase;
        const hPulse = 1 + Math.sin(w * 1.15) * (0.14 + profile.aggression * 0.08) + Math.sin(w * 2.4) * 0.06;
        const bend = s.lean + Math.sin(w * 0.92) * (6 + profile.aggression * 8.5);
        const whip = Math.cos(w * 1.55) * (3.5 + profile.aggression * 5.2);
        const bx = cx + s.offsetX;
        const by = baseY + s.offsetY;
        const h = s.baseHeight * hPulse;

        const outerGrad = ctx.createLinearGradient(bx, by, bx + bend * 0.6, by - h);
        outerGrad.addColorStop(0, profile.mid);
        outerGrad.addColorStop(0.42, profile.outer);
        outerGrad.addColorStop(1, "rgba(0,0,0,0)");
        drawFlameTongue(ctx, bx, by, s.baseWidth * 1.12, h, bend, whip, outerGrad);
      }

      // Pass 2: Bright mid-body licking tongues
      for (const s of tongueSeeds) {
        const w = t * profile.speed * s.freq * 1.12 + s.phase + 0.9;
        const hPulse = 1 + Math.sin(w * 1.35) * (0.13 + profile.aggression * 0.07);
        const bend = s.lean * 0.72 + Math.sin(w * 1.05) * (4.5 + profile.aggression * 6.5);
        const whip = Math.sin(w * 1.8) * (2.5 + profile.aggression * 4.0);
        const bx = cx + s.offsetX * 0.82;
        const by = baseY + s.offsetY * 0.85;
        const h = s.baseHeight * 0.80 * hPulse;

        const midGrad = ctx.createLinearGradient(bx, by, bx + bend * 0.5, by - h);
        midGrad.addColorStop(0, profile.inner);
        midGrad.addColorStop(0.48, profile.mid);
        midGrad.addColorStop(1, "rgba(0,0,0,0)");
        drawFlameTongue(ctx, bx, by, s.baseWidth * 0.78, h, bend, whip, midGrad);
      }

      // Pass 3: Crisp incandescent inner core tongues (anchored tightly to center crest)
      const coreCount = Math.min(3, tongueSeeds.length);
      for (let i = 0; i < coreCount; i++) {
        const norm = coreCount === 1 ? 0 : (i / (coreCount - 1)) * 2 - 1;
        const w = t * profile.speed * 1.25 + i * 2.1;
        const h = profile.height * (0.50 + (i === 1 ? 0.14 : 0)) * (1 + Math.sin(w * 1.6) * 0.12);
        const bx = cx + norm * profile.halfWidth * 0.28;
        const by = baseY + 2;
        const bend = Math.sin(w * 1.1) * (3 + profile.aggression * 4.5);
        const whip = Math.cos(w * 2.0) * (1.5 + profile.aggression * 2.5);

        const coreGrad = ctx.createLinearGradient(bx, by, bx + bend * 0.4, by - h);
        coreGrad.addColorStop(0, profile.core);
        coreGrad.addColorStop(0.55, profile.inner);
        coreGrad.addColorStop(1, "rgba(0,0,0,0)");
        drawFlameTongue(ctx, bx, by, profile.halfWidth * 0.52, h, bend, whip, coreGrad);
      }

      // Pass 4: Fast velocity-stretched rising embers/sparks
      for (let i = embers.length - 1; i >= 0; i--) {
        const e = embers[i];
        e.age += dt;
        const p = e.age / e.life;
        if (p >= 1) {
          embers.splice(i, 1);
          continue;
        }
        e.vx += Math.sin(t * 10 + e.phase) * 42 * profile.aggression * dt;
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        const alpha = Math.sin(p * Math.PI) * 0.92;
        const angle = Math.atan2(e.vy, e.vx) + Math.PI / 2;
        ctx.fillStyle = `rgba(${profile.emberColor}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(e.x, e.y, e.size * 0.55, e.size * (1.6 + profile.aggression * 0.6), angle, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      drawFrame(1.4, 0.016);
      return;
    }

    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    let rafId = 0;
    let lastTick = performance.now();
    const frameInterval = 1000 / 30;

    const tick = (now: number) => {
      const elapsed = now - lastTick;
      if (isVisible && !document.hidden && elapsed >= frameInterval) {
        const dt = Math.min(0.05, elapsed / 1000);
        lastTick = now;
        if (Math.random() < profile.emberRate && embers.length < profile.maxEmbers) {
          spawnEmber();
        }
        drawFrame(now / 1000, dt);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, [profile, tierIndex]);

  // Silver: strictly NO flame, NO glow, NO canvas
  if (!profile) return null;

  return (
    <div
      className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-[160px] h-[160px] flex items-end justify-center z-0"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="w-[160px] h-[160px] block"
        style={{ mixBlendMode: "screen" }}
      />
    </div>
  );
}

export default function SponsorPageClient() {
  const [activeTierIndex, setActiveTierIndexState] = useState(1); // Default to Tier 1 (Gold)
  const [currentRgb, setCurrentRgb] = useState<[number, number, number]>(TIER_RGB[1]);
  const [showMatrix, setShowMatrix] = useState(false);
  const activeIndexRef = useRef(1);

  // Instant theme switch across Silver, Gold, Platinum, and Mythic (zero lag/lerp delay)
  const setActiveTierIndex = (action: number | ((prev: number) => number)) => {
    const nextIdx = typeof action === "function" ? action(activeIndexRef.current) : action;
    const clampedIdx = Math.max(0, Math.min(tiers.length - 1, nextIdx));
    if (clampedIdx === activeIndexRef.current) return;

    activeIndexRef.current = clampedIdx;
    applyGlobalBgVars(clampedIdx);
    setActiveTierIndexState(clampedIdx);
    setCurrentRgb(TIER_RGB[clampedIdx]);
  };

  const lerpedTheme = buildThemeFromRgb(currentRgb[0], currentRgb[1], currentRgb[2]);
  const currentTier = tiers[activeTierIndex];

  // Dynamically update site header active pill to reflect the currently selected tier color
  useEffect(() => {
    document.documentElement.style.setProperty("--header-active-bg", lerpedTheme.gradient);
    document.documentElement.style.setProperty(
      "--header-active-shadow",
      `0 4px 25px ${lerpedTheme.rgba(0.5)}`
    );
    document.documentElement.style.setProperty("--header-active-text", "#080808");
  }, [lerpedTheme]);

  // Sync global background gradient vars on mount & restore defaults strictly on unmount
  useEffect(() => {
    applyGlobalBgVars(activeIndexRef.current);

    return () => {
      resetGlobalBgVars();
      document.documentElement.style.removeProperty("--header-active-bg");
      document.documentElement.style.removeProperty("--header-active-shadow");
      document.documentElement.style.removeProperty("--header-active-text");
    };
  }, []);

  return (
    <div className="relative min-h-[100svh] overflow-x-clip bg-transparent">
      <div className="relative z-10">
        <Breadcrumb
          pageName="Our Packages"
          description="Sponsorship helps cover hardware, field elements, and student travel. Every tier below is 501(c)(3) tax-deductible through the GSSM Foundation."
          subtitle="Partnership Opportunities"
          subtitleClassName="text-xs tracking-[0.4em] transition-colors duration-300"
          style={{ color: lerpedTheme.hex }}
        />

        <div className="container pb-28 pt-4">
          {/* Quick CTA banner */}
          <div className="mb-14 flex justify-center">
            <a
              href="#how-to-sponsor"
              className="glass-pill group flex items-center gap-3 rounded-full px-6 sm:px-8 py-3.5 transition-transform duration-300 hover:scale-[1.02]"
              style={{
                borderColor: `${lerpedTheme.hex}55`,
                boxShadow: `0 10px 30px -10px ${lerpedTheme.glow}`,
              }}
            >
              <span
                className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
                style={{ backgroundColor: lerpedTheme.hex }}
              />
              <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-white text-center">
                Become a Sponsor · <span className="whitespace-nowrap">501(c)(3)</span> Tax Deductible
              </span>
              <span
                className="text-lg flex-shrink-0 transition-transform group-hover:translate-x-1"
                style={{ color: lerpedTheme.hex }}
              >
                ↓
              </span>
            </a>
          </div>

          {/* ═══════════════════════════════════════════════════════ */}
          {/* INTERACTIVE SPONSOR TIER SLIDER                       */}
          {/* ═══════════════════════════════════════════════════════ */}
          <section className="mb-24">
            <div className="mx-auto max-w-4xl">
              {/* Slider Header */}
              <div className="mx-auto mb-8 max-w-2xl text-center">
                <h2
                  className="text-3xl sm:text-4xl md:text-5xl lowercase tracking-wider text-white"
                  style={{ fontFamily: '"Supercharge Straight Expand", sans-serif' }}
                >
                  choose your tier
                </h2>
                <p className="mt-2 text-sm text-white/60">
                  Slide or click through the tiers to preview benefits, branding opportunities, and package perks.
                </p>
              </div>

              {/* Tier Navigation Tabs (Supercharge tier names + clean sans-serif dollar ranges) */}
              <div className="glass-panel glass-banner grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-2 rounded-[32px] mb-6">
                {tiers.map((tier, idx) => {
                  const isActive = idx === activeTierIndex;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setActiveTierIndex(idx)}
                      className={`relative flex flex-col items-center justify-center rounded-xl py-3 px-2 text-center ${
                        isActive
                          ? "text-black shadow-lg"
                          : "text-white/65 hover:text-white hover:bg-white/5"
                      }`}
                      style={{
                        background: isActive ? tier.gradient : "transparent",
                        boxShadow: isActive ? `0 8px 24px -6px ${tier.glowColor}` : "none",
                      }}
                    >
                      <span className="subhead-sc text-[10px] font-bold tracking-widest opacity-80">
                        {tier.id === "silver" && "Entry"}
                        {tier.id === "gold" && "Best Value"}
                        {tier.id === "platinum" && "Premier"}
                        {tier.id === "mythic" && "Ultimate"}
                      </span>
                      <span
                        className="text-sm sm:text-base lowercase tracking-[0.06em] mt-1 leading-tight whitespace-nowrap"
                        style={{ fontFamily: '"Supercharge Straight Expand", sans-serif' }}
                      >
                        {tier.name.toLowerCase()}
                      </span>
                      <span className="font-num text-[11px] font-semibold tracking-tight mt-1 opacity-90 whitespace-nowrap">
                        {tier.price}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Range Slider Track with Golden Dragons Logo Thumb — generous headroom for flames */}
              <div className="mb-12 mt-24 sm:mt-28 px-2 sm:px-4">
                <div className="relative mx-5 sm:mx-6 pt-5 pb-3">
                  {/* Track Background Bar */}
                  <div className="relative h-2.5 w-full rounded-full bg-white/10 overflow-hidden border border-white/10">
                    {/* Glowing Progress Fill — color snaps instantly */}
                    <div
                      className="absolute left-0 top-0 bottom-0 rounded-full transition-[width] duration-200 ease-out"
                      style={{
                        width: `${(activeTierIndex / (tiers.length - 1)) * 100}%`,
                        background: lerpedTheme.gradient,
                        boxShadow: `0 0 16px ${lerpedTheme.glow}`,
                      }}
                    />
                  </div>

                  {/* Step Nodes along the track */}
                  <div className="absolute top-5 left-0 right-0 h-2.5 pointer-events-none">
                    {tiers.map((t, idx) => {
                      const isPassed = idx <= activeTierIndex;
                      const pct = (idx / (tiers.length - 1)) * 100;
                      return (
                        <div
                          key={t.id}
                          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full"
                          style={{
                            left: `${pct}%`,
                            backgroundColor: isPassed ? lerpedTheme.hex : "rgba(255,255,255,0.25)",
                            boxShadow: isPassed ? `0 0 10px ${lerpedTheme.glow}` : "none",
                          }}
                        />
                      );
                    })}
                  </div>

                  {/* Golden Dragons Logo Slider Thumb */}
                  <div
                    className="absolute top-5 pointer-events-none transition-[left] duration-200 ease-out z-20 flex flex-col items-center"
                    style={{
                      left: `${(activeTierIndex / (tiers.length - 1)) * 100}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    {/* Animated Tier Sparks & Realistic Purple Mythic Fire */}
                    <SliderDragonEffects tierIndex={activeTierIndex} color={lerpedTheme.hex} />

                    <div
                      className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#0a0a0c]/95 border transition-transform duration-150 hover:scale-[1.04] z-10"
                      style={{
                        borderColor: `${lerpedTheme.hex}99`,
                        boxShadow: `0 0 14px -2px ${lerpedTheme.glow}, 0 8px 18px rgba(0,0,0,0.85), inset 0 1px 1px rgba(255,255,255,0.28)`,
                      }}
                    >
                      {/* Subtle ambient tier glow inside disk */}
                      <div
                        className="absolute inset-1 rounded-full opacity-25 blur-sm"
                        style={{ background: lerpedTheme.hex }}
                      />
                      {/* Golden Dragon Masked Silhouette changing color instantly */}
                      <div
                        className="relative w-7 h-7 sm:w-8 sm:h-8"
                        style={{
                          background: lerpedTheme.gradient,
                          WebkitMaskImage: "url('/images/logo/logo.png')",
                          maskImage: "url('/images/logo/logo.png')",
                          WebkitMaskSize: "contain",
                          maskSize: "contain",
                          WebkitMaskRepeat: "no-repeat",
                          maskRepeat: "no-repeat",
                          WebkitMaskPosition: "center",
                          maskPosition: "center",
                          filter: `drop-shadow(0 0 8px ${lerpedTheme.glow})`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Native Transparent Slider for full Drag & Keyboard Accessibility */}
                  <input
                    type="range"
                    min="0"
                    max="3"
                    step="1"
                    value={activeTierIndex}
                    onChange={(e) => setActiveTierIndex(Number(e.target.value))}
                    aria-label="Sponsorship Tier Slider"
                    className="absolute top-0 left-0 w-full h-12 opacity-0 cursor-pointer z-30"
                  />

                  {/* Milestone Clickable Labels below slider - Perfectly Centered to Slider Positions */}
                  <div className="relative h-11 mt-6">
                    {tiers.map((tier, idx) => {
                      const isActive = idx === activeTierIndex;
                      const pct = (idx / (tiers.length - 1)) * 100;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setActiveTierIndex(idx)}
                          className={`absolute top-0 -translate-x-1/2 flex flex-col items-center text-center ${
                            isActive
                              ? "font-bold scale-105"
                              : "text-white/40 hover:text-white/80"
                          }`}
                          style={{
                            left: `${pct}%`,
                            color: isActive ? tier.primaryColor : undefined,
                          }}
                        >
                          <span
                            className="text-[10px] sm:text-[11px] lowercase tracking-[0.06em] whitespace-nowrap leading-tight"
                            style={{ fontFamily: '"Supercharge Straight Expand", sans-serif' }}
                          >
                            {tier.name.toLowerCase()}
                          </span>
                          <span className="font-num text-[10px] opacity-85 tracking-tight whitespace-nowrap mt-0.5">
                            {tier.id === "silver"
                              ? "$100+"
                              : tier.id === "gold"
                              ? "$500+"
                              : tier.id === "platinum"
                              ? "$1,500+"
                              : "$2,500+"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Active Tier Interactive Card (Tier 1 blur / Tier 2 Chromium refraction, instant color swap) */}
              <div
                className="glass-hero relative overflow-hidden rounded-[32px] p-6 sm:p-8 md:p-12"
                style={{
                  borderColor: `${lerpedTheme.hex}55`,
                  boxShadow: `0 30px 80px -20px ${lerpedTheme.glow}, inset 0 1px 0 rgba(255, 255, 255, 0.14)`,
                }}
              >
                {/* Eased Corner Ambient Wash (zero circular blur blob) */}
                <div
                  className="pointer-events-none absolute inset-0"
                  aria-hidden="true"
                  style={{
                    background: `radial-gradient(ellipse 68% 58% at 100% 0%, ${lerpedTheme.rgba(0.24)} 0%, ${lerpedTheme.rgba(0.11)} 32%, ${lerpedTheme.rgba(0.03)} 60%, rgba(8, 8, 8, 0) 85%)`,
                  }}
                />

                {/* Tier Card Header */}
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 pb-8 border-b border-white/10">
                  <div className="min-w-0 flex-1">
                    <span
                      className="subhead-sc inline-block rounded-full px-3.5 py-1 text-xs font-extrabold tracking-widest text-black mb-3 shadow-md"
                      style={{ background: lerpedTheme.gradient }}
                    >
                      {currentTier.badge}
                    </span>
                    <h3
                      className="text-3xl sm:text-4xl md:text-5xl lowercase tracking-wider text-white"
                      style={{ fontFamily: '"Supercharge Straight Expand", sans-serif' }}
                    >
                      {currentTier.name.toLowerCase()} package
                    </h3>
                    <p className="mt-2 max-w-xl text-sm sm:text-base text-white/70 leading-relaxed">
                      {currentTier.shortDesc}
                    </p>
                  </div>

                  {/* Compact Right-Aligned Investment Box */}
                  <div className="flex flex-col items-end text-right flex-shrink-0 self-start sm:self-center">
                    <span className="subhead-sc text-[10px] sm:text-xs font-bold tracking-[0.22em] text-white/45 mb-1">
                      Investment
                    </span>
                    <div
                      className="tier-price-display font-num text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight whitespace-nowrap"
                      style={{
                        ["--tier-gradient" as any]: lerpedTheme.gradient,
                        ["--tier-color" as any]: lerpedTheme.hex,
                        fontFamily: '"Montserrat", system-ui, sans-serif',
                      }}
                    >
                      {activeTierIndex === 0 && "$100"}
                      {activeTierIndex === 1 && "$500"}
                      {activeTierIndex === 2 && "$1,500"}
                      {activeTierIndex === 3 && "$2,500+"}
                    </div>
                  </div>
                </div>

                {/* Benefits List for Current Tier */}
                <div className="relative z-10 py-8">
                  <h4 className="subhead-sc text-xs font-semibold tracking-[0.22em] text-white/55 mb-6">
                    Package Benefits &amp; Deliverables
                  </h4>
                  <div className="grid gap-3.5 sm:grid-cols-1 md:grid-cols-2">
                    {benefitsList.map((benefit, bIdx) => {
                      const isIncluded = currentTier.benefits[bIdx];
                      return (
                        <div
                          key={bIdx}
                          className={`flex items-start gap-4 rounded-2xl p-4 ${
                            isIncluded
                              ? "bg-white/[0.04] border border-white/10"
                              : "bg-white/[0.01] border border-white/5 opacity-35"
                          }`}
                        >
                          <div
                            className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-black ${
                              isIncluded
                                ? "text-black shadow-md"
                                : "border border-white/20 text-white/30"
                            }`}
                            style={{
                              background: isIncluded ? lerpedTheme.gradient : "transparent",
                              boxShadow: isIncluded ? `0 0 16px ${lerpedTheme.glow}` : "none",
                            }}
                          >
                            {isIncluded ? "✓" : "—"}
                          </div>
                          <span
                            className={`text-sm leading-relaxed ${
                              isIncluded ? "text-white font-medium" : "text-white/40 line-through"
                            }`}
                          >
                            {benefit}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="relative z-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveTierIndex((prev) => Math.max(0, prev - 1))}
                      disabled={activeTierIndex === 0}
                      className="rounded-full border border-white/15 px-3.5 sm:px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white/70 hover:text-white hover:border-white/40 disabled:opacity-30 disabled:pointer-events-none transition-all whitespace-nowrap"
                    >
                      ← Prev
                    </button>
                    <button
                      onClick={() => setActiveTierIndex((prev) => Math.min(tiers.length - 1, prev + 1))}
                      disabled={activeTierIndex === tiers.length - 1}
                      className="rounded-full border border-white/15 px-3.5 sm:px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white/70 hover:text-white hover:border-white/40 disabled:opacity-30 disabled:pointer-events-none transition-all whitespace-nowrap"
                    >
                      Next →
                    </button>
                  </div>

                  <a
                    href="#how-to-sponsor"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-6 sm:px-8 py-3.5 text-xs font-black uppercase tracking-[0.15em] text-black transition-transform duration-150 hover:scale-[1.02] shadow-lg whitespace-nowrap"
                    style={{
                      background: lerpedTheme.gradient,
                      boxShadow: `0 10px 25px -5px ${lerpedTheme.glow}`,
                    }}
                  >
                    Select {currentTier.name} Tier <span className="text-base">→</span>
                  </a>
                </div>
              </div>

              {/* Full Comparison Matrix Toggle */}
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => setShowMatrix(!showMatrix)}
                  aria-expanded={showMatrix}
                  aria-controls="sponsor-matrix-shelf"
                  className="glass-pill inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/75 hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>{showMatrix ? "Hide" : "Compare"} All Tiers</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className={`transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      showMatrix ? "rotate-180" : "rotate-0"
                    }`}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
              </div>

              {/* Full Comparison Matrix (Side-by-Side Table — Shelf Opening Animation) */}
              <div
                id="sponsor-matrix-shelf"
                data-open={showMatrix ? "true" : "false"}
                aria-hidden={!showMatrix}
                className={`shelf-collapse ${showMatrix ? "" : "pointer-events-none"}`}
              >
                <div className="shelf-collapse-inner">
                  <div className="shelf-collapse-content mt-6 overflow-x-auto rounded-[28px] border border-white/10 bg-[#0B0A08]/95 p-4 sm:p-6 shadow-2xl">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-white/15">
                          <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-white/50 w-2/5">
                            BENEFIT
                          </th>
                          {tiers.map((t) => (
                            <th
                              key={t.id}
                              className="py-4 px-3 text-center"
                              style={{ color: t.primaryColor }}
                            >
                              <div
                                className="text-[11px] sm:text-xs lowercase tracking-[0.06em] whitespace-nowrap"
                                style={{ fontFamily: '"Supercharge Straight Expand", sans-serif' }}
                              >
                                {t.name.toLowerCase()}
                              </div>
                              <div className="font-num text-[10px] font-medium opacity-75 whitespace-nowrap mt-0.5">{t.price}</div>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {benefitsList.map((benefit, bIdx) => (
                          <tr
                            key={bIdx}
                            className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                          >
                            <td className="py-3.5 px-4 text-xs text-white/80 uppercase tracking-wide">
                              {benefit}
                            </td>
                            {tiers.map((t) => (
                              <td key={t.id} className="py-3.5 px-3 text-center">
                                {t.benefits[bIdx] ? (
                                  <span
                                    className="inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-black text-black shadow-sm"
                                    style={{ background: t.gradient }}
                                  >
                                    ✓
                                  </span>
                                ) : (
                                  <span className="inline-block h-1 w-3 rounded-full bg-white/20" />
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ═══════════════════════════════════════════════════════ */}
          {/* FUNDING PURPOSES / WHERE YOUR DONATION GOES          */}
          {/* ═══════════════════════════════════════════════════════ */}
          <section className="mb-24">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <span
                className="subhead-sc text-xs font-semibold tracking-[0.24em]"
                style={{ color: lerpedTheme.hex }}
              >
                ● Team Budget &amp; Resource Allocation
              </span>
              <h2
                className="mt-2 text-3xl sm:text-4xl md:text-5xl lowercase tracking-wider text-white"
                style={{ fontFamily: '"Supercharge Straight Expand", sans-serif' }}
              >
                where your funds go
              </h2>
              <p className="mt-3 mx-auto max-w-2xl text-sm sm:text-base text-white/70">
                Typical annual budget categories that keep our bots on the field and our workshops free for students.
              </p>
            </div>

            {/* 2x3 Grid: 2 columns on medium/large displays, 3 rows (6 total items) */}
            <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
              {fundingPurposes.map((item, idx) => (
                <div
                  key={idx}
                  className="glass-panel group relative overflow-hidden rounded-[28px] p-6 sm:p-7 border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{
                    boxShadow: "0 8px 30px -10px rgba(0,0,0,0.5)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${lerpedTheme.hex}88`;
                    e.currentTarget.style.boxShadow = `0 12px 35px -10px ${lerpedTheme.rgba(0.25)}`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
                    e.currentTarget.style.boxShadow = "0 8px 30px -10px rgba(0,0,0,0.5)";
                  }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-white/[0.05] border border-white/10"
                      style={{ color: lerpedTheme.hex }}
                    >
                      {renderPurposeIcon(item.iconType)}
                    </div>
                    <span
                      className="font-num text-lg sm:text-xl font-bold tracking-tight"
                      style={{ color: lerpedTheme.hex }}
                    >
                      {item.amount}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-white/65 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ═══════════════════════════════════════════════════════ */}
          {/* CURRENT SPONSORS / PARTNERS WALL                     */}
          {/* ═══════════════════════════════════════════════════════ */}
          <section className="mb-24">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <span
                className="subhead-sc text-xs font-semibold tracking-[0.24em]"
                style={{ color: lerpedTheme.hex }}
              >
                ● Our Generous Partners
              </span>
              <h2
                className="mt-2 text-3xl sm:text-4xl md:text-5xl lowercase tracking-wider text-white"
                style={{ fontFamily: '"Supercharge Straight Expand", sans-serif' }}
              >
                current sponsors
              </h2>
              <p className="mt-3 mx-auto max-w-xl text-sm text-white/70">
                Thank you to the sponsors whose support powers our robots, hardware, and outreach initiatives.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {currentSponsors.map((s, idx) => {
                const isFeatured = (s as any).featured;

                if (isFeatured && (s as any).foundationSrc) {
                  return (
                    <div
                      key={idx}
                      className="glass-panel group relative col-span-2 sm:col-span-2 md:col-span-2 h-40 sm:h-44 p-5 sm:p-6 bg-black/75 flex flex-col items-center justify-between rounded-[24px] transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                      style={{
                        borderColor: `${lerpedTheme.hex}44`,
                        boxShadow: `0 10px 30px -10px ${lerpedTheme.rgba(0.2)}`,
                      }}
                    >
                      {/* Subtle inner hover glow */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {/* Featured badge */}
                      <span
                        className="subhead-sc absolute top-3 left-4 rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-widest whitespace-nowrap"
                        style={{
                          backgroundColor: `${lerpedTheme.hex}22`,
                          borderColor: `${lerpedTheme.hex}44`,
                          color: lerpedTheme.hex,
                        }}
                      >
                        ★ {(s as any).badge || "Founding Sponsors"}
                      </span>

                      {/* Logo Container for both GSSM and GSSM Foundation */}
                      <div className="relative flex-1 w-full flex items-center justify-center my-auto min-h-[82px] sm:min-h-[96px] max-h-[104px] px-2 sm:px-4">
                        <div className="flex w-full h-full items-center justify-center gap-3 sm:gap-6">
                          <a
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Visit GSSM website"
                            className="relative flex-1 h-full max-h-[72px] sm:max-h-[84px] transition-transform duration-200 hover:scale-[1.02]"
                          >
                            <Image
                              src={s.src}
                              alt="GSSM"
                              fill
                              sizes="(max-width: 640px) 160px, 220px"
                              className="object-contain object-center brightness-0 invert opacity-80 transition-all duration-300 hover:opacity-100 p-1"
                            />
                          </a>
                          <div className="h-10 w-px bg-white/10 flex-shrink-0" />
                          <a
                            href={(s as any).foundationHref || s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Visit GSSM Foundation website"
                            className="relative flex-1 h-full max-h-[72px] sm:max-h-[84px] transition-transform duration-200 hover:scale-[1.02]"
                          >
                            <Image
                              src={(s as any).foundationSrc}
                              alt="GSSM Foundation"
                              fill
                              sizes="(max-width: 640px) 160px, 220px"
                              className="object-contain object-center brightness-0 invert opacity-80 transition-all duration-300 hover:opacity-100 p-1"
                            />
                          </a>
                        </div>
                      </div>

                      {/* Label with dual links */}
                      <div className="mt-1 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-center line-clamp-1 w-full px-1">
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white/70 hover:text-white transition-colors"
                        >
                          GSSM
                        </a>
                        <span className="text-white/30">·</span>
                        <a
                          href={(s as any).foundationHref || s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white/70 hover:text-white transition-colors"
                        >
                          GSSM Foundation
                        </a>
                      </div>
                    </div>
                  );
                }

                return (
                  <a
                    key={idx}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel group relative flex flex-col items-center justify-between rounded-[24px] border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg overflow-hidden h-36 sm:h-40 p-4 sm:p-5"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = `${lerpedTheme.hex}66`;
                      e.currentTarget.style.boxShadow = `0 10px 25px -10px ${lerpedTheme.rgba(0.25)}`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    {/* Subtle inner hover glow */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Logo Container */}
                    <div className="relative flex-1 w-full flex items-center justify-center my-auto min-h-[64px] max-h-[76px] px-2">
                      <div className="relative w-full h-full">
                        <Image
                          src={s.src}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 140px, 200px"
                          className={`object-contain object-center brightness-0 invert opacity-80 transition-opacity duration-300 group-hover:opacity-100 ${s.padding}`}
                        />
                      </div>
                    </div>

                    {/* Label */}
                    <span className="mt-1 font-semibold uppercase tracking-wider text-center line-clamp-1 w-full px-1 transition-colors text-[11px] text-white/50 group-hover:text-white">
                      {s.name}
                    </span>
                  </a>
                );
              })}
            </div>
          </section>

          {/* ═══════════════════════════════════════════════════════ */}
          {/* HOW TO SPONSOR / 6-STEP DONATION GUIDE               */}
          {/* ═══════════════════════════════════════════════════════ */}
          <section id="how-to-sponsor" className="scroll-mt-32">
            <div className="mx-auto max-w-3xl glass-panel-strong relative overflow-hidden rounded-[32px] p-5 sm:p-8 md:p-14">
              <div className="mb-8 text-center">
                <span
                  className="subhead-sc text-xs font-semibold tracking-[0.24em]"
                  style={{ color: lerpedTheme.hex }}
                >
                  ● Step-by-Step Instructions
                </span>
                <h2
                  className="mt-2 text-3xl sm:text-4xl lowercase tracking-wider text-white"
                  style={{ fontFamily: '"Supercharge Straight Expand", sans-serif' }}
                >
                  how to donate
                </h2>
                <p className="mt-2 text-sm text-white/70">
                  All donations are tax-deductible through the South Carolina Governor&apos;s School for
                  Science &amp; Mathematics Foundation (501(c)(3) nonprofit).
                </p>
              </div>

              <ol
                className="relative border-l space-y-8 ml-3 md:ml-6 mb-10"
                style={{ borderColor: `${lerpedTheme.hex}44` }}
              >
                {[
                  <span key="1">
                    Navigate to the official GSSM donation portal at{" "}
                    <a
                      href="https://scgssm.org/donate/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold hover:underline underline-offset-4 transition"
                      style={{ color: lerpedTheme.hex }}
                    >
                      https://scgssm.org/donate/
                    </a>
                  </span>,
                  <span key="2">Select your desired donation amount and billing type (one-time or recurring).</span>,
                  <span key="3">
                    Click the &quot;I want to support&quot; dropdown menu, and select{" "}
                    <span className="font-bold text-white">GSSM Robotics</span>.
                  </span>,
                  <span key="4">Select whether you are donating on behalf of an organization or prefer to remain anonymous.</span>,
                  <span key="5">
                    In the &quot;Comment&quot; field, specify{" "}
                    <span className="font-bold" style={{ color: lerpedTheme.hex }}>&quot;Team #772 Golden Dragons&quot;</span> as the designated
                    recipient of your contribution.
                  </span>,
                  <span key="6">Enter your contact and billing information to complete your payment!</span>,
                ].map((step, idx) => (
                  <li key={idx} className="pl-8 relative">
                    <span
                      className="absolute -left-[18px] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-black border text-sm font-bold font-sans tabular-nums leading-none select-none text-center"
                      style={{
                        borderColor: lerpedTheme.hex,
                        color: lerpedTheme.hex,
                        boxShadow: `0 0 15px ${lerpedTheme.rgba(0.35)}`,
                      }}
                    >
                      {idx + 1}
                    </span>
                    <p className="text-base text-white/85 leading-relaxed pt-1">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 border-t border-white/10">
                <a
                  href="https://scgssm.org/donate/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-6 sm:px-8 py-3.5 text-xs font-black uppercase tracking-[0.15em] text-black transition-transform duration-150 hover:scale-[1.02] shadow-lg whitespace-nowrap"
                  style={{
                    background: lerpedTheme.gradient,
                    boxShadow: `0 8px 25px -4px ${lerpedTheme.glow}`,
                  }}
                >
                  Open Donation Portal <span className="text-lg">↗</span>
                </a>
                <a
                  href="/docs/sponsorship-packet.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Sponsorship Packet (PDF)"
                  className="w-full sm:w-auto glass-btn-ghost !px-5 sm:!px-7 !text-xs sm:!text-sm justify-center inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <svg
                    className="w-4 h-4 flex-shrink-0"
                    style={{ color: lerpedTheme.hex }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>Sponsorship Packet</span>
                  <span className="text-sm">↗</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
