"use client";

import { useEffect, useRef } from "react";

export type RGBTuple = readonly [number, number, number];

export interface OutreachInitiativeTheme {
  id: string;
  primary: RGBTuple;
  secondary: RGBTuple;
  text: RGBTuple;
}

export const OUTREACH_INITIATIVES: readonly OutreachInitiativeTheme[] = [
  {
    id: "learnfirst",
    primary: [0, 112, 210],    // #0070D2
    secondary: [229, 34, 67],  // #E52243
    text: [96, 165, 250],      // #60A5FA
  },
  {
    id: "first-like-a-girl",
    primary: [229, 34, 67],    // #E52243
    secondary: [0, 112, 210],  // #0070D2
    text: [255, 90, 121],      // #FF5A79
  },
  {
    id: "me-first",
    primary: [244, 143, 177],  // #F48FB1
    secondary: [225, 29, 72],  // #E11D48
    text: [249, 168, 212],     // #F9A8D4
  },
  {
    id: "childrens-book",
    primary: [34, 197, 94],    // #22C55E
    secondary: [255, 186, 36], // #FFBA24
    text: [74, 222, 128],      // #4ADE80
  },
  {
    id: "robot-showcases",
    primary: [255, 186, 36],   // #FFBA24
    secondary: [255, 216, 118],// #FFD876
    text: [255, 216, 118],     // #FFD876
  },
] as const;

const TAU = Math.PI * 2;

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function srgbToLinear(c255: number): number {
  const c = c255 / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function linearToSrgb255(c: number): number {
  const clamped = clamp01(c);
  const s = clamped <= 0.0031308 ? 12.92 * clamped : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
  return Math.round(clamp01(s) * 255);
}

function rgbToOklch(rgb: RGBTuple): [number, number, number] {
  const r = srgbToLinear(rgb[0]);
  const g = srgbToLinear(rgb[1]);
  const b = srgbToLinear(rgb[2]);

  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);

  const L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s;
  const bLab = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;

  const C = Math.hypot(a, bLab);
  const h = Math.atan2(bLab, a);
  return [L, C, h];
}

function oklchToRgb(L: number, C: number, h: number): [number, number, number] {
  const a = C * Math.cos(h);
  const bLab = C * Math.sin(h);

  const l_ = L + 0.3963377774 * a + 0.2158037573 * bLab;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * bLab;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * bLab;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  const r = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const b = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;

  return [linearToSrgb255(r), linearToSrgb255(g), linearToSrgb255(b)];
}

/** Perceptual Oklch shortest-arc interpolation so transitions stay vivid with zero muddy gray */
function interpolateOklch(c1: RGBTuple, c2: RGBTuple, t: number): [number, number, number] {
  if (t <= 0) return [c1[0], c1[1], c1[2]];
  if (t >= 1) return [c2[0], c2[1], c2[2]];

  const [L1, C1, h1] = rgbToOklch(c1);
  const [L2, C2, h2] = rgbToOklch(c2);

  const L = L1 + (L2 - L1) * t;
  const C = C1 + (C2 - C1) * t;

  let h: number;
  if (C1 < 0.0005) {
    h = h2;
  } else if (C2 < 0.0005) {
    h = h1;
  } else {
    const rawDiff = (((h2 - h1) % TAU) + TAU) % TAU;
    const delta = rawDiff > Math.PI ? rawDiff - TAU : rawDiff;
    h = h1 + delta * t;
  }

  return oklchToRgb(L, C, h);
}

function smootherstep(t: number): number {
  const x = clamp01(t);
  return x * x * x * (x * (6 * x - 15) + 10);
}

interface OutreachScrollThemeProps {
  rootRef: React.RefObject<HTMLDivElement | null>;
  onActiveSectionChange?: (activeId: string) => void;
}

/**
 * Zero-rerender rAF scroll-driven theme controller for /outreach/.
 * Writes interpolated initiative colors directly to CSS custom properties on rootRef.
 */
