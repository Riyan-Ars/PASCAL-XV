"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  ArrowUpRight,
  Home,
  Trophy,
  Calendar,
  HelpCircle,
  Flame,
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
  const isClickScrollingRef = useRef(false);
  const clickTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12);

        if (!isClickScrollingRef.current) {
          const nearBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 80;

          if (nearBottom) {
            setActiveHash("#faq");
          } else if (window.scrollY < 80) {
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

    const mediaQuery = window.matchMedia("(display-mode: standalone)");
    const syncStandalone = () => {
      if (mediaQuery.matches) setIsInstalled(true);
    };
    const initRaf = requestAnimationFrame(syncStandalone);
    mediaQuery.addEventListener("change", syncStandalone);

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(initRaf);
      mediaQuery.removeEventListener("change", syncStandalone);
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
      window.removeEventListener("scroll", handleScroll);
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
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
      {/* Top Header: Floating Glass Pill on both mobile & desktop */}
      <div className="sticky top-3 z-40 px-4 sm:px-6 lg:px-8 pointer-events-none">
        <header
          className={`pointer-events-auto max-w-6xl mx-auto rounded-full bg-[#162318]/90 backdrop-blur-xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.45)] px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between transition-all duration-300 ${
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
          <nav className="hidden md:flex items-center gap-1">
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
            {/* Minimal transparent Install App button on mobile & desktop when prompt ready */}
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

            {/* Mobile status pill (inspired by reference top-right pill) */}
            <a
              href="#timeline"
              onClick={(e) => handleNavClick(e, "#timeline")}
              className="md:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] border border-[#E9B83F]/25 text-[11px] font-semibold text-[#F0DFC0]"
            >
              <Flame className="w-3.5 h-3.5 text-[#EB7628]" />
              <span>Fase</span>
              <span className="text-[#E9B83F] font-bold">01</span>
            </a>

            {/* Desktop-only Daftar CTA */}
            <a
              href="#cabang-lomba"
              onClick={(e) => handleNavClick(e, "#cabang-lomba")}
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#C9362B] to-[#EB7628] text-white text-xs sm:text-sm font-bold shadow-[0_0_20px_rgba(201,54,43,0.4)] transition-all hover:scale-[1.03]"
            >
              <span>Daftar</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </header>
      </div>

      {/* Native-Style Floating Bottom Dock Navigation (Mobile Only) */}
      <nav
        aria-label="Navigasi Bawah"
        className="md:hidden fixed bottom-4 left-4 right-4 z-40 rounded-[26px] bg-[#162318]/90 backdrop-blur-2xl border border-[#E9B83F]/20 shadow-[0_18px_46px_rgba(0,0,0,0.75)] px-2 py-2 flex items-center justify-around"
      >
        {NAV_LINKS.map((link) => {
          const Icon = link.icon;
          const isActive = activeHash === link.href;
          return (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`relative flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-full text-[11px] font-bold transition-colors duration-200 ${
                isActive ? "text-white" : "text-[#F0DFC0]/55"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobileDockActive"
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 26,
                    mass: 0.75,
                  }}
                  className="absolute inset-0 rounded-full bg-gradient-to-b from-[#28734B] to-[#163D29] border border-[#E9B83F]/40 shadow-[0_0_22px_rgba(40,115,75,0.6)]"
                />
              )}
              <Icon
                className={`relative z-10 w-4 h-4 transition-colors duration-200 ${
                  isActive ? "text-[#E9B83F]" : "text-[#F0DFC0]/60"
                }`}
              />
              <span className="relative z-10">
                {link.label === "Cabang Lomba" ? "Lomba" : link.label}
              </span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
