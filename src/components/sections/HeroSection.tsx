"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { JUKNIS_UTAMA_URL, DAFTAR_LOMBA } from "@/data/lomba";
import { AcehMandalaCorner, NusantaraMandala } from "@/components/ui/NusantaraOrnaments";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SHOW_JUKNIS_HERO: boolean = false;

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

export default function HeroSection() {
  const logoContainerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 18 });
  const rotateX = useTransform(springY, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-8deg", "8deg"]);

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
      className="hero-bg relative min-h-[100svh] flex flex-col justify-center pt-16 pb-14 sm:pt-20 sm:pb-20 overflow-hidden"
    >
      {/* Subtle Heritage Corner Ornaments */}
      <AcehMandalaCorner className="absolute -top-14 -left-14 w-44 h-44 sm:w-56 sm:h-56" />
      <AcehMandalaCorner className="absolute -top-14 -right-14 w-44 h-44 sm:w-56 sm:h-56" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Dominant Logo Showcase — Top on Mobile (order-1), Right on Desktop (lg:order-2) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
            className="order-1 lg:order-2 lg:col-span-5 flex justify-center"
          >
            <div
              ref={logoContainerRef}
              onMouseMove={handleLogoMove}
              onMouseLeave={handleLogoLeave}
              style={{ perspective: 950 }}
              className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[440px] lg:h-[440px] max-w-full flex items-center justify-center"
            >
              {/* Rotating Nusantara Mandala — behind logo */}
              <NusantaraMandala />

              {/* Controlled Warm Backlight: Hijau Zamrud, Merah Sogan & Emas */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full blur-[50px] opacity-50"
                style={{
                  background:
                    "radial-gradient(circle, rgba(233,184,63,0.34) 0%, rgba(141,63,53,0.28) 48%, rgba(40,115,75,0.25) 72%, transparent 100%)",
                }}
              />

              {/* Dominant Floating Logo */}
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }}
                animate={{ y: [0, -8, 0] }}
                transition={{
                  y: { repeat: Infinity, duration: 5.5, ease: "easeInOut" },
                }}
                className="relative z-10 w-64 h-64 sm:w-80 sm:h-80 lg:w-[440px] lg:h-[440px] max-w-full mx-auto flex items-center justify-center cursor-pointer"
              >
                <img
                  src="/images/logo-pascal-xv.png"
                  alt="Logo Resmi PASCAL XV — Wonderful Indonesia - Cultural"
                  className="w-full h-full object-contain drop-shadow-[0_22px_40px_rgba(0,0,0,0.78)]"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Text & CTAs — Below Logo on Mobile (order-2), Left on Desktop (lg:order-1) */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="order-2 lg:order-1 lg:col-span-7 text-center lg:text-left"
          >
            {/* Theme Badge */}
            <motion.div variants={item} className="inline-block mb-3 sm:mb-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#163D29]/85 border border-[#E9B83F]/30 text-[#F0DFC0] text-xs font-semibold tracking-wide shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E9B83F]" />
                <span>Wonderful Indonesia - Cultural</span>
              </div>
            </motion.div>

            {/* Monumental Ornate Gold Wordmark */}
            <motion.h1
              variants={item}
              className="py-1 mb-3 sm:mb-4 flex justify-center lg:justify-start"
            >
              <span className="sr-only">PASCAL XV</span>
              <img
                src="/images/wordmark-pascal-xv.png"
                alt="PASCAL XV"
                width={1002}
                height={186}
                className="w-[290px] sm:w-[420px] lg:w-[560px] max-w-full h-auto object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.85)]"
              />
            </motion.h1>

            {/* School & Scope Subtitle */}
            <motion.p
              variants={item}
              className="text-sm sm:text-lg font-semibold text-[#F0DFC0]/95 mb-4 sm:mb-3"
            >
              SMAN 10 Fajar Harapan • Aceh &amp; Nasional
            </motion.p>

            {/* Concise Description */}
            <motion.p
              variants={item}
              className="text-xs sm:text-base text-[#F0DFC0]/80 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-6 sm:mb-8"
            >
              Ajang kompetisi bergengsi bagi pelajar tingkat SMP/MTs,
              SMA/MA/SMK sederajat, serta kategori Umum. Mempertemukan talenta
              sains, seni budaya Nusantara, bahasa, dan keagamaan.
            </motion.p>

            {/* Primary & Secondary CTA Buttons */}
            <motion.div
              variants={item}
              className={`${
                SHOW_JUKNIS_HERO
                  ? "grid grid-cols-2 gap-3"
                  : "flex justify-center"
              } sm:flex sm:flex-row sm:items-center sm:justify-center lg:justify-start mb-7 sm:mb-10`}
            >
              <motion.a
                href="#cabang-lomba"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[48px] px-6 sm:px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#C9362B] to-[#B02A20] hover:from-[#D63D32] hover:to-[#C9362B] text-white border border-[#E9B83F]/25 font-bold text-xs sm:text-base shadow-[0_10px_28px_rgba(0,0,0,0.45)] overflow-hidden transition-all"
              >
                <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
                  <span className="absolute inset-y-0 w-16 -left-16 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] group-hover:translate-x-[600%] transition-transform duration-700 ease-in-out" />
                </span>
                <span>Daftar Sekarang</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </motion.a>

              {SHOW_JUKNIS_HERO && (
                <motion.a
                  href={JUKNIS_UTAMA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[48px] px-4 sm:px-7 py-3.5 rounded-2xl bg-[#0D2217]/90 hover:bg-[#143322] text-[#F0DFC0] border border-[#E9B83F]/25 font-semibold text-xs sm:text-base shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all"
                >
                  <Download className="w-4 h-4 text-[#E9B83F] shrink-0" />
                  <span>Unduh Juknis</span>
                </motion.a>
              )}
            </motion.div>

            {/* 3-Column Bento Key Facts */}
            <motion.div
              variants={container}
              className="grid grid-cols-3 gap-2.5 sm:gap-3.5 max-w-2xl mx-auto lg:mx-0"
            >
              <motion.div
                variants={item}
                className="relative overflow-hidden rounded-2xl p-3 sm:p-4 bg-[#123121]/85 border border-[#E9B83F]/25 text-center lg:text-left"
              >
                <div className="pointer-events-none absolute inset-0 bg-batik-micro opacity-30" />
                <p className="relative font-display text-xl sm:text-2xl font-extrabold text-[#E9B83F] leading-none">
                  {DAFTAR_LOMBA.length}
                </p>
                <p className="relative text-[11px] sm:text-xs font-medium text-[#F0DFC0]/85 mt-1.5">
                  Cabang Lomba
                </p>
              </motion.div>

              <motion.div
                variants={item}
                className="relative overflow-hidden rounded-2xl p-3 sm:p-4 bg-[#381713]/85 border border-[#E9B83F]/25 text-center lg:text-left"
              >
                <div className="pointer-events-none absolute inset-0 bg-batik-micro opacity-30" />
                <p className="relative font-display text-xl sm:text-2xl font-extrabold text-[#E9B83F] leading-none">
                  4 Kategori
                </p>
                <p className="relative text-[11px] sm:text-xs font-medium text-[#F0DFC0]/85 mt-1.5">
                  SMP · SMA · Gabungan · Umum
                </p>
              </motion.div>

              <motion.div
                variants={item}
                className="relative overflow-hidden rounded-2xl p-3 sm:p-4 bg-[#123121]/85 border border-[#E9B83F]/25 text-center lg:text-left"
              >
                <div className="pointer-events-none absolute inset-0 bg-batik-micro opacity-30" />
                <p className="relative font-display text-xs sm:text-base lg:text-[17px] font-extrabold tracking-tight text-[#E9B83F] leading-snug">
                  <span className="whitespace-nowrap">21-25</span> Januari 2027
                </p>
                <p className="relative text-[11px] sm:text-xs font-medium text-[#F0DFC0]/85 mt-1.5">
                  Pelaksanaan
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
