"use client";

import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 360);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[99]">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-primary text-black shadow-[0_6px_22px_rgba(190,120,0,0.36)] transition-all duration-200 ease-in-out hover:scale-105 hover:shadow-[0_8px_28px_rgba(210,138,12,0.52)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD876]"
      >
        <span className="mt-1 h-2.5 w-2.5 rotate-45 border-l-2 border-t-2 border-black" />
      </button>
    </div>
  );
}
