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
import { AcehMandalaCorner, NusantaraMandala } from "@/components/NusantaraOrnaments";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
  const rotateX = useTransform(springY, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-10deg", "10deg"]);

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
      className="hero-bg relative min-h-[100svh] flex flex-col justify-center pt-20 pb-14 sm:pt-24 sm:pb-20 overflow-hidden"
    >
      {/* Aceh Mandala / Flower Corner Ornaments */}
      <AcehMandalaCorner className="absolute -top-14 -left-14 w-44 h-44 sm:w-56 sm:h-56" />
      <AcehMandalaCorner className="absolute -top-14 -right-14 w-44 h-44 sm:w-56 sm:h-56" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Logo Showcase — Top on Mobile (order-1), Right on Desktop (lg:order-2) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
            className="order-1 lg:order-2 lg:col-span-5 flex justify-center"
          >
            <div
              ref={logoContainerRef}
              onMouseMove={handleLogoMove}
              onMouseLeave={handleLogoLeave}
              style={{ perspective: 900 }}
              className="relative w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 flex items-center justify-center"
            >
              {/* Rotating Nusantara Mandala — behind logo */}
              <NusantaraMandala />

              {/* Ambient Glow: Hijau Zamrud & Emas Kunyit */}
              <div
                className="pointer-events-none absolute -inset-2 rounded-full blur-[55px] opacity-55"
                style={{
                  background:
                    "radial-gradient(circle, rgba(40,115,75,0.75) 0%, rgba(233,184,63,0.35) 55%, transparent 75%)",
                }}
              />

              {/* Floating Logo */}
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }}
                animate={{ y: [0, -8, 0] }}
                transition={{
                  y: { repeat: Infinity, duration: 5, ease: "easeInOut" },
                }}
                className="relative z-10 w-44 h-44 sm:w-64 sm:h-64 lg:w-80 lg:h-80 mx-auto flex items-center justify-center cursor-pointer"
              >
                <img
                  src="/images/logo-pascal-xv-2.png"
                  alt="Logo Resmi PASCAL XV"
                  className="w-full h-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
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
            {/* Theme Micro-Badge (Desktop / Tablet) */}
            <motion.div variants={item} className="hidden sm:inline-block mb-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#163D29] border border-[#28734B]/60 text-[#F0DFC0] text-xs font-semibold tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E9B83F]" />
                <span>Nusantara Vibrant Heritage</span>
              </div>
            </motion.div>

            {/* Bold Geometric Title */}
            <motion.h1
              variants={item}
              className="font-display text-4xl sm:text-6xl lg:text-[72px] font-extrabold tracking-tight leading-[1.05] mb-2 sm:mb-3 text-[#F0DFC0]"
            >
              PASCAL <span className="text-[#E9B83F]">XV</span>
            </motion.h1>

            {/* Compact 1-Line Subtitle */}
            <motion.p
              variants={item}
              className="text-xs sm:text-base font-semibold text-[#F0DFC0]/90 mb-5 md:mb-3"
            >
              SMAN 10 Fajar Harapan • Aceh &amp; Nasional
            </motion.p>

            {/* Long Description — Hidden on Mobile to keep first screen clean */}
            <motion.p
              variants={item}
              className="hidden md:block text-base text-[#F0DFC0]/75 leading-relaxed max-w-xl mb-8"
            >
              Kompetisi pelajar tingkat SMP/MTs dan SMA/MA/SMK sederajat
              se-Provinsi Aceh &amp; Nasional. Mempertemukan talenta sains, seni
              budaya Nusantara, bahasa, dan nilai keagamaan.
            </motion.p>

            {/* 2 CTA Buttons Side-by-Side 1 Row on Mobile */}
            <motion.div
              variants={item}
              className="grid grid-cols-2 gap-3 sm:flex sm:flex-row sm:items-center sm:justify-center lg:justify-start mb-6 sm:mb-10"
            >
              <motion.a
                href="#cabang-lomba"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group relative inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#C9362B] to-[#EB7628] text-white font-bold text-xs sm:text-base shadow-[0_8px_28px_rgba(201,54,43,0.45)] overflow-hidden transition-all"
              >
                <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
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
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-7 py-3.5 rounded-2xl bg-[#1A1614] hover:bg-[#241E1B] text-[#F0DFC0] border border-white/15 font-semibold text-xs sm:text-base transition-all"
              >
                <Download className="w-4 h-4 text-[#E9B83F] shrink-0" />
                <span>Unduh Juknis</span>
              </motion.a>
            </motion.div>

            {/* 3-Column Compact Bento Stats */}
            <motion.div
              variants={container}
              className="grid grid-cols-3 gap-2 sm:gap-3.5 max-w-xl mx-auto lg:mx-0"
            >
              <motion.div
                variants={item}
                className="relative overflow-hidden rounded-2xl p-3 sm:p-4 bg-[#163D29] border border-[#E9B83F]/25 text-center lg:text-left shadow-[0_0_20px_rgba(40,115,75,0.22)]"
              >
                <div className="pointer-events-none absolute inset-0 bg-batik-micro opacity-40" />
                <p className="relative font-display text-xl sm:text-2xl font-extrabold text-[#E9B83F] leading-none">
                  {DAFTAR_LOMBA.length}
                </p>
                <p className="relative text-[10px] sm:text-xs font-medium text-[#F0DFC0]/85 mt-1.5">
                  Cabang Lomba
                </p>
              </motion.div>

              <motion.div
                variants={item}
                className="relative overflow-hidden rounded-2xl p-3 sm:p-4 bg-[#4A1F1A] border border-[#E9B83F]/25 text-center lg:text-left shadow-[0_0_20px_rgba(141,63,53,0.22)]"
              >
                <div className="pointer-events-none absolute inset-0 bg-batik-micro opacity-40" />
                <p className="relative font-display text-xl sm:text-2xl font-extrabold text-[#E9B83F] leading-none">
                  Aceh+
                </p>
                <p className="relative text-[10px] sm:text-xs font-medium text-[#F0DFC0]/85 mt-1.5">
                  Aceh &amp; Nasional
                </p>
              </motion.div>

              <motion.div
                variants={item}
                className="relative overflow-hidden rounded-2xl p-3 sm:p-4 bg-[#163D29] border border-[#E9B83F]/25 text-center lg:text-left shadow-[0_0_20px_rgba(40,115,75,0.22)]"
              >
                <div className="pointer-events-none absolute inset-0 bg-batik-micro opacity-40" />
                <p className="relative font-display text-xl sm:text-2xl font-extrabold text-[#E9B83F] leading-none">
                  Feb &apos;27
                </p>
                <p className="relative text-[10px] sm:text-xs font-medium text-[#F0DFC0]/85 mt-1.5">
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
