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

  const [scrolled, setScrolled] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);
  const [overdriveToast, setOverdriveToast] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      setPillStyle({
        left: el.offsetLeft,
        top: el.offsetTop,
        width: el.offsetWidth,
        height: el.offsetHeight,
        opacity: 1,
      });
    } else {
      setPillStyle((p) => ({ ...p, opacity: 0 }));
    }
  }, [isItemActive]);

  // Recalculate pill on pathname change, menu toggle, or resize
  useEffect(() => {
    updatePill();
    const timeoutId = setTimeout(updatePill, 100);
    window.addEventListener("resize", updatePill);

    // Re-measure nav pill accurately when switching tabs or windows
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
          <div className="pointer-events-auto fixed top-20 left-1/2 -translate-x-1/2 z-[100000] glass-panel-strong rounded-full px-5 py-2 text-xs font-semibold tracking-wider text-[#FFBA24] animate-pop-in">
            🐉 772 Dragon Overdrive Activated — Built with pride in Hartsville, SC
          </div>
        )}
        <div
          className={`pointer-events-auto glass-pill mx-auto max-w-[1160px] rounded-full px-3.5 sm:px-5 transition-all duration-500 ${
            scrolled ? "py-1" : "py-1.5"
          }`}
        >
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
                  className="block h-8 sm:h-9 w-auto transition-all duration-300"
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
                    className="absolute right-2 top-1/2 block translate-y-[-50%] rounded-xl px-3 py-[6px] lg:hidden z-50 focus:outline-none focus:ring-2 focus:ring-[#FFBA24]"
                  >
                    <span
                      className={`relative my-1.5 block h-0.5 w-[24px] bg-white transition-all duration-300 ${navbarOpen ? "top-[7px] rotate-45" : ""
                        }`}
                    />
                    <span
                      className={`relative my-1.5 block h-0.5 w-[24px] bg-white transition-all duration-300 ${navbarOpen ? "opacity-0" : ""
                        }`}
                    />
                    <span
                      className={`relative my-1.5 block h-0.5 w-[24px] bg-white transition-all duration-300 ${navbarOpen ? "top-[-8px] -rotate-45" : ""
                        }`}
                    />
                  </button>

                  {/* Navigation — seamless inside outer pill on desktop, glass drawer on mobile */}
                  <nav
                    id="navbarCollapse"
                    className={`navbar mobile-nav-glass absolute right-0 z-40 mt-3 w-[260px] rounded-[24px] px-6 py-4 duration-300 lg:visible lg:static lg:mt-0 lg:w-auto lg:rounded-none lg:border-none lg:bg-transparent lg:p-0 lg:opacity-100 lg:shadow-none ${navbarOpen
                      ? "visibility top-full opacity-100"
                      : "invisible top-[120%] opacity-0"
                      }`}
                  >
                    <ul className="relative block lg:flex lg:space-x-2 xl:space-x-4 lg:h-[40px] lg:items-center z-10">
                      {/* Active Pill (Desktop) */}
                      <div
                        className="hidden lg:block absolute rounded-full transition-all duration-300 ease-out -z-10"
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
                            className="group relative"
                            ref={(el) => {
                              navRefs.current[index] = el;
                            }}
                          >
                            {menuItem.path ? (
                              <Link
                                href={menuItem.path}
                                onClick={() => setNavbarOpen(false)}
                                className={`flex items-center justify-center py-1.5 text-[11px] uppercase tracking-[0.14em] whitespace-nowrap transition-all duration-300 lg:mr-0 lg:inline-flex lg:px-3 xl:px-3.5 lg:py-1.5 rounded-full ${active
                                  ? "text-[#080808] font-bold lg:bg-transparent bg-[#FFBA24] lg:shadow-none shadow-[0_0_20px_rgba(255,186,36,0.4)]"
                                  : "text-white/85 font-medium hover:text-[#FFBA24]"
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
                                  className={`flex cursor-pointer items-center justify-between py-2 text-[11px] uppercase tracking-[0.14em] font-medium whitespace-nowrap transition-all duration-300 group-hover:text-[#FFBA24] lg:mr-0 lg:inline-flex lg:px-4 xl:px-5 lg:py-2 rounded-full ${active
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
                                  className={`submenu mobile-nav-glass relative left-0 top-full rounded-[20px] transition-[top] duration-300 group-hover:opacity-100 lg:invisible lg:absolute lg:top-[110%] lg:block lg:w-[240px] lg:p-4 lg:opacity-0 lg:group-hover:visible lg:group-hover:top-full ${openIndex === index ? "block" : "hidden"
                                    }`}
                                >
                                  {menuItem.submenu!.map((submenuItem, subIndex) => (
                                    <Link
                                      href={submenuItem.path}
                                      key={subIndex}
                                      onClick={() => setNavbarOpen(false)}
                                      className={`block rounded-xl py-2.5 text-xs uppercase tracking-[0.12em] transition-all duration-300 lg:px-3 ${isItemActive(submenuItem.path)
                                        ? "text-[#080808] font-bold bg-[#FFBA24] shadow-[0_0_15px_rgba(255,186,36,0.3)]"
                                        : "text-white/60 font-medium hover:text-[#FFBA24] hover:bg-white/5"
                                        }`}
                                    >
                                      {submenuItem.title}
                                    </Link>
                                  ))}
                                </div>
                              </>
                            )}
                          </li>
                        );
                      })}
                      <li className="mt-3 border-t border-white/10 pt-3 lg:hidden">
                        <Link
                          href="/contact/"
                          onClick={() => setNavbarOpen(false)}
                          className={`flex items-center justify-center py-2 text-[11px] uppercase tracking-[0.14em] rounded-full transition-all duration-300 ${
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
                    className="hidden md:inline-flex items-center rounded-full border border-[#FFBA24]/40 bg-[#FFBA24]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFD876] transition-all duration-300 hover:bg-[#FFBA24] hover:text-[#080808]"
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
