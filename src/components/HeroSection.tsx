"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  Download,
  ArrowLeftRight,
  Trophy,
  Flame,
  Sparkles,
  Clock,
} from "lucide-react";
import { JUKNIS_UTAMA_URL, DAFTAR_LOMBA } from "@/data/lomba";
import { AcehMandalaCorner, NusantaraMandala } from "@/components/NusantaraOrnaments";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_OUT },
  },
};

const HERO_MILESTONES = [
  { label: "Daftar", num: "01", sub: "Jan", active: true },
  { label: "TM", num: "25", sub: "Jan", active: false },
  { label: "Lomba", num: "01", sub: "Feb", active: false },
  { label: "Final", num: "04", sub: "Feb", active: false },
];

// Target: Opening Ceremony PASCAL XV (1 Feb 2027 08:00 WIB)
const TARGET_EVENT_MS = new Date("2027-02-01T08:00:00+07:00").getTime();

function formatCountdown(ms: number) {
  const diff = Math.max(0, ms);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  const pad = (n: number) => String(n).padStart(2, "0");
  return { days, hours: pad(hours), mins: pad(mins), secs: pad(secs) };
}

export default function HeroSection() {
  const logoContainerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 18 });
  const rotateX = useTransform(springY, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-10deg", "10deg"]);

  const [countdown, setCountdown] = useState<{
    days: number;
    hours: string;
    mins: string;
    secs: string;
  } | null>(null);

  useEffect(() => {
    const update = () => setCountdown(formatCountdown(TARGET_EVENT_MS - Date.now()));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogoMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!logoContainerRef.current) return;
    const rect = logoContainerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLogoLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="beranda"
      className="relative min-h-[100svh] flex flex-col justify-center pt-16 pb-12 sm:pt-20 sm:pb-20 overflow-hidden"
    >
      {/* Aceh Mandala / Flower Corner Ornaments */}
      <AcehMandalaCorner className="absolute -top-14 -left-14 w-44 h-44 sm:w-56 sm:h-56" />
      <AcehMandalaCorner className="absolute -top-14 -right-14 w-44 h-44 sm:w-56 sm:h-56" />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        {/* Top Milestone Pill Strip (Mobile centered, Desktop left-aligned above grid) */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="flex items-center justify-center lg:justify-start gap-2 sm:gap-2.5 mb-5 sm:mb-7"
        >
          {HERO_MILESTONES.map((m) => (
            <a
              key={m.label}
              href="#timeline"
              className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-2xl border transition-all ${
                m.active
                  ? "bg-[#163D29]/90 border-[#E9B83F]/55 shadow-[0_0_20px_rgba(40,115,75,0.4)]"
                  : "bg-white/[0.03] border-white/10 hover:border-white/25"
              }`}
            >
              <span className="text-[10px] font-medium text-[#F0DFC0]/60">
                {m.label}
              </span>
              <div
                className={`mt-1 w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-extrabold tabular-nums ${
                  m.active
                    ? "bg-gradient-to-b from-[#E9B83F] to-[#EB7628] text-[#160E08] shadow-[0_0_12px_rgba(233,184,63,0.55)]"
                    : "bg-white/[0.06] text-[#F0DFC0]/85"
                }`}
              >
                {m.num}
              </div>
              <span className="text-[9px] font-semibold uppercase tracking-wider text-[#F0DFC0]/55 mt-0.5">
                {m.sub}
              </span>
            </a>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Logo Dial Showcase — Top on Mobile (order-1), Right on Desktop (lg:order-2) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="order-1 lg:order-2 lg:col-span-5 flex flex-col items-center"
          >
            <div
              ref={logoContainerRef}
              onMouseMove={handleLogoMove}
              onMouseLeave={handleLogoLeave}
              style={{ perspective: 900 }}
              className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-[370px] lg:h-[370px] flex items-center justify-center"
            >
              {/* Rotating Nusantara Mandala — behind logo */}
              <NusantaraMandala />

              {/* Outer Circular Dial Ring (inspired by native ring gauge) */}
              <svg
                viewBox="0 0 240 240"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full"
              >
                <defs>
                  <linearGradient id="pascalRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#28734B" />
                    <stop offset="50%" stopColor="#E9B83F" />
                    <stop offset="100%" stopColor="#EB7628" />
                  </linearGradient>
                </defs>
                <circle
                  cx="120"
                  cy="120"
                  r="108"
                  fill="none"
                  stroke="rgba(255,255,255,0.07)"
                  strokeWidth="6"
                />
                <circle
                  cx="120"
                  cy="120"
                  r="108"
                  fill="none"
                  stroke="url(#pascalRingGrad)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="480 680"
                  transform="rotate(-110 120 120)"
                  opacity="0.75"
                />
              </svg>

              {/* Ambient Glow: Hijau Zamrud & Emas Kunyit */}
              <div
                className="pointer-events-none absolute inset-4 rounded-full blur-[50px] opacity-55"
                style={{
                  background:
                    "radial-gradient(circle, rgba(40,115,75,0.75) 0%, rgba(233,184,63,0.32) 55%, transparent 75%)",
                }}
              />

              {/* Orbiting Badge Top-Left on Ring */}
              <div className="pointer-events-none absolute left-0 sm:-left-2 top-8 sm:top-12 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#163D29]/95 border border-[#E9B83F]/45 shadow-[0_8px_20px_rgba(0,0,0,0.5)]">
                <Trophy className="w-3.5 h-3.5 text-[#E9B83F]" />
                <span className="text-[10px] sm:text-xs font-bold text-[#F0DFC0]">
                  {DAFTAR_LOMBA.length} Lomba
                </span>
              </div>

              {/* Orbiting Badge Bottom-Right on Ring */}
              <div className="pointer-events-none absolute right-0 sm:-right-2 bottom-8 sm:bottom-12 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#4A1F1A]/95 border border-[#EB7628]/50 shadow-[0_8px_20px_rgba(0,0,0,0.5)]">
                <Flame className="w-3.5 h-3.5 text-[#EB7628]" />
                <span className="text-[10px] sm:text-xs font-bold text-[#F0DFC0]">
                  Aceh &amp; Nas
                </span>
              </div>

              {/* Floating Logo */}
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }}
                animate={{ y: [0, -7, 0] }}
                transition={{
                  y: { repeat: Infinity, duration: 5, ease: "easeInOut" },
                }}
                className="relative z-10 w-40 h-40 sm:w-56 sm:h-56 lg:w-72 lg:h-72 mx-auto flex items-center justify-center cursor-pointer"
              >
                <img
                  src="/images/logo-pascal-xv-2.png"
                  alt="Logo Resmi PASCAL XV"
                  className="w-full h-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.7)]"
                />
              </motion.div>
            </div>

            {/* Live Countdown Pill Directly Under Dial */}
            <div className="mt-2 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bento-surface border border-[#E9B83F]/25">
              <Clock className="w-3.5 h-3.5 text-[#E9B83F]" />
              <span className="text-[11px] text-[#F0DFC0]/70 font-medium">
                Opening:
              </span>
              <span className="font-display text-xs sm:text-sm font-extrabold tracking-wide text-[#E9B83F] tabular-nums">
                {countdown
                  ? `${countdown.days}h : ${countdown.hours}j : ${countdown.mins}m : ${countdown.secs}d`
                  : "1 Feb 2027"}
              </span>
            </div>
          </motion.div>

          {/* Text & Bento Schedule & CTAs — Below Logo on Mobile (order-2), Left on Desktop (lg:order-1) */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="order-2 lg:order-1 lg:col-span-7 text-center lg:text-left"
          >
            {/* Theme Micro-Badge (Desktop / Tablet) */}
            <motion.div variants={item} className="hidden sm:inline-block mb-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#163D29]/90 border border-[#E9B83F]/30 text-[#F0DFC0] text-xs font-semibold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-[#E9B83F]" />
                <span>Nusantara Vibrant Heritage · Edisi ke-15</span>
              </div>
            </motion.div>

            {/* Bold Geometric Title */}
            <motion.h1
              variants={item}
              className="font-display text-4xl sm:text-6xl lg:text-[70px] font-extrabold tracking-tight leading-[1.05] mb-2 sm:mb-3 text-[#F0DFC0]"
            >
              PASCAL <span className="text-[#E9B83F]">XV</span>
            </motion.h1>

            {/* Compact 1-Line Subtitle */}
            <motion.p
              variants={item}
              className="text-xs sm:text-base font-semibold text-[#F0DFC0]/90 mb-4 md:mb-3"
            >
              SMAN 10 Fajar Harapan • Aceh &amp; Nasional
            </motion.p>

            {/* Long Description — Desktop & Tablet */}
            <motion.p
              variants={item}
              className="hidden md:block text-base text-[#F0DFC0]/75 leading-relaxed max-w-xl mb-6"
            >
              Parade of Art, Science, and Religion tingkat SMP/MTs, SMA/MA/SMK,
              dan Umum se-Provinsi Aceh &amp; Nasional. Raih prestasi puncak dan
              Golden Ticket SMAN 10 Fajar Harapan.
            </motion.p>

            {/* Dual Side-by-Side Schedule Connector Card (inspired by Started <-> Goal UI) */}
            <motion.div
              variants={item}
              className="relative grid grid-cols-2 gap-2.5 max-w-xl mx-auto lg:mx-0 mb-4 sm:mb-6"
            >
              <div className="bento-surface rounded-2xl p-3 sm:p-4 border border-white/10 text-left">
                <p className="text-[10px] sm:text-xs font-medium text-[#F0DFC0]/60">
                  Pendaftaran Dibuka
                </p>
                <p className="font-display text-xs sm:text-base font-bold text-[#F0DFC0] mt-0.5">
                  1 – 20 Jan 2027
                </p>
              </div>

              {/* Center Floating Swap/Connector Circle */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#211209] border border-[#E9B83F]/35 flex items-center justify-center shadow-lg"
              >
                <ArrowLeftRight className="w-3.5 h-3.5 text-[#E9B83F]" />
              </div>

              <div className="bento-surface rounded-2xl p-3 sm:p-4 border border-[#E9B83F]/20 text-right sm:text-left pl-5 sm:pl-6">
                <p className="text-[10px] sm:text-xs font-medium text-[#E9B83F]/80">
                  Puncak &amp; Final
                </p>
                <p className="font-display text-xs sm:text-base font-bold text-[#E9B83F] mt-0.5">
                  1 – 5 Feb 2027
                </p>
              </div>
            </motion.div>

            {/* 2 CTA Buttons Side-by-Side 1 Row on Mobile */}
            <motion.div
              variants={item}
              className="grid grid-cols-2 gap-3 sm:flex sm:flex-row sm:items-center sm:justify-center lg:justify-start mb-5 sm:mb-8"
            >
              <motion.a
                href="#cabang-lomba"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group relative inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-7 py-3.5 rounded-full bg-gradient-to-r from-[#C9362B] to-[#EB7628] text-white font-bold text-xs sm:text-base shadow-[0_10px_30px_rgba(201,54,43,0.45)] overflow-hidden transition-all"
              >
                <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
                  <span className="absolute inset-y-0 w-16 -left-16 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg] group-hover:translate-x-[600%] transition-transform duration-700 ease-in-out" />
                </span>
                <span>Daftar Sekarang</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </motion.a>

              <motion.a
                href={JUKNIS_UTAMA_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-7 py-3.5 rounded-full bg-[#211209] hover:bg-[#2b180c] text-[#F0DFC0] border border-white/15 font-semibold text-xs sm:text-base transition-all"
              >
                <Download className="w-4 h-4 text-[#E9B83F] shrink-0" />
                <span>Unduh Juknis</span>
              </motion.a>
            </motion.div>

            {/* 3-Column Compact Bento Quick Stats */}
            <motion.div
              variants={container}
              className="grid grid-cols-3 gap-2 sm:gap-3.5 max-w-xl mx-auto lg:mx-0"
            >
              <motion.div
                variants={item}
                className="relative overflow-hidden rounded-2xl p-3 sm:p-4 bg-[#163D29] border border-[#28734B]/70 text-center lg:text-left shadow-[0_0_20px_rgba(40,115,75,0.22)]"
              >
                <div className="pointer-events-none absolute inset-0 bg-batik-micro opacity-35" />
                <p className="relative font-display text-lg sm:text-2xl font-extrabold text-[#E9B83F] leading-none">
                  {DAFTAR_LOMBA.length}
                </p>
                <p className="relative text-[10px] sm:text-xs font-medium text-[#F0DFC0]/85 mt-1.5">
                  Cabang Lomba
                </p>
              </motion.div>

              <motion.div
                variants={item}
                className="relative overflow-hidden rounded-2xl p-3 sm:p-4 bg-[#4A1F1A] border border-[#8D3F35]/70 text-center lg:text-left shadow-[0_0_20px_rgba(141,63,53,0.22)]"
              >
                <div className="pointer-events-none absolute inset-0 bg-batik-micro opacity-35" />
                <p className="relative font-display text-lg sm:text-2xl font-extrabold text-[#E9B83F] leading-none">
                  Aceh+
                </p>
                <p className="relative text-[10px] sm:text-xs font-medium text-[#F0DFC0]/85 mt-1.5">
                  Aceh &amp; Nasional
                </p>
              </motion.div>

              <motion.div
                variants={item}
                className="relative overflow-hidden rounded-2xl p-3 sm:p-4 bg-[#163D29] border border-[#28734B]/70 text-center lg:text-left shadow-[0_0_20px_rgba(40,115,75,0.22)]"
              >
                <div className="pointer-events-none absolute inset-0 bg-batik-micro opacity-35" />
                <p className="relative font-display text-lg sm:text-2xl font-extrabold text-[#E9B83F] leading-none">
                  Golden
                </p>
                <p className="relative text-[10px] sm:text-xs font-medium text-[#F0DFC0]/85 mt-1.5">
                  Ticket PPDB
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
