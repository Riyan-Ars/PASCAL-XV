"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SplashScreenProps {
  onFinished: () => void;
}

function OrbitParticle({
  angle,
  radius,
  size,
  delay,
  duration,
  color,
}: {
  angle: number;
  radius: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        top: "50%",
        left: "50%",
        marginTop: -size / 2,
        marginLeft: -size / 2,
        boxShadow: `0 0 ${size * 2.5}px ${color}`,
      }}
      animate={{
        x: [
          Math.cos(angle) * radius,
          Math.cos(angle + Math.PI / 2) * radius,
          Math.cos(angle + Math.PI) * radius,
          Math.cos(angle + (3 * Math.PI) / 2) * radius,
          Math.cos(angle + 2 * Math.PI) * radius,
        ],
        y: [
          Math.sin(angle) * radius,
          Math.sin(angle + Math.PI / 2) * radius,
          Math.sin(angle + Math.PI) * radius,
          Math.sin(angle + (3 * Math.PI) / 2) * radius,
          Math.sin(angle + 2 * Math.PI) * radius,
        ],
        opacity: [0.35, 1, 0.35, 1, 0.35],
        scale: [0.85, 1.25, 0.85, 1.25, 0.85],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
}

const PARTICLES = [
  { angle: 0, radius: 108, size: 4, delay: 0, duration: 5.5, color: "#E9B83F" },
  { angle: Math.PI / 3, radius: 108, size: 3, delay: 0.4, duration: 5.5, color: "#EB7628" },
  { angle: (2 * Math.PI) / 3, radius: 108, size: 5, delay: 0.8, duration: 5.5, color: "#E9B83F" },
  { angle: Math.PI, radius: 108, size: 3.5, delay: 1.2, duration: 5.5, color: "#F0DFC0" },
  { angle: (4 * Math.PI) / 3, radius: 108, size: 3, delay: 1.6, duration: 5.5, color: "#EB7628" },
  { angle: (5 * Math.PI) / 3, radius: 108, size: 4.5, delay: 2.0, duration: 5.5, color: "#E9B83F" },
];

export default function SplashScreen({ onFinished }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [exit, setExit] = useState(false);
  const onFinishedRef = useRef(onFinished);

  useEffect(() => {
    onFinishedRef.current = onFinished;
  }, [onFinished]);

  useEffect(() => {
    const startTime = performance.now();
    const totalMs = 2800;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, (elapsed / totalMs) * 100);
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    const exitTimer = setTimeout(() => {
      setExit(true);
    }, totalMs + 350);

    const doneTimer = setTimeout(() => {
      onFinishedRef.current();
    }, totalMs + 950);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {!exit && (
        <motion.div
          key="splash"
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-6%" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden select-none px-6"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, #2B1A12 0%, #1A0F0A 52%, #0F0805 100%)",
          }}
        >
          {/* Subtle ethnic dot pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(circle, #E9B83F 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          {/* Vignette */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.7) 100%)",
            }}
          />

          {/* Center Stack */}
          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Logo + Orbit Container (isolated so rings never overlap text) */}
            <div className="relative w-60 h-60 sm:w-64 sm:h-64 flex items-center justify-center mb-4">
              {/* Outer Rotating Ring */}
              <motion.svg
                viewBox="0 0 240 240"
                className="absolute inset-0 w-full h-full pointer-events-none"
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              >
                <circle
                  cx="120"
                  cy="120"
                  r="112"
                  fill="none"
                  stroke="#E9B83F"
                  strokeWidth="1"
                  strokeDasharray="6 6"
                  opacity="0.35"
                />
                {[0, 90, 180, 270].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const x = 120 + 112 * Math.cos(rad);
                  const y = 120 + 112 * Math.sin(rad);
                  return (
                    <circle key={deg} cx={x} cy={y} r="2.5" fill="#E9B83F" opacity="0.75" />
                  );
                })}
              </motion.svg>

              {/* Inner Counter-Rotating Ring */}
              <motion.svg
                viewBox="0 0 240 240"
                className="absolute inset-0 w-full h-full pointer-events-none"
                animate={{ rotate: -360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              >
                <circle
                  cx="120"
                  cy="120"
                  r="92"
                  fill="none"
                  stroke="#EB7628"
                  strokeWidth="0.75"
                  strokeDasharray="3 7"
                  opacity="0.3"
                />
              </motion.svg>

              {/* Orbit Particles */}
              <div className="absolute inset-0 pointer-events-none">
                {PARTICLES.map((p, i) => (
                  <OrbitParticle key={i} {...p} />
                ))}
              </div>

              {/* Logo */}
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
                className="relative flex items-center justify-center"
              >
                <div
                  className="absolute w-36 h-36 rounded-full blur-2xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(233,184,63,0.35) 0%, transparent 72%)",
                  }}
                />
                <motion.img
                  src="/images/logo-pascal-xv-2.png"
                  alt="PASCAL XV Logo"
                  className="relative w-36 h-36 sm:w-40 sm:h-40 object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)]"
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                />
              </motion.div>
            </div>

            {/* Title (no overflow-hidden so textShadow never clips into a box) */}
            <motion.h1
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl font-extrabold tracking-[0.12em] text-[#F0DFC0] mb-2"
              style={{
                textShadow: "0 0 28px rgba(233,184,63,0.45)",
              }}
            >
              PASCAL <span className="text-[#E9B83F]">XV</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs sm:text-sm font-bold uppercase tracking-[0.28em] text-[#EB7628] mb-1.5"
            >
              Akselerasi Prestasi &amp; Budaya
            </motion.p>

            {/* School Label */}
            <motion.p
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.55, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-[11px] tracking-[0.2em] uppercase text-[#F0DFC0]/55 mb-8"
            >
              SMAN 10 Fajar Harapan · Banda Aceh
            </motion.p>

            {/* Centered Compact Progress Bar */}
            <div className="w-64 sm:w-80">
              <div className="relative w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #C9362B 0%, #EB7628 50%, #E9B83F 100%)",
                    width: `${progress}%`,
                    boxShadow: "0 0 12px rgba(233,184,63,0.7)",
                  }}
                />
              </div>
              <div className="flex justify-between items-center mt-2 text-[10px] font-semibold tracking-[0.2em] text-[#E9B83F]/70">
                <span>MEMUAT</span>
                <span className="tabular-nums">{Math.round(progress)}%</span>
              </div>
            </div>
          </div>

          {/* Branding: powered by Rynars */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: progress > 65 ? 1 : 0 }}
            transition={{ duration: 0.6 }}
            className="absolute bottom-6 left-0 right-0 flex justify-center z-10"
          >
            <p className="text-[11px] tracking-[0.25em] uppercase text-[#F0DFC0]/45">
              powered by{" "}
              <span className="font-bold text-[#E9B83F]/80">Rynars</span>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
