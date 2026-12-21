"use client";

import React, { useEffect, useRef, useState } from "react";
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
 * Collapsed-by-default jump navigator for /outreach/ on all viewports.
 * Anchored to the bottom-right corner (opposite OroMascot on bottom-left) so it
 * never overlaps page content or Oro; expands into a compact drawer on toggle.
 */
export default function OutreachSideNav({
  activeId: controlledActiveId,
  onOpenModal: _onOpenModal,
}: OutreachSideNavProps) {
  const [fallbackActiveId, setFallbackActiveId] = useState<string>("learnfirst");
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown, { passive: true });
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isOpen]);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const activeItem =
    OUTREACH_ITEMS.find((item) => item.id === activeId) ?? OUTREACH_ITEMS[0];

  return (
    <div
      ref={containerRef}
      className="fixed bottom-16 right-3 sm:bottom-[4.75rem] sm:right-4 z-[90] flex flex-col items-end gap-2 pointer-events-none"
    >
      {isOpen && (
        <nav
          id="outreach-jump-drawer"
          aria-label="Outreach initiatives navigation"
          className="glass-chrome pointer-events-auto flex w-[212px] max-w-[calc(100vw-1.5rem)] flex-col gap-1 rounded-[22px] p-1.5 shadow-2xl animate-pop-in"
        >
          <div className="flex items-center justify-between px-2.5 pt-1 pb-1.5 border-b border-white/10">
            <span className="subhead-sc text-[11px] font-semibold text-white/75">
              Initiatives
            </span>
            <span className="font-num text-[11px] font-semibold text-white/55">
              {activeItem.num} / 05
            </span>
          </div>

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
                className={`flex w-full items-center gap-2.5 rounded-full border px-2.5 py-1.5 font-sans text-left text-[11px] font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24] ${
                  isActive
                    ? "text-white"
                    : "border-transparent text-white/75 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span
                  className="font-num flex h-4 w-4 flex-shrink-0 items-center justify-center font-bold text-[11px]"
                  style={isActive ? { color: "var(--or-text)" } : undefined}
                >
                  {item.num}
                </span>
                <span className="tracking-[0.03em] truncate">{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="ml-auto h-1.5 w-1.5 flex-shrink-0 rounded-full"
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
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="outreach-jump-drawer"
        aria-label={isOpen ? "Close initiatives menu" : "Open initiatives menu"}
        className="glass-chrome pointer-events-auto inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-sans text-xs font-semibold text-white whitespace-nowrap transition-all duration-200 hover:border-[rgba(var(--or-p-rgb),0.6)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
      >
        <span
          aria-hidden="true"
          className="h-2 w-2 flex-shrink-0 rounded-full"
          style={{
            backgroundColor: "var(--or-p)",
            boxShadow: "0 0 8px rgba(var(--or-p-rgb), 0.85)",
          }}
        />
        <span className="font-num text-[11px] font-bold" style={{ color: "var(--or-text)" }}>
          {activeItem.num}
        </span>
        <span className="subhead-sc text-[11px] font-semibold tracking-[0.12em] text-white/90">
          Menu
        </span>
        <svg
          className={`h-3.5 w-3.5 flex-shrink-0 text-white/75 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.2}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}
