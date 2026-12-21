"use client";

import { useEffect, useRef } from "react";

export type DragonScalePalette = "gold" | "cyan" | "red";

interface PaletteConfig {
  stops: [string, string, string, string, string];
  radialRgba: [string, string, string];
  scaleFillRgb: string;
  scaleRimLightRgb: string;
  scaleRimDarkRgb: string;
  emberLight: string;
  emberWarm: string;
  sheenRgb: string;
  tintBaseRgba: [string, string, string];
}

const PALETTES: Record<DragonScalePalette, PaletteConfig> = {
  gold: {
    stops: ["#FFECA2", "#FFD252", "#FFBA24", "#E08E0C", "#BD6800"],
    radialRgba: ["rgba(255, 224, 128,", "rgba(255, 186, 36,", "rgba(196, 114, 10,"],
    scaleFillRgb: "255, 232, 152",
    scaleRimLightRgb: "255, 244, 198",
    scaleRimDarkRgb: "120, 62, 0",
    emberLight: "255, 248, 220",
    emberWarm: "255, 198, 64",
    sheenRgb: "255, 250, 224",
    tintBaseRgba: ["rgba(255, 196, 52, 0.24)", "rgba(210, 128, 12, 0.14)", "rgba(120, 68, 4, 0.06)"],
  },
  cyan: {
    stops: ["#E0FAFF", "#67E8F9", "#22D3EE", "#0891B2", "#0E7490"],
    radialRgba: ["rgba(165, 243, 252,", "rgba(34, 211, 238,", "rgba(8, 145, 178,"],
    scaleFillRgb: "165, 243, 252",
    scaleRimLightRgb: "224, 250, 255",
    scaleRimDarkRgb: "34, 211, 238",
    emberLight: "224, 250, 255",
    emberWarm: "56, 189, 248",
    sheenRgb: "224, 250, 255",
    tintBaseRgba: ["rgba(34, 211, 238, 0.24)", "rgba(8, 145, 178, 0.14)", "rgba(12, 74, 110, 0.06)"],
  },
  red: {
    stops: ["#FFE4E6", "#FCA5A5", "#EF4444", "#DC2626", "#991B1B"],
    radialRgba: ["rgba(254, 202, 202,", "rgba(239, 68, 68,", "rgba(185, 28, 28,"],
    scaleFillRgb: "254, 165, 165",
    scaleRimLightRgb: "255, 228, 230",
    scaleRimDarkRgb: "239, 68, 68",
    emberLight: "255, 228, 230",
    emberWarm: "248, 113, 113",
    sheenRgb: "255, 228, 230",
    tintBaseRgba: ["rgba(239, 68, 68, 0.24)", "rgba(185, 28, 28, 0.14)", "rgba(100, 14, 14, 0.06)"],
  },
};

interface DragonEmber {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  phase: number;
}

/**
 * Golden Dragon Scale Cascade + Dragonfire Ember hover fill.
 * Supports solid molten-gold seal (`mode="solid"`, default for PathCards)
 * and dark-glass tinted scale cascade (`mode="tint"`, for dark robot cards).
 */
