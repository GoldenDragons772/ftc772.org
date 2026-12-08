"use client";

import { useEffect, useState } from "react";

/**
 * Generates a smooth rounded-rectangle Snell's-law bevel displacement map.
 * Red = X displacement, Green = Y displacement (128 = zero displacement).
 * Flat center keeps text razor-sharp while beveled edges bend backdrop light.
 */
function createRefractionMap(
  width: number,
  height: number,
  cornerRadiusPx: number,
  bevelPx: number,
  power = 1.65
): string {
  if (typeof document === "undefined") return "";
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const img = ctx.createImageData(width, height);
  const data = img.data;
  const hx = width / 2;
  const hy = height / 2;
  const r = Math.min(cornerRadiusPx, hx, hy);

  for (let y = 0; y < height; y++) {
    const py = y + 0.5 - hy;
    const ay = Math.abs(py);
    const sy = py >= 0 ? 1 : -1;

    for (let x = 0; x < width; x++) {
      const px = x + 0.5 - hx;
      const ax = Math.abs(px);
      const sx = px >= 0 ? 1 : -1;

      const qx = ax - (hx - r);
      const qy = ay - (hy - r);
      const ox = Math.max(qx, 0);
      const oy = Math.max(qy, 0);
      const dist = Math.min(Math.max(qx, qy), 0) + Math.hypot(ox, oy) - r;
      const depth = -dist;

      let dispX = 0;
      let dispY = 0;

      if (depth >= 0 && depth < bevelPx) {
        let nx = 0;
        let ny = 0;
        if (ox > 0 || oy > 0) {
          const len = Math.hypot(ox, oy) || 1;
          nx = (sx * ox) / len;
          ny = (sy * oy) / len;
        } else if (qx > qy) {
          nx = sx;
        } else {
          ny = sy;
        }

        const t = 1 - depth / bevelPx;
        const curve = Math.pow(Math.sin(t * Math.PI * 0.5), power);
        dispX = -nx * curve;
        dispY = -ny * curve;
      }

      const idx = (y * width + x) * 4;
      data[idx] = Math.max(0, Math.min(255, Math.round(128 + dispX * 127)));
      data[idx + 1] = Math.max(0, Math.min(255, Math.round(128 + dispY * 127)));
      data[idx + 2] = 128;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL("image/png");
}

function RefractionFilter({
  id,
  mapUrl,
  scale,
}: {
  id: string;
  mapUrl: string;
  scale: number;
}) {
  if (!mapUrl) return null;

  return (
    <filter
      id={id}
      x="0%"
      y="0%"
      width="100%"
      height="100%"
      colorInterpolationFilters="sRGB"
    >
      <feImage href={mapUrl} result="dispMap" preserveAspectRatio="none" />
      <feDisplacementMap
        in="SourceGraphic"
        in2="dispMap"
        scale={scale}
        xChannelSelector="R"
        yChannelSelector="G"
      />
    </filter>
  );
}

export default function LiquidGlassFilters() {
  const [maps, setMaps] = useState<{
    card: string;
    pill: string;
    control: string;
  } | null>(null);

  // Generate displacement maps strictly after client mount to avoid SSR hydration mismatches
  useEffect(() => {
    setMaps({
      card: createRefractionMap(256, 256, 34, 30, 1.7),
      pill: createRefractionMap(512, 128, 64, 34, 1.5),
      control: createRefractionMap(320, 128, 28, 26, 1.6),
    });
  }, []);

  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      style={{
        position: "fixed",
        width: 0,
        height: 0,
        pointerEvents: "none",
        opacity: 0,
      }}
    >
      <defs>
        {maps && (
          <>
            <RefractionFilter id="lg-card" mapUrl={maps.card} scale={34} />
            <RefractionFilter id="lg-pill" mapUrl={maps.pill} scale={28} />
            <RefractionFilter id="lg-control" mapUrl={maps.control} scale={20} />
          </>
        )}
      </defs>
    </svg>
  );
}
