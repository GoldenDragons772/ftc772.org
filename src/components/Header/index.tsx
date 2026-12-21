"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useRef, useCallback } from "react";
import menuData from "./menuData";

const Header = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const navbarToggleHandler = () => {
    setNavbarOpen((prev) => !prev);
  };

  const [logoClicks, setLogoClicks] = useState(0);
  const [overdriveToast, setOverdriveToast] = useState(false);

  const handleLogoClick = () => {
    setNavbarOpen(false);
    const next = logoClicks + 1;
    if (next >= 7) {
      setLogoClicks(0);
      setOverdriveToast(true);
      setTimeout(() => setOverdriveToast(false), 3200);
    } else {
      setLogoClicks(next);
    }
  };

  const [openIndex, setOpenIndex] = useState(-1);
  const handleSubmenu = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  const pathname = usePathname();

  // Normalize path string so trailing slashes or absence thereof never break active tab matching
  const normalize = useCallback((p?: string | null) => {
    if (!p) return "/";
    const trimmed = p.replace(/\/+$/, "");
    return trimmed === "" ? "/" : trimmed;
  }, []);

  const isItemActive = useCallback(
    (itemPath?: string) => {
      if (!itemPath) return false;
      const target = normalize(itemPath);
      const current = normalize(pathname);
      if (target === "/" || current === "/") return target === current;
      return current === target || current.startsWith(`${target}/`);
    },
    [normalize, pathname]
  );

  const [pillStyle, setPillStyle] = useState({ left: 0, top: 0, width: 0, height: 0, opacity: 0 });
  const navRefs = useRef<(HTMLLIElement | null)[]>([]);

  const updatePill = useCallback(() => {
    const activeIndex = menuData.findIndex(
      (item) =>
        isItemActive(item.path) ||
        (item.submenu && item.submenu.some((sub) => isItemActive(sub.path)))
    );

    if (activeIndex !== -1 && navRefs.current[activeIndex]) {
      const el = navRefs.current[activeIndex]!;
      if (el.offsetWidth > 0 && el.offsetHeight > 0) {
        setPillStyle({
          left: el.offsetLeft,
          top: el.offsetTop,
          width: el.offsetWidth,
          height: el.offsetHeight,
          opacity: 1,
        });
        return;
      }
    }
    setPillStyle((p) => ({ ...p, opacity: 0 }));
  }, [isItemActive]);

  // Recalculate pill on pathname change, menu toggle, fonts ready, or resize
  useEffect(() => {
    updatePill();
    const rafId = requestAnimationFrame(updatePill);
    const timeoutId = setTimeout(updatePill, 120);
    window.addEventListener("resize", updatePill, { passive: true });

    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) updatePill();
      });
    }

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        requestAnimationFrame(updatePill);
        setTimeout(updatePill, 100);
      }
    };
    const handleFocus = () => {
      requestAnimationFrame(updatePill);
      setTimeout(updatePill, 100);
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("focus", handleFocus);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timeoutId);
      window.removeEventListener("resize", updatePill);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("focus", handleFocus);
    };
  }, [pathname, navbarOpen, updatePill]);

  // CRITICAL FIX: Automatically close mobile navbar whenever the route changes
  useEffect(() => {
    setNavbarOpen(false);
    setOpenIndex(-1);
  }, [pathname]);

  // Close mobile navbar on click outside or Escape key
  useEffect(() => {
    if (!navbarOpen) return;
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      const navEl = document.getElementById("navbarCollapse");
      const togglerEl = document.getElementById("navbarToggler");
      if (
        navEl &&
        !navEl.contains(e.target as Node) &&
        togglerEl &&
        !togglerEl.contains(e.target as Node)
      ) {
        setNavbarOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setNavbarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside, { passive: true });
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [navbarOpen]);

  return (
    <>
      {/* Mobile backdrop overlay to prevent accidental taps behind open menu */}
      {navbarOpen && (
        <div
          onClick={() => setNavbarOpen(false)}
          className="fixed inset-0 z-[9990] bg-black/70 backdrop-blur-sm lg:hidden transition-opacity duration-300"
          aria-hidden="true"
        />
      )}

      <header className="pointer-events-none fixed left-0 top-0 z-[9999] w-full px-3 sm:px-6 pt-2.5">
        {overdriveToast && (
          <div className="pointer-events-auto fixed top-20 left-1/2 -translate-x-1/2 z-[100000] glass-panel-strong max-w-[calc(100vw-2rem)] rounded-full px-5 py-2 text-center text-xs font-semibold tracking-[0.08em] text-[#FFBA24] animate-pop-in">
            🐉 <span className="font-num">772</span>{" "}
            <span style={{ fontVariantCaps: "all-small-caps" }}>
              Dragon Overdrive Activated — Built with pride in Hartsville, SC
            </span>
          </div>
        )}
        <div className="pointer-events-auto glass-nav mx-auto max-w-[1160px] rounded-full px-3.5 sm:px-5 py-1.5 transition-colors duration-300">
          <div className="relative flex items-center justify-between gap-2">
            {/* Logo */}
            <div className="w-auto flex-shrink-0 pl-1 xl:mr-2">
              <Link
                href="/"
                onClick={handleLogoClick}
                className="flex items-center gap-2 py-0.5"
                suppressHydrationWarning
              >
                <Image
                  src="/images/logo/logo.png"
                  alt="Golden Dragons logo"
                  height={36}
                  width={36}
                  priority
                  loading="eager"
                  className="block h-8 sm:h-9 w-auto"
                  suppressHydrationWarning
                />
              </Link>
            </div>

            <div className="flex w-full items-center justify-end lg:justify-between gap-3">
                <div>
                  {/* Mobile Toggle */}
                  <button
                    onClick={navbarToggleHandler}
                    id="navbarToggler"
                    aria-label="Toggle navigation menu"
                    aria-expanded={navbarOpen}
                    className="absolute right-2 top-1/2 block translate-y-[-50%] rounded-xl px-3 py-[6px] lg:hidden z-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                  >
                    <span
                      className={`relative my-1.5 block h-0.5 w-[24px] bg-white transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${navbarOpen ? "translate-y-[8px] rotate-45" : ""
                        }`}
                    />
                    <span
                      className={`relative my-1.5 block h-0.5 w-[24px] bg-white transition-opacity duration-150 ease-out ${navbarOpen ? "opacity-0" : ""
                        }`}
                    />
                    <span
                      className={`relative my-1.5 block h-0.5 w-[24px] bg-white transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${navbarOpen ? "-translate-y-[8px] -rotate-45" : ""
                        }`}
                    />
                  </button>

                  {/* Navigation — seamless inside outer pill on desktop, shelf-opening glass drawer on mobile */}
                  <nav
                    id="navbarCollapse"
                    data-open={navbarOpen ? "true" : "false"}
                    className="navbar mobile-nav-glass mobile-shelf-drawer absolute right-0 top-full z-40 mt-3 w-[260px] max-w-[calc(100vw-2rem)] rounded-[24px] px-6 py-4 lg:!visible lg:static lg:mt-0 lg:w-auto lg:max-w-none lg:!transform-none lg:!rounded-none lg:!border-0 lg:!bg-transparent lg:p-0 lg:!opacity-100 lg:!shadow-none lg:!pointer-events-auto lg:![backdrop-filter:none] lg:![-webkit-backdrop-filter:none]"
                  >
                    <ul className="relative isolate block lg:flex lg:space-x-1 xl:space-x-3 lg:h-[40px] lg:items-center z-10">
                      {/* Active Pill (Desktop) — z-0 inside isolated ul so it is always visible above nav bg */}
                      <div
                        aria-hidden="true"
                        className="hidden lg:block absolute rounded-full transition-[left,top,width,height,opacity] duration-300 ease-out z-0 pointer-events-none"
                        style={{
                          left: `${pillStyle.left}px`,
                          width: `${pillStyle.width}px`,
                          top: `${pillStyle.top}px`,
                          height: `${pillStyle.height}px`,
                          opacity: pillStyle.opacity,
                          background: "var(--header-active-bg, linear-gradient(135deg, #FFBA24 0%, #FFD876 100%))",
                          boxShadow: "var(--header-active-shadow, 0 4px 20px rgba(255, 186, 36, 0.4))",
                        }}
                      />
                      {menuData.map((menuItem, index) => {
                        const active =
                          isItemActive(menuItem.path) ||
                          (menuItem.submenu && menuItem.submenu.some((sub) => isItemActive(sub.path)));

                        return (
                          <li
                            key={index}
                            className="group relative z-10"
                            ref={(el) => {
                              navRefs.current[index] = el;
                            }}
                          >
                            {menuItem.path ? (
                              <Link
                                href={menuItem.path}
                                onClick={() => setNavbarOpen(false)}
                                aria-current={active ? "page" : undefined}
                                style={{
                                  fontVariantCaps: "all-small-caps",
                                  ...(active && pillStyle.opacity === 0
                                    ? {
                                        background:
                                          "var(--header-active-bg, linear-gradient(135deg, #FFBA24 0%, #FFD876 100%))",
                                        boxShadow:
                                          "var(--header-active-shadow, 0 4px 16px rgba(255, 186, 36, 0.38))",
                                      }
                                    : {}),
                                }}
                                className={`flex items-center justify-center py-1.5 text-[13px] tracking-[0.12em] whitespace-nowrap transition-all duration-200 lg:mr-0 lg:inline-flex lg:px-2.5 xl:px-3.5 lg:py-1.5 rounded-full ${active
                                  ? "text-[#080808] font-bold bg-[#FFBA24] lg:bg-transparent shadow-[0_0_20px_rgba(255,186,36,0.4)] lg:shadow-none"
                                  : "text-white/90 font-medium hover:text-[#FFBA24]"
                                  }`}
                              >
                                {menuItem.title === "Home" ? (
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-label="Home">
                                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                    <polyline points="9 22 9 12 15 12 15 22" />
                                  </svg>
                                ) : (
                                  menuItem.title
                                )}
                              </Link>
                            ) : (
                              <>
                                <p
                                  onClick={() => handleSubmenu(index)}
                                  style={{ fontVariantCaps: "all-small-caps" }}
                                  className={`flex cursor-pointer items-center justify-between py-1.5 text-[13px] tracking-[0.12em] font-medium whitespace-nowrap transition-all duration-300 group-hover:text-[#FFBA24] lg:mr-0 lg:inline-flex lg:px-3 xl:px-4 lg:py-1.5 rounded-full ${active
                                    ? "text-[#080808] font-bold lg:bg-transparent bg-[#FFBA24] lg:shadow-none shadow-[0_0_20px_rgba(255,186,36,0.4)]"
                                    : "text-white/85"
                                    }`}
                                >
                                  {menuItem.title}
                                  <span className="pl-2">
                                    <svg width="20" height="20" viewBox="0 0 25 24">
                                      <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M6.29289 8.8427C6.68342 8.45217 7.31658 8.45217 7.70711 8.8427L12 13.1356L16.2929 8.8427C16.6834 8.45217 17.3166 8.45217 17.7071 8.8427C18.0976 9.23322 18.0976 9.86639 17.7071 10.2569L12 15.964L6.29289 10.2569C5.90237 9.86639 5.90237 9.23322 6.29289 8.8427Z"
                                        fill="currentColor"
                                      />
                                    </svg>
                                  </span>
                                </p>
                                <div
                                  data-open={openIndex === index ? "true" : "false"}
                                  className="submenu submenu-shelf shelf-collapse mobile-nav-glass relative left-0 top-full rounded-[20px] lg:absolute lg:block lg:w-[240px] lg:p-4"
                                >
                                  <div className="shelf-collapse-inner lg:overflow-visible">
                                    <div className="shelf-collapse-content lg:transform-none">
                                      {menuItem.submenu!.map((submenuItem, subIndex) => (
                                        <Link
                                          href={submenuItem.path}
                                          key={subIndex}
                                          onClick={() => setNavbarOpen(false)}
                                          style={{ fontVariantCaps: "all-small-caps" }}
                                          className={`block rounded-xl py-2.5 text-[13px] tracking-[0.1em] transition-all duration-300 lg:px-3 ${isItemActive(submenuItem.path)
                                            ? "text-[#080808] font-bold bg-[#FFBA24] shadow-[0_0_15px_rgba(255,186,36,0.3)]"
                                            : "text-white/60 font-medium hover:text-[#FFBA24] hover:bg-white/5"
                                            }`}
                                        >
                                          {submenuItem.title}
                                        </Link>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </>
                            )}
                          </li>
                        );
                      })}
                      <li className="mt-3 border-t border-white/10 pt-3 md:hidden">
                        <Link
                          href="/contact/"
                          onClick={() => setNavbarOpen(false)}
                          style={{ fontVariantCaps: "all-small-caps" }}
                          className={`flex items-center justify-center py-2 text-[13px] tracking-[0.12em] whitespace-nowrap rounded-full transition-all duration-300 ${
                            isItemActive("/contact/")
                              ? "text-[#080808] font-bold bg-[#FFBA24]"
                              : "text-[#FFD876] font-semibold hover:bg-white/10"
                          }`}
                        >
                          Contact us
                        </Link>
                      </li>
                    </ul>
                  </nav>
                </div>
                <div className="flex items-center justify-end pr-12 lg:pr-0 gap-2.5 flex-shrink-0">
                  <Link
                    href="/contact/"
                    onClick={() => setNavbarOpen(false)}
                    aria-current={isItemActive("/contact/") ? "page" : undefined}
                    style={{ fontVariantCaps: "all-small-caps" }}
                    className={`hidden md:inline-flex items-center whitespace-nowrap flex-shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold tracking-[0.12em] transition-all duration-200 ${
                      isItemActive("/contact/")
                        ? "border-[#FFBA24] bg-[#FFBA24] text-[#080808] font-bold shadow-[0_4px_16px_rgba(255,186,36,0.4)]"
                        : "border-[#FFBA24]/40 bg-[#FFBA24]/10 text-[#FFD876] hover:bg-[#FFBA24] hover:text-[#080808]"
                    }`}
                  >
                    Contact us
                  </Link>
                </div>
              </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