export default function GoldBrushFill({
  palette = "gold",
  mode = "solid",
}: {
  palette?: DragonScalePalette;
  mode?: "solid" | "tint";
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const pal = PALETTES[palette];
    const isTint = mode === "tint";

    let raf = 0;
    let hovered = false;
    let isInView = false;
    let p = 0;
    let sheenT = 0;
    let originX = 0;
    let originY = 0;
    const embers: DragonEmber[] = [];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FRAME_INTERVAL = 1000 / 30;
    let lastDrawTime = 0;

    const getLayoutSize = () => ({
      w: parent.offsetWidth + 4,
      h: parent.offsetHeight + 4,
    });

    const syncOrigin = (r: DOMRect) => {
      const el = parent.querySelector(".path-arrow");
      if (el) {
        const a = el.getBoundingClientRect();
        originX = a.left + a.width / 2 - r.left + 2;
        originY = a.top + a.height / 2 - r.top + 2;
      } else {
        originX = parent.offsetWidth - 40;
        originY = 44;
      }
    };

    const resize = () => {
      const r = parent.getBoundingClientRect();
      const { w, h } = getLayoutSize();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      syncOrigin(r);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    let lastTime = performance.now();

    const startLoop = () => {
      if (reducedMotion || raf || !isInView) return;
      lastTime = performance.now();
      lastDrawTime = 0;
      raf = requestAnimationFrame(draw);
    };

    const stopLoop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const spawnEmber = (w: number, h: number, nearOrigin: boolean) => {
      const sx = nearOrigin
        ? originX + (Math.random() - 0.5) * 40
        : Math.random() * w;
      const sy = nearOrigin
        ? originY + (Math.random() - 0.5) * 32
        : h * (0.45 + Math.random() * 0.55);
      embers.push({
        x: sx,
        y: sy,
        vx: (Math.random() - 0.5) * 26,
        vy: -(32 + Math.random() * 48),
        size: 1.4 + Math.random() * 2.0,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
      });
    };

    const drawStaticFill = () => {
      const { w, h } = getLayoutSize();
      ctx.clearRect(0, 0, w, h);
      if (!hovered) return;
      const gg = ctx.createLinearGradient(0, 0, w, h);
      if (isTint) {
        gg.addColorStop(0, pal.tintBaseRgba[0]);
        gg.addColorStop(0.55, pal.tintBaseRgba[1]);
        gg.addColorStop(1, pal.tintBaseRgba[2]);
      } else {
        gg.addColorStop(0, pal.stops[0]);
        gg.addColorStop(0.5, pal.stops[2]);
        gg.addColorStop(1, pal.stops[4]);
      }
      ctx.fillStyle = gg;
      ctx.fillRect(0, 0, w, h);
    };

    const enter = () => {
      hovered = true;
      if (reducedMotion) {
        drawStaticFill();
        return;
      }
      resize();
      const { w, h } = getLayoutSize();
      for (let i = 0; i < 10; i++) {
        spawnEmber(w, h, true);
      }
      startLoop();
    };

    const leave = () => {
      hovered = false;
      if (reducedMotion) {
        drawStaticFill();
        return;
      }
      if (p > 0.001 || embers.length > 0) startLoop();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (!isInView) {
          stopLoop();
        } else if (hovered || p > 0.001 || embers.length > 0) {
          startLoop();
        }
      },
      { rootMargin: "80px 0px" }
    );
    io.observe(parent);

    parent.addEventListener("mouseenter", enter);
    parent.addEventListener("mouseleave", leave);

    const traceDragonScale = (cx: number, cy: number, rx: number, ry: number) => {
      ctx.beginPath();
      ctx.moveTo(cx - rx, cy - ry * 0.35);
      ctx.quadraticCurveTo(cx - rx * 0.65, cy + ry * 0.72, cx, cy + ry);
      ctx.quadraticCurveTo(cx + rx * 0.65, cy + ry * 0.72, cx + rx, cy - ry * 0.35);
      ctx.quadraticCurveTo(cx, cy - ry * 0.85, cx - rx, cy - ry * 0.35);
      ctx.closePath();
    };

    const draw = (now: number) => {
      raf = 0;
      if (!isInView) return;

      if (lastDrawTime && now - lastDrawTime < FRAME_INTERVAL) {
        raf = requestAnimationFrame(draw);
        return;
      }
      lastDrawTime = now;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const r = parent.getBoundingClientRect();
      const { w, h } = getLayoutSize();
      if (
        Math.abs(parseFloat(canvas.style.width || "0") - w) > 0.5 ||
        Math.abs(parseFloat(canvas.style.height || "0") - h) > 0.5
      ) {
        resize();
      }
      syncOrigin(r);

      if (hovered) {
        p = Math.min(1, p + dt / 0.78);
      } else {
        p = Math.max(0, p - dt / 0.32);
      }

      ctx.clearRect(0, 0, w, h);

      if (p > 0.001) {
        sheenT += dt * 0.75;
        const maxDist = Math.hypot(w, h);
        const waveFront = p * maxDist * 1.15;

        // 1. Expanding radial / linear fill (solid gold for PathCards, rich translucent tint for Robot tiles)
        const baseAlpha = Math.min(1, p * 1.25) * (isTint ? 0.36 : 1);
        const rg = ctx.createRadialGradient(originX, originY, 0, originX, originY, Math.max(waveFront, 1));
        rg.addColorStop(0, `${pal.radialRgba[0]} ${Math.min(1, baseAlpha * 0.96)})`);
        rg.addColorStop(0.45, `${pal.radialRgba[1]} ${Math.min(1, baseAlpha * 0.88)})`);
        rg.addColorStop(0.78, `${pal.radialRgba[2]} ${Math.min(1, baseAlpha * 0.62)})`);
        rg.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.save();
        ctx.fillStyle = rg;
        ctx.fillRect(0, 0, w, h);

        if (p > 0.36) {
          const sealAlpha = Math.min(1, (p - 0.36) / 0.42);
          const gg = ctx.createLinearGradient(0, 0, w, h);
          if (isTint) {
            gg.addColorStop(0, pal.tintBaseRgba[0]);
            gg.addColorStop(0.55, pal.tintBaseRgba[1]);
            gg.addColorStop(1, pal.tintBaseRgba[2]);
          } else {
            gg.addColorStop(0, pal.stops[0]);
            gg.addColorStop(0.24, pal.stops[1]);
            gg.addColorStop(0.55, pal.stops[2]);
            gg.addColorStop(0.84, pal.stops[3]);
            gg.addColorStop(1, pal.stops[4]);
          }
          ctx.globalAlpha = sealAlpha;
          ctx.fillStyle = gg;
          ctx.fillRect(0, 0, w, h);
        }
        ctx.restore();

        // 2. Interlocking Dragon Scale Cascade rippling across the tile
        const rx = 24;
        const ry = 20;
        const colStep = rx * 1.72;
        const rowStep = ry * 1.18;
        const cols = Math.ceil(w / colStep) + 2;
        const rows = Math.ceil(h / rowStep) + 2;

        ctx.save();
        for (let row = -1; row < rows; row++) {
          const offsetX = (row & 1) * (colStep * 0.5);
          const cy = row * rowStep;
          for (let col = -1; col < cols; col++) {
            const cx = col * colStep + offsetX;
            const d = Math.hypot(cx - originX, cy - originY);
            const localP = Math.max(0, Math.min(1, (waveFront - d) / 96));
            if (localP <= 0.01) continue;

            const crest = Math.sin(localP * Math.PI);
            const rimAlpha = isTint
              ? crest * 0.48 + (p > 0.6 ? (p - 0.6) * 0.24 : 0)
              : crest * 0.52 + (p > 0.6 ? (p - 0.6) * 0.16 : 0);
            const fillAlpha = isTint
              ? crest * 0.16 * (1 - p * 0.5)
              : crest * 0.24 * (1 - p * 0.65);

            traceDragonScale(cx, cy, rx * 0.94, ry * 0.94);

            if (fillAlpha > 0.01) {
              ctx.fillStyle = `rgba(${pal.scaleFillRgb}, ${fillAlpha.toFixed(3)})`;
              ctx.fill();
            }
            if (rimAlpha > 0.01) {
              ctx.strokeStyle =
                !isTint && p > 0.65
                  ? `rgba(${pal.scaleRimDarkRgb}, ${(rimAlpha * 0.55).toFixed(3)})`
                  : `rgba(${pal.scaleRimLightRgb}, ${(isTint ? rimAlpha * 0.65 : rimAlpha).toFixed(3)})`;
              ctx.lineWidth = 1.1;
              ctx.stroke();
            }
          }
        }
        ctx.restore();

        // 3. Diagonal satin sheen sweeping smoothly while hovered
        if (p > 0.45) {
          const sheenAlpha = Math.min(isTint ? 0.12 : 0.22, (p - 0.45) * (isTint ? 0.22 : 0.4));
          const sx = ((sheenT % 2.2) - 0.6) * w;
          const sg = ctx.createLinearGradient(sx, 0, sx + w * 0.5, h);
          sg.addColorStop(0, "rgba(255, 255, 255, 0)");
          sg.addColorStop(0.5, `rgba(${pal.sheenRgb}, ${sheenAlpha.toFixed(3)})`);
          sg.addColorStop(1, "rgba(255, 255, 255, 0)");
          ctx.fillStyle = sg;
          ctx.fillRect(0, 0, w, h);
        }
      }

      // 4. Rising Dragonfire Embers
      if (hovered && embers.length < 18 && Math.random() < 0.35) {
        spawnEmber(w, h, p < 0.35);
      }

      for (let i = embers.length - 1; i >= 0; i--) {
        const e = embers[i];
        e.life += dt;
        const ep = e.life / e.maxLife;
        if (ep >= 1) {
          embers.splice(i, 1);
          continue;
        }
        e.vx += Math.sin(now * 0.006 + e.phase) * 28 * dt;
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        const ea = Math.sin(ep * Math.PI) * 0.85;
        ctx.fillStyle =
          !isTint && p > 0.7
            ? `rgba(${pal.emberLight}, ${ea.toFixed(3)})`
            : `rgba(${pal.emberWarm}, ${ea.toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(
          e.x,
          e.y,
          e.size * 0.65,
          e.size * 1.45,
          Math.atan2(e.vy, e.vx) + Math.PI / 2,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      if (hovered || p > 0.001 || embers.length > 0) {
        raf = requestAnimationFrame(draw);
      }
    };

    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
      parent.removeEventListener("mouseenter", enter);
      parent.removeEventListener("mouseleave", leave);
    };
  }, [palette, mode]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute -inset-[2px] z-0 rounded-[34px]"
      aria-hidden="true"
    />
  );
}
