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
  { id: "learnfirst", num: "01", label: "LearnFIRST", accent: "#E52243" },
  { id: "first-like-a-girl", num: "02", label: "#FIRSTLikeaGirl", accent: "#0070D2" },
  { id: "me-first", num: "03", label: "M.E. FIRST", accent: "#F48FB1" },
  { id: "childrens-book", num: "04", label: "Books", accent: "#FFBA24" },
  { id: "robot-showcases", num: "05", label: "Showcases", accent: "#FFBA24" },
];

interface OutreachSideNavProps {
  onOpenModal?: (modal: OutreachModalType) => void;
}

export default function OutreachSideNav({ onOpenModal: _onOpenModal }: OutreachSideNavProps) {
  const [activeId, setActiveId] = useState<string>("learnfirst");

  useEffect(() => {
    const updateActive = () => {
      const marker = window.innerHeight * 0.35;
      let current = OUTREACH_ITEMS[0].id;
      for (const item of OUTREACH_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Desktop Slim Floating Left Liquid Glass Side Nav */}
      <aside
        aria-label="Outreach initiatives navigation"
        className="fixed left-3 top-1/2 -translate-y-1/2 z-[90] hidden lg:block"
      >
        <nav className="group/sidenav glass-panel flex w-[42px] hover:w-[158px] 2xl:w-[158px] flex-col gap-1 rounded-[22px] p-1.5 transition-all duration-300 overflow-hidden">
          {OUTREACH_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`flex w-full items-center gap-2.5 rounded-full px-2 py-1.5 text-left transition-all duration-200 overflow-hidden ${
                  isActive
                    ? "bg-white/12 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)]"
                    : "text-white/60 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span
                  className="flex h-3.5 w-3.5 flex-shrink-0 items-center justify-center text-[10px] font-bold font-mono"
                  style={{ color: isActive ? item.accent : undefined }}
                >
                  {item.num}
                </span>
                <span className="whitespace-nowrap text-[11px] font-semibold tracking-wide opacity-0 transition-opacity duration-200 group-hover/sidenav:opacity-100 2xl:opacity-100">
                  {item.label}
                </span>
                {isActive && (
                  <span
                    className="ml-auto h-1.5 w-1.5 flex-shrink-0 rounded-full opacity-0 group-hover/sidenav:opacity-100 2xl:opacity-100"
                    style={{ backgroundColor: item.accent }}
                  />
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile / Tablet Compact Top Sticky Jump Strip */}
      <div className="sticky top-[62px] z-[85] lg:hidden px-3 pt-1.5 pointer-events-none">
        <div className="glass-pill pointer-events-auto mx-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-full px-2 py-1 no-scrollbar">
          {OUTREACH_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`flex-shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-[#FFBA24] text-black shadow-sm"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {item.num} · {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
