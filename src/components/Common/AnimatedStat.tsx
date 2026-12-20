"use client";

import { useEffect, useRef, useState } from "react";

const AnimatedStat = ({
  value,
  className,
  style,
}: {
  value: string | number;
  className?: string;
  style?: React.CSSProperties;
}) => {
  const stringValue = String(value).replace(/o/gi, "0");
  const numericString = stringValue.replace(/k/gi, "").replace(/[^0-9.]/g, "");
  const target = parseFloat(numericString) || 0;

  const hasPlus = stringValue.includes("+");
  const hasPercent = stringValue.includes("%");
  const usesK = stringValue.toLowerCase().includes("k");
  const isFloat = numericString.includes(".");

  // Always render the real target value in SSR / initial HTML so crawlers,
  // screen readers, and reduced-motion users immediately see accurate numbers.
  const [display, setDisplay] = useState<string>(stringValue);
  const hasAnimatedRef = useRef(false);
  const statRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDisplay(stringValue);
  }, [stringValue]);

  useEffect(() => {
    if (hasAnimatedRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = statRef.current;
    if (!el) return;

    let rafId = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        // Fluid quartic deceleration roll-up (fast energetic launch, silky settle)
        const duration = target >= 1000 ? 1150 : 950;
        const startVal = target <= 50 ? 0 : target * 0.35;
        let startTime: number | null = null;

        const formatVal = (num: number) => {
          let out = isFloat ? num.toFixed(1) : Math.floor(num).toLocaleString("en-US");
          if (usesK) out += "k";
          if (hasPercent) out += "%";
          if (hasPlus) out += "+";
          return out;
        };

        const tick = (timestamp: number) => {
          if (startTime === null) startTime = timestamp;
          const progress = Math.min((timestamp - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          const current = startVal + (target - startVal) * eased;

          if (progress < 1) {
            setDisplay(formatVal(current));
            rafId = requestAnimationFrame(tick);
          } else {
            setDisplay(stringValue);
          }
        };

        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, stringValue, isFloat, usesK, hasPercent, hasPlus]);

  // Render clean hollow lowercase "o" visually in Supercharge Expand (where digit "0"
  // has a center dot), while preserving the true numeric string in aria-label for
  // screen readers and assistive tech. An invisible spacer reserves the final width
  // so neighbors never jitter during roll-up.
  const finalVisualDisplay = stringValue.replace(/0/g, "o");
  const visualDisplay = display.replace(/0/g, "o");

  return (
    <div
      ref={statRef}
      aria-label={stringValue}
      className={`stat-num !inline-grid ${className || ""}`}
      style={style}
    >
      <span aria-hidden="true" className="invisible col-start-1 row-start-1 pointer-events-none select-none">
        {finalVisualDisplay}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {visualDisplay}
      </span>
    </div>
  );
};

export default AnimatedStat;
