"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  ArrowUpRight,
  Home,
  Trophy,
  Calendar,
  HelpCircle,
} from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

const NAV_LINKS = [
  { label: "Beranda", href: "#beranda", icon: Home },
  { label: "Cabang Lomba", href: "#cabang-lomba", icon: Trophy },
  { label: "Timeline", href: "#timeline", icon: Calendar },
  { label: "FAQ", href: "#faq", icon: HelpCircle },
];

export default function Navbar() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [activeHash, setActiveHash] = useState("#beranda");
  const [scrolled, setScrolled] = useState(false);
  // Dynamic Island state: compact → expanded
  const [isExpanded, setIsExpanded] = useState(false);
  const isClickScrollingRef = useRef(false);
  const clickTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const expandTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    // Auto-expand after 1.8s
    expandTimerRef.current = setTimeout(() => setIsExpanded(true), 1800);

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        setScrolled(scrollY > 12);

        // Expand on first scroll > 20px
        if (scrollY > 20) setIsExpanded(true);

        if (!isClickScrollingRef.current) {
          const nearBottom =
            window.innerHeight + scrollY >=
            document.documentElement.scrollHeight - 80;

          if (nearBottom) {
            setActiveHash("#faq");
          } else if (scrollY < 80) {
            setActiveHash("#beranda");
          } else {
            const sections = ["faq", "timeline", "cabang-lomba", "beranda"];
            for (const id of sections) {
              const el = document.getElementById(id);
              if (el) {
                const rect = el.getBoundingClientRect();
                if (rect.top <= 200) {
                  setActiveHash(`#${id}`);
                  break;
                }
              }
            }
          }
        }
        ticking = false;
      });
    };

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(display-mode: standalone)").matches
    ) {
      setIsInstalled(true);
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
      window.removeEventListener("scroll", handleScroll);
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
      if (expandTimerRef.current) clearTimeout(expandTimerRef.current);
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setActiveHash(href);
    isClickScrollingRef.current = true;

    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    clickTimeoutRef.current = setTimeout(() => {
      isClickScrollingRef.current = false;
    }, 750);

    const targetId = href.replace("#", "");
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setDeferredPrompt(null);
    }
  };

  return (
    <>
      {/* ── Top Header ─────────────────────────────────────────────────────── */}

      {/* MOBILE: Dynamic Island morphing pill (< md) */}
      <div className="md:hidden sticky top-3 z-40 flex justify-center px-4 pointer-events-none">
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          onClick={() => !isExpanded && setIsExpanded(true)}
          className={`pointer-events-auto flex items-center bg-[#141416]/90 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.55)] overflow-hidden ${
            isExpanded
              ? "w-[calc(100%-0rem)] max-w-md justify-between px-4 py-2.5 rounded-2xl"
              : "w-fit px-4 py-2 rounded-full justify-center cursor-pointer"
          }`}
          style={{ willChange: "width, border-radius" }}
        >
          {/* Logo + Brand — always visible */}
          <a
            href="#beranda"
            onClick={(e) => handleNavClick(e, "#beranda")}
            className="flex items-center gap-2 shrink-0 focus:outline-none"
          >
            <img
              src="/images/logo-pascal-xv-2.png"
              alt="Logo PASCAL XV"
              className="w-6 h-6 object-contain"
            />
            <span className="font-display text-sm font-extrabold tracking-tight text-[#F0DFC0]">
              PASCAL <span className="text-[#E9B83F]">XV</span>
            </span>
          </a>

          {/* Right side — fades in after expand */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                key="island-right"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.22, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="shrink-0 ml-3"
              >
                {deferredPrompt && !isInstalled ? (
                  /* Install App pill */
                  <button
                    type="button"
                    onClick={handleInstallClick}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#28734B]/20 border border-[#28734B]/40 text-[#4ADE80] text-[11px] font-semibold cursor-pointer hover:bg-[#28734B]/30 transition-colors"
                  >
                    <Download className="w-3 h-3" />
                    Install App
                  </button>
                ) : (
                  /* Live badge */
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#28734B]/15 border border-[#28734B]/30 text-[#4ADE80] text-[11px] font-semibold">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ADE80] opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#4ADE80]" />
                    </span>
                    Live
                  </span>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* DESKTOP: Floating Glass Pill (≥ md) — unchanged */}
      <div className="hidden md:block sticky top-3 z-40 px-4 sm:px-6 lg:px-8 pointer-events-none">
        <header
          className={`pointer-events-auto max-w-6xl mx-auto rounded-full bg-[#1A1614]/85 backdrop-blur-xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.45)] px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between transition-all duration-300 ${
            scrolled ? "border-[#E9B83F]/20" : ""
          }`}
        >
          {/* Brand Logo + Title */}
          <a
            href="#beranda"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <img
              src="/images/logo-pascal-xv-2.png"
              alt="Logo PASCAL XV"
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain group-hover:scale-105 transition-transform"
            />
            <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[#F0DFC0]">
              PASCAL <span className="text-[#E9B83F]">XV</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-4 py-1.5 rounded-full text-xs lg:text-sm font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-[#F0DFC0]/70 hover:text-[#F0DFC0]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 28,
                        mass: 0.8,
                      }}
                      className="absolute inset-0 rounded-full bg-[#28734B] border border-white/15"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {deferredPrompt && !isInstalled && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={handleInstallClick}
                aria-label="Install App"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-transparent hover:bg-white/10 text-[#F0DFC0] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#E9B83F]" />
                <span className="hidden sm:inline">Install App</span>
              </motion.button>
            )}

            {/* Daftar CTA */}
            <a
              href="#cabang-lomba"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#C9362B] to-[#EB7628] text-white text-xs sm:text-sm font-bold shadow-[0_0_20px_rgba(201,54,43,0.4)] transition-all hover:scale-[1.03]"
            >
              <span>Daftar</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </header>
      </div>

      {/* ── Bottom Nav (Mobile Only) ────────────────────────────────────────── */}
      <nav
        aria-label="Navigasi Bawah"
        className="md:hidden fixed bottom-4 left-4 right-4 z-40 rounded-2xl bg-[#1A1614]/80 backdrop-blur-2xl border border-[#E9B83F]/15 shadow-[0_16px_40px_rgba(0,0,0,0.65)] px-2 py-2 flex items-center justify-around"
      >
        {NAV_LINKS.map((link) => {
          const Icon = link.icon;
          const isActive = activeHash === link.href;
          return (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`relative flex flex-col items-center gap-1 px-3 py-1 rounded-xl text-[10px] font-semibold transition-colors duration-200 ${
                isActive ? "text-[#F0DFC0]" : "text-[#F0DFC0]/50"
              }`}
            >
              <Icon
                className={`w-5 h-5 transition-colors duration-200 ${
                  isActive ? "text-[#E9B83F]" : "text-[#F0DFC0]/55"
                }`}
              />
              <span>{link.label === "Cabang Lomba" ? "Lomba" : link.label}</span>
              {isActive && (
                <motion.span
                  layoutId="mobileBottomDot"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 28,
                    mass: 0.8,
                  }}
                  className="w-4 h-[3px] rounded-full bg-[#C9362B] mt-0.5"
                />
              )}
            </a>
          );
        })}
      </nav>
    </>
  );
}
