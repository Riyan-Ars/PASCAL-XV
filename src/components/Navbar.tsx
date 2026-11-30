"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight, Download } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

const NAV_LINKS = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#tentang" },
  { label: "Cabang Lomba", href: "#cabang-lomba" },
  { label: "Timeline", href: "#timeline" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

export default function Navbar() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [activeHash, setActiveHash] = useState("#beranda");
  const [menuOpen, setMenuOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const isClickScrollingRef = useRef(false);
  const clickTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // PWA install prompt & active section scroll spy
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    const mediaQuery = window.matchMedia("(display-mode: standalone)");
    const syncStandalone = () => {
      if (mediaQuery.matches) setIsInstalled(true);
    };
    const initRaf = requestAnimationFrame(syncStandalone);
    mediaQuery.addEventListener("change", syncStandalone);

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        if (!isClickScrollingRef.current) {
          const nearBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 80;
          if (nearBottom) {
            setActiveHash("#kontak");
          } else if (window.scrollY < 80) {
            setActiveHash("#beranda");
          } else {
            const sections = [
              "kontak",
              "faq",
              "timeline",
              "cabang-lomba",
              "tentang",
              "beranda",
            ];
            for (const id of sections) {
              const el = document.getElementById(id);
              if (el && el.getBoundingClientRect().top <= 180) {
                setActiveHash(`#${id}`);
                break;
              }
            }
          }
        }
        ticking = false;
      });
    };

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

  // Lock body scroll & trap focus inside mobile menu sheet
  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setActiveHash(href);
    setMenuOpen(false);
    isClickScrollingRef.current = true;

    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    clickTimeoutRef.current = setTimeout(() => {
      isClickScrollingRef.current = false;
    }, 700);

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
      <div
        className="sticky top-0 z-40 px-4 sm:px-6 lg:px-8 pt-3"
        style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
      >
        <header className="max-w-[1200px] mx-auto rounded-full bg-[var(--surface-nav)] backdrop-blur-md border border-[var(--border-zamrud)] px-3.5 sm:px-5 h-16 flex items-center justify-between gap-3">
          {/* Brand Logo + Title */}
          <a
            href="#beranda"
            onClick={(e) => handleNavClick(e, "#beranda")}
            className="flex items-center gap-2.5 min-h-[44px] py-1 focus-visible:rounded-full"
          >
            <img
              src="/images/logo-pascal-xv-2.png"
              alt="Logo PASCAL XV"
              width={36}
              height={36}
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0"
            />
            <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[var(--color-krem)] whitespace-nowrap">
              PASCAL <span className="text-[var(--color-emas)]">XV</span>
            </span>
          </a>

          {/* Desktop Horizontal Menu */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`whitespace-nowrap px-3.5 py-2 rounded-full text-sm font-semibold transition-colors min-h-[44px] inline-flex items-center ${
                    isActive
                      ? "bg-[var(--surface-pill-zamrud)] text-[var(--color-krem)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--color-krem)] hover:bg-white/[0.06]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Actions: Install (optional) + Solid Merah Saga Daftar + Mobile Menu Button */}
          <div className="flex items-center gap-2">
            {deferredPrompt && !isInstalled && (
              <button
                type="button"
                onClick={handleInstallClick}
                aria-label="Pasang aplikasi PASCAL XV"
                className="hidden sm:inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] rounded-full border border-[var(--border-subtle)] text-[var(--color-krem)] text-xs font-semibold hover:border-[var(--color-emas)] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-[var(--color-emas)]" />
                <span className="hidden lg:inline">Pasang</span>
              </button>
            )}

            <a
              href="#cabang-lomba"
              onClick={(e) => handleNavClick(e, "#cabang-lomba")}
              className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-full bg-[var(--color-saga)] hover:bg-[var(--color-saga-hover)] text-[var(--text-on-saga)] text-sm font-bold transition-colors whitespace-nowrap"
            >
              <span>Daftar</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-sheet"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--border-zamrud)] bg-[var(--surface-card)] text-[var(--color-krem)] hover:border-[var(--color-emas)] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </header>
      </div>

      {/* Mobile & Tablet Full-Screen Navigation Sheet */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu Navigasi"
          id="mobile-nav-sheet"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/70"
            onClick={() => {
              setMenuOpen(false);
              menuButtonRef.current?.focus();
            }}
            aria-hidden="true"
          />

          {/* Full-screen Drawer */}
          <div
            ref={drawerRef}
            className="relative z-10 flex flex-col justify-between w-full h-dvh bg-[var(--bg-page)] px-6 py-5 overflow-y-auto"
            style={{
              paddingTop: "max(1.25rem, env(safe-area-inset-top))",
              paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src="/images/logo-pascal-xv-2.png"
                  alt="Logo PASCAL XV"
                  width={36}
                  height={36}
                  className="w-9 h-9 object-contain"
                />
                <span className="font-display text-lg font-extrabold text-[var(--color-krem)]">
                  PASCAL <span className="text-[var(--color-emas)]">XV</span>
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  menuButtonRef.current?.focus();
                }}
                aria-label="Tutup menu navigasi"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--border-zamrud)] bg-[var(--surface-card)] text-[var(--color-krem)] hover:border-[var(--color-jingga)] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Menu Mobile" className="my-auto py-8">
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => {
                  const isActive = activeHash === link.href;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        className={`flex items-center justify-between w-full px-5 py-4 rounded-2xl text-xl font-display font-bold transition-colors min-h-[56px] ${
                          isActive
                            ? "bg-[var(--surface-card)] border border-[var(--border-emas)] text-[var(--color-emas)]"
                            : "text-[var(--color-krem)] hover:bg-[var(--surface-card)]"
                        }`}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-5 h-5 opacity-70" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
              <a
                href="#cabang-lomba"
                onClick={(e) => handleNavClick(e, "#cabang-lomba")}
                className="flex items-center justify-center gap-2 w-full min-h-[48px] px-6 py-3.5 rounded-full bg-[var(--color-saga)] hover:bg-[var(--color-saga-hover)] text-[var(--color-krem)] font-bold text-base transition-colors"
              >
                <span>Daftar Lomba Sekarang</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              {deferredPrompt && !isInstalled && (
                <button
                  type="button"
                  onClick={handleInstallClick}
                  className="flex items-center justify-center gap-2 w-full min-h-[48px] px-6 py-3 rounded-full border border-[var(--border-emas)] text-[var(--color-krem)] font-semibold text-sm cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[var(--color-emas)]" />
                  <span>Pasang Aplikasi PASCAL XV</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