export default function OutreachScrollTheme({
  rootRef,
  onActiveSectionChange,
}: OutreachScrollThemeProps) {
  const anchorsRef = useRef<number[]>([]);
  const rafIdRef = useRef<number | null>(null);
  const lastActiveIdRef = useRef<string>(OUTREACH_INITIATIVES[0].id);
  const lastAppliedKeyRef = useRef<string>("");
  const callbackRef = useRef(onActiveSectionChange);
  callbackRef.current = onActiveSectionChange;

  useEffect(() => {
    const measureAnchors = () => {
      const vh = window.innerHeight || 900;
      const markerOffset = vh * 0.42;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const maxScrollY = Math.max(0, document.documentElement.scrollHeight - vh);

      const raw = OUTREACH_INITIATIVES.map((item, idx) => {
        const el = document.getElementById(item.id);
        if (!el) return idx * vh;
        return el.getBoundingClientRect().top + scrollY;
      });

      const count = raw.length;
      const y0 = Math.max(raw[0], markerOffset);
      const yLast = Math.max(y0 + count - 1, Math.min(raw[count - 1], maxScrollY + markerOffset));

      const clamped = new Array<number>(count);
      clamped[0] = y0;
      clamped[count - 1] = yLast;

      // Preserve strictly monotonic anchors y_0 < y_1 < y_2 < y_3 < y_4
      for (let i = 1; i < count - 1; i++) {
        const minAllowed = clamped[i - 1] + 1;
        const maxAllowed = yLast - (count - 1 - i);
        clamped[i] = Math.min(Math.max(raw[i], minAllowed), Math.max(minAllowed, maxAllowed));
      }

      anchorsRef.current = clamped;
    };

    const applyThemeForScroll = () => {
      const root = rootRef.current;
      if (!root) return;

      if (anchorsRef.current.length !== OUTREACH_INITIATIVES.length) {
        measureAnchors();
      }

      const anchors = anchorsRef.current;
      const vh = window.innerHeight || 900;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const scrollMarker = scrollY + vh * 0.42;

      const lastIdx = OUTREACH_INITIATIVES.length - 1;
      let segIdx = 0;
      let easedT = 0;

      if (scrollMarker <= anchors[0]) {
        segIdx = 0;
        easedT = 0;
      } else if (scrollMarker >= anchors[lastIdx]) {
        segIdx = lastIdx - 1;
        easedT = 1;
      } else {
        for (let i = 0; i < lastIdx; i++) {
          if (scrollMarker >= anchors[i] && scrollMarker <= anchors[i + 1]) {
            segIdx = i;
            const span = Math.max(1, anchors[i + 1] - anchors[i]);
            easedT = smootherstep((scrollMarker - anchors[i]) / span);
            break;
          }
        }
      }

      const fromTheme = OUTREACH_INITIATIVES[segIdx];
      const toTheme = OUTREACH_INITIATIVES[segIdx + 1];

      const p = interpolateOklch(fromTheme.primary, toTheme.primary, easedT);
      const s = interpolateOklch(fromTheme.secondary, toTheme.secondary, easedT);
      const tx = interpolateOklch(fromTheme.text, toTheme.text, easedT);

      // Derive rich dark base tint from interpolated primary hue toward #080808 (matches gold ~57,42,13)
      const clampByte = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
      const deep: [number, number, number] = [
        clampByte(8 + (p[0] - 8) * 0.2),
        clampByte(8 + (p[1] - 8) * 0.19),
        clampByte(8 + (p[2] - 8) * 0.19),
      ];

      const pRgb = `${p[0]}, ${p[1]}, ${p[2]}`;
      const sRgb = `${s[0]}, ${s[1]}, ${s[2]}`;
      const txRgb = `${tx[0]}, ${tx[1]}, ${tx[2]}`;
      const deepRgb = `${deep[0]}, ${deep[1]}, ${deep[2]}`;
      const key = `${pRgb}|${sRgb}|${txRgb}|${deepRgb}`;

      if (key !== lastAppliedKeyRef.current) {
        lastAppliedKeyRef.current = key;
        const style = root.style;
        style.setProperty("--or-p", `rgb(${pRgb})`);
        style.setProperty("--or-p-rgb", pRgb);
        style.setProperty("--or-s", `rgb(${sRgb})`);
        style.setProperty("--or-s-rgb", sRgb);
        style.setProperty("--or-text", `rgb(${txRgb})`);

        // Drive shared global background gradient overlay seamlessly across routes
        const docStyle = document.documentElement.style;
        docStyle.setProperty("--bg-accent-rgb", pRgb);
        docStyle.setProperty("--bg-accent-secondary-rgb", sRgb);
        docStyle.setProperty("--bg-deep-tint-rgb", deepRgb);
      }

      // Discrete active section ID for OutreachSideNav — aligned with dominant interpolated theme
      const activeIdx =
        scrollMarker <= anchors[0]
          ? 0
          : scrollMarker >= anchors[lastIdx]
          ? lastIdx
          : easedT >= 0.5
          ? segIdx + 1
          : segIdx;
      const activeId = OUTREACH_INITIATIVES[activeIdx].id;
      if (activeId !== lastActiveIdRef.current) {
        lastActiveIdRef.current = activeId;
        callbackRef.current?.(activeId);
      }
    };

    const scheduleFrame = () => {
      if (rafIdRef.current !== null) return;
      rafIdRef.current = window.requestAnimationFrame(() => {
        rafIdRef.current = null;
        applyThemeForScroll();
      });
    };

    const handleResizeOrLayout = () => {
      measureAnchors();
      scheduleFrame();
    };

    measureAnchors();
    applyThemeForScroll();

    window.addEventListener("scroll", scheduleFrame, { passive: true });
    window.addEventListener("resize", handleResizeOrLayout, { passive: true });

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          handleResizeOrLayout();
        }
      });
    }

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && rootRef.current) {
      resizeObserver = new ResizeObserver(() => {
        handleResizeOrLayout();
      });
      resizeObserver.observe(rootRef.current);
    }

    return () => {
      cancelled = true;
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      window.removeEventListener("scroll", scheduleFrame);
      window.removeEventListener("resize", handleResizeOrLayout);
      resizeObserver?.disconnect();

      // Restore default gold global background gradient vars when leaving /outreach/
      const docStyle = document.documentElement.style;
      docStyle.removeProperty("--bg-accent-rgb");
      docStyle.removeProperty("--bg-accent-secondary-rgb");
      docStyle.removeProperty("--bg-deep-tint-rgb");
    };
  }, [rootRef]);

  return null;
}
