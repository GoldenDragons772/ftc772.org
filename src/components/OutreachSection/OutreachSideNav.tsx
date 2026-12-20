"use client";

import React, { useEffect, useState } from "react";
import { OutreachModalType } from "./OutreachSignupModals";

export interface OutreachNavItem {
  id: string;
  num: string;
  label: string;
  accent: string;
}

const OUTREACH_ITEMS: OutreachNavItem[] = [
  { id: "learnfirst", num: "01", label: "LearnFIRST", accent: "#0070D2" },
  { id: "first-like-a-girl", num: "02", label: "#FIRSTLikeaGirl", accent: "#E52243" },
  { id: "me-first", num: "03", label: "M.E. FIRST", accent: "#F48FB1" },
  { id: "childrens-book", num: "04", label: "Books", accent: "#22C55E" },
  { id: "robot-showcases", num: "05", label: "Showcases", accent: "#FFBA24" },
];

interface OutreachSideNavProps {
  activeId?: string;
  onOpenModal?: (modal: OutreachModalType) => void;
}

/**
 * Single responsive jump navigator for /outreach/ — no duplicate desktop/mobile DOM nodes.
 * Desktop: slim edge-docked glass rail; Mobile/Tablet: compact sticky pill strip.
 */
export default function OutreachSideNav({
  activeId: controlledActiveId,
  onOpenModal: _onOpenModal,
}: OutreachSideNavProps) {
  const [fallbackActiveId, setFallbackActiveId] = useState<string>("learnfirst");
  const isControlled = controlledActiveId !== undefined;
  const activeId = isControlled ? controlledActiveId : fallbackActiveId;

  useEffect(() => {
    if (isControlled) return;

    const updateActive = () => {
      const marker = window.innerHeight * 0.42;
      let current = OUTREACH_ITEMS[0].id;
      for (const item of OUTREACH_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker) {
          current = item.id;
        }
      }
      setFallbackActiveId((prev) => (prev === current ? prev : current));
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [isControlled]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="sticky top-[68px] sm:top-[72px] z-[85] px-3 pt-2 pointer-events-none min-[1280px]:fixed min-[1280px]:top-1/2 min-[1280px]:left-3 min-[1280px]:-translate-y-1/2 min-[1280px]:px-0 min-[1280px]:pt-0 min-[1280px]:z-[90] min-[1560px]:left-[max(12px,calc(50%-772px))]">
      <nav
        aria-label="Outreach initiatives navigation"
        className="group/sidenav glass-chrome pointer-events-auto mx-auto flex w-fit max-w-full items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-full px-2 py-1 min-[1280px]:flex-col min-[1280px]:items-stretch min-[1280px]:w-[44px] min-[1280px]:hover:w-[176px] min-[1280px]:focus-within:w-[176px] min-[1560px]:w-[176px] min-[1280px]:rounded-[22px] min-[1280px]:p-1.5 min-[1280px]:overflow-hidden transition-[width] duration-300"
      >
        {OUTREACH_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              aria-current={isActive ? "true" : undefined}
              style={
                isActive
                  ? {
                      background: "rgba(var(--or-p-rgb), 0.22)",
                      borderColor: "rgba(var(--or-p-rgb), 0.65)",
                      color: "#ffffff",
                      boxShadow: "0 4px 16px rgba(var(--or-p-rgb), 0.2)",
                    }
                  : undefined
              }
              className={`flex flex-shrink-0 min-[1280px]:w-full items-center gap-1.5 min-[1280px]:gap-0 min-[1280px]:group-hover/sidenav:gap-2.5 min-[1280px]:group-focus-within/sidenav:gap-2.5 min-[1560px]:gap-2.5 min-[1280px]:justify-center min-[1280px]:group-hover/sidenav:justify-start min-[1280px]:group-focus-within/sidenav:justify-start min-[1560px]:justify-start rounded-full border px-2.5 min-[1280px]:px-0 min-[1280px]:group-hover/sidenav:px-2 min-[1280px]:group-focus-within/sidenav:px-2 min-[1560px]:px-2 py-1.5 font-sans text-left text-[11px] font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24] ${
                isActive
                  ? "text-white"
                  : "border-transparent text-white/75 hover:text-white min-[1280px]:hover:bg-white/5"
              }`}
            >
              <span
                className="font-num font-bold text-[11px] min-[1280px]:flex min-[1280px]:h-4 min-[1280px]:w-4 min-[1280px]:flex-shrink-0 min-[1280px]:items-center min-[1280px]:justify-center"
                style={isActive ? { color: "var(--or-text)" } : undefined}
              >
                {item.num}
              </span>
              <span className="tracking-[0.03em] min-[1280px]:w-0 min-[1280px]:overflow-hidden min-[1280px]:opacity-0 min-[1280px]:transition-opacity min-[1280px]:duration-200 min-[1280px]:group-hover/sidenav:w-auto min-[1280px]:group-hover/sidenav:opacity-100 min-[1280px]:group-focus-within/sidenav:w-auto min-[1280px]:group-focus-within/sidenav:opacity-100 min-[1560px]:w-auto min-[1560px]:opacity-100">
                {item.label}
              </span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="hidden min-[1280px]:block ml-auto h-1.5 w-1.5 flex-shrink-0 rounded-full opacity-0 transition-opacity min-[1280px]:group-hover/sidenav:opacity-100 min-[1280px]:group-focus-within/sidenav:opacity-100 min-[1560px]:opacity-100"
                  style={{
                    backgroundColor: "var(--or-p)",
                    boxShadow: "0 0 8px rgba(var(--or-p-rgb), 0.85)",
                  }}
                />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
