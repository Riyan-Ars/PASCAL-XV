"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

interface SplashScreenProps {
  onFinished: () => void;
}

interface Point2D {
  x: number;
  y: number;
}

// Cubic Bezier flight curve from bottom-left to top-right inside 1200x800 viewBox
const P0: Point2D = { x: -140, y: 690 };
const P1: Point2D = { x: 280, y: 635 };
const P2: Point2D = { x: 560, y: 235 };
const P3: Point2D = { x: 1340, y: 95 };

function evalBezier(t: number): { x: number; y: number; angle: number } {
  const u = 1 - t;
  const x =
    u * u * u * P0.x +
    3 * u * u * t * P1.x +
    3 * u * t * t * P2.x +
    t * t * t * P3.x;
  const y =
    u * u * u * P0.y +
    3 * u * u * t * P1.y +
    3 * u * t * t * P2.y +
    t * t * t * P3.y;

  const dx =
    3 * u * u * (P1.x - P0.x) +
    6 * u * t * (P2.x - P1.x) +
    3 * t * t * (P3.x - P2.x);
  const dy =
    3 * u * u * (P1.y - P0.y) +
    6 * u * t * (P2.y - P1.y) +
    3 * t * t * (P3.y - P2.y);

  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  return { x, y, angle };
}

// Parang & Kawung ornamental stroke paths
const PARANG_LEFT_PATHS = [
  "M 36 740 C 78 688, 92 650, 144 612 C 186 580, 200 540, 252 504",
  "M 36 688 C 78 636, 92 598, 144 560 C 186 528, 200 488, 252 452",
  "M 88 740 C 130 688, 144 650, 196 612 C 238 580, 252 540, 304 504",
];

const PARANG_RIGHT_PATHS = [
  "M 948 296 C 1000 260, 1014 220, 1056 188 C 1108 150, 1122 112, 1164 60",
  "M 948 348 C 1000 312, 1014 272, 1056 240 C 1108 202, 1122 164, 1164 112",
  "M 896 296 C 948 260, 962 220, 1004 188 C 1056 150, 1070 112, 1112 60",
];

export default function SplashScreen({ onFinished }: SplashScreenProps) {
  const [exit, setExit] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const onFinishedRef = useRef(onFinished);

  useEffect(() => {
    onFinishedRef.current = onFinished;
  }, [onFinished]);

  // Precompute smooth flight keyframes & sparkle motes along the curved flight path
  const flightFrames = useMemo(() => {
    const steps = 28;
    const xs: number[] = [];
    const ys: number[] = [];
    const angles: number[] = [];
    for (let i = 0; i <= steps; i++) {
      const pt = evalBezier(i / steps);
      xs.push(pt.x);
      ys.push(pt.y);
      angles.push(pt.angle);
    }
    return { xs, ys, angles };
  }, []);

  const trailSparkles = useMemo(() => {
    const samples = [0.14, 0.22, 0.3, 0.38, 0.46, 0.54, 0.62, 0.7, 0.78, 0.86];
    return samples.map((t, idx) => {
      const pt = evalBezier(t);
      const offsetY = (idx % 2 === 0 ? -1 : 1) * (8 + (idx % 3) * 6);
      const offsetX = (idx % 3 === 0 ? -1 : 1) * 7;
      return {
        id: idx,
        x: pt.x + offsetX,
        y: pt.y + offsetY,
        r: idx % 3 === 0 ? 3.2 : 2.1,
        delay: 0.25 + t * 1.55,
      };
    });
  }, []);

  useEffect(() => {
    const totalMs = prefersReducedMotion ? 1200 : 3000;

    const exitTimer = setTimeout(() => {
      setExit(true);
    }, totalMs);

    const doneTimer = setTimeout(() => {
      onFinishedRef.current();
    }, totalMs + 650);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [prefersReducedMotion]);

  const flightPathD = `M ${P0.x} ${P0.y} C ${P1.x} ${P1.y}, ${P2.x} ${P2.y}, ${P3.x} ${P3.y}`;
  const secondaryPlumePathD = `M ${P0.x} ${P0.y + 18} C ${P1.x + 15} ${P1.y + 22}, ${P2.x + 12} ${P2.y + 18}, ${P3.x} ${P3.y + 14}`;

  return (
    <AnimatePresence>
      {!exit && (
        <motion.div
          key="pascal-xv-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden select-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 65% at 50% 45%, #133523 0%, #0E291B 48%, #2B110E 100%)",
          }}
        >
          {/* Ambient vignette for high contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 35%, rgba(8, 15, 11, 0.72) 100%)",
            }}
          />

          {/* Full-screen SVG Canvas: Batik stroke-dashoffset drawing + Cenderawasih motion path */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 w-full h-full"
          >
            <defs>
              <linearGradient id="splashGoldGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9A6B16" stopOpacity="0.15" />
                <stop offset="45%" stopColor="#E9B83F" stopOpacity="0.85" />
                <stop offset="80%" stopColor="#FFF3A8" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#E9B83F" stopOpacity="0.2" />
              </linearGradient>

              <linearGradient id="cenderawasihBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF6BD" />
                <stop offset="45%" stopColor="#E9B83F" />
                <stop offset="100%" stopColor="#A67114" />
              </linearGradient>

              <filter id="softGoldGlow" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* 1. Batik Kawung Center Crest — drawn slowly via stroke-dashoffset */}
            <g
              transform="translate(600, 355)"
              fill="none"
              stroke="#E9B83F"
              strokeLinecap="round"
            >
              {/* Outer geometric Kawung ring */}
              <motion.circle
                cx="0"
                cy="0"
                r="168"
                strokeWidth="1"
                strokeOpacity="0.26"
                strokeDasharray="1056"
                initial={{ strokeDashoffset: 1056 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 2.1, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* 4 intersecting Kawung petals */}
              {[
                { cx: 0, cy: -74 },
                { cx: 74, cy: 0 },
                { cx: 0, cy: 74 },
                { cx: -74, cy: 0 },
              ].map((petal, i) => (
                <motion.circle
                  key={i}
                  cx={petal.cx}
                  cy={petal.cy}
                  r="74"
                  strokeWidth="1.15"
                  strokeOpacity="0.32"
                  strokeDasharray="465"
                  initial={{ strokeDashoffset: 465 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{
                    duration: 1.9,
                    delay: 0.15 + i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}
              {/* Diagonal Kawung diamond frame */}
              <motion.path
                d="M 0 -196 L 196 0 L 0 196 L -196 0 Z"
                strokeWidth="0.9"
                strokeOpacity="0.2"
                strokeDasharray="1110"
                initial={{ strokeDashoffset: 1110 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 2.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              />
            </g>

            {/* 2. Batik Parang Diagonal Motifs (Bottom-Left & Top-Right) — stroke-dashoffset */}
            <g fill="none" stroke="#E9B83F" strokeWidth="1.25" strokeLinecap="round">
              {PARANG_LEFT_PATHS.map((d, i) => (
                <motion.path
                  key={`pl-${i}`}
                  d={d}
                  strokeOpacity="0.24"
                  strokeDasharray="420"
                  initial={{ strokeDashoffset: 420 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{
                    duration: 1.8,
                    delay: 0.1 + i * 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}
              {PARANG_RIGHT_PATHS.map((d, i) => (
                <motion.path
                  key={`pr-${i}`}
                  d={d}
                  strokeOpacity="0.24"
                  strokeDasharray="420"
                  initial={{ strokeDashoffset: 420 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{
                    duration: 1.8,
                    delay: 0.35 + i * 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}
            </g>

            {/* 3. Golden Shimmer Trail behind the soaring Cenderawasih */}
            {!prefersReducedMotion && (
              <>
                <motion.path
                  d={flightPathD}
                  fill="none"
                  stroke="url(#splashGoldGrad)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  filter="url(#softGoldGlow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{
                    pathLength: [0, 1, 1],
                    opacity: [0, 0.9, 0],
                  }}
                  transition={{
                    duration: 2.45,
                    times: [0, 0.72, 1],
                    ease: [0.25, 0.8, 0.25, 1],
                  }}
                />
                <motion.path
                  d={secondaryPlumePathD}
                  fill="none"
                  stroke="#E9B83F"
                  strokeWidth="1"
                  strokeDasharray="5 8"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{
                    pathLength: [0, 1, 1],
                    opacity: [0, 0.45, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    delay: 0.08,
                    times: [0, 0.72, 1],
                    ease: [0.25, 0.8, 0.25, 1],
                  }}
                />

                {/* Fine Gold Sparkle Motes left along the flight wake */}
                {trailSparkles.map((sp) => (
                  <motion.g key={sp.id} transform={`translate(${sp.x}, ${sp.y})`}>
                    <motion.circle
                      r={sp.r}
                      fill="#FFF3A8"
                      filter="url(#softGoldGlow)"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: [0, 0.95, 0],
                        scale: [0, 1.35, 0.3],
                        y: [0, -14, -24],
                      }}
                      transition={{
                        duration: 1.15,
                        delay: sp.delay,
                        ease: "easeOut",
                      }}
                    />
                  </motion.g>
                ))}

                {/* 4. Golden Vector Burung Cenderawasih Soaring Bottom-Left → Top-Right */}
                <motion.g
                  initial={{
                    x: flightFrames.xs[0],
                    y: flightFrames.ys[0],
                    rotate: flightFrames.angles[0],
                    opacity: 0,
                  }}
                  animate={{
                    x: flightFrames.xs,
                    y: flightFrames.ys,
                    rotate: flightFrames.angles,
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 2.1,
                    delay: 0.12,
                    ease: [0.25, 0.8, 0.25, 1],
                    opacity: {
                      duration: 2.1,
                      delay: 0.12,
                      times: [0, 0.08, 0.88, 1],
                    },
                  }}
                  filter="url(#softGoldGlow)"
                >
                  {/* Bird oriented facing +X (0 deg) so tangent rotation aligns naturally */}
                  <g transform="scale(1.18)">
                    {/* Long flowing Cenderawasih paradise tail ribbons */}
                    <path
                      d="M -22 3 C -58 10, -96 26, -138 14 C -104 20, -64 4, -24 -1 Z"
                      fill="url(#cenderawasihBodyGrad)"
                      opacity="0.92"
                    />
                    <path
                      d="M -20 6 C -54 22, -92 44, -128 38 C -94 36, -58 16, -22 2 Z"
                      fill="#E9B83F"
                      opacity="0.75"
                    />
                    <path
                      d="M -24 0 C -62 -2, -102 6, -146 -4"
                      fill="none"
                      stroke="#FFF3A8"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      opacity="0.85"
                    />

                    {/* Far wing (upper/back) */}
                    <motion.path
                      d="M -4 -4 C -16 -28, -42 -48, -68 -42 C -48 -28, -32 -12, -16 -2 Z"
                      fill="#C89223"
                      animate={{ scaleY: [1, 0.72, 1] }}
                      transition={{ duration: 0.42, repeat: Infinity, ease: "easeInOut" }}
                    />

                    {/* Main near wing (swept golden plumage with feather tips) */}
                    <motion.path
                      d="M 4 -2 C -6 -34, -30 -60, -60 -56 C -46 -42, -38 -30, -48 -26 C -34 -22, -26 -14, -36 -10 C -22 -7, -12 -2, -6 2 Z"
                      fill="url(#cenderawasihBodyGrad)"
                      animate={{ scaleY: [1, 0.65, 1] }}
                      transition={{ duration: 0.42, repeat: Infinity, ease: "easeInOut" }}
                    />

                    {/* Sleek body, arched chest, crown & slender Cenderawasih beak */}
                    <path
                      d="M -26 2 C -14 -7, 6 -9, 22 -4 C 28 -2, 34 -3, 44 1 C 35 2, 29 3, 23 5 C 10 11, -10 10, -26 2 Z"
                      fill="url(#cenderawasihBodyGrad)"
                    />
                    {/* Crown plume */}
                    <path
                      d="M 18 -6 C 10 -13, 0 -14, -8 -11 C 2 -11, 10 -8, 15 -4 Z"
                      fill="#FFF3A8"
                    />
                  </g>
                </motion.g>
              </>
            )}
          </svg>

          {/* Center Emblem & Cinzel Metallic Title Reveal */}
          <div className="relative z-10 flex flex-col items-center text-center px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.85,
                delay: prefersReducedMotion ? 0.1 : 0.72,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative mb-5 flex items-center justify-center"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full blur-2xl opacity-50"
                style={{
                  background:
                    "radial-gradient(circle, rgba(233,184,63,0.32) 0%, rgba(141,63,53,0.18) 55%, transparent 75%)",
                }}
              />
              <img
                src="/images/logo-pascal-xv-final.png"
                alt="Logo Resmi PASCAL XV"
                className="relative w-40 h-40 sm:w-48 sm:h-48 object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.75)]"
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: prefersReducedMotion ? 0.2 : 1.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-cinzel text-4xl sm:text-6xl font-black tracking-[0.1em] bg-gradient-to-b from-[#FFF3A8] via-[#E9B83F] to-[#9A6B16] bg-clip-text text-transparent drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] mb-2"
            >
              PASCAL XV
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: prefersReducedMotion ? 0.3 : 1.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-xs sm:text-sm font-semibold tracking-[0.24em] uppercase text-[#F0DFC0]/85"
            >
              Nusantara Vibrant Heritage
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.6,
                delay: prefersReducedMotion ? 0.35 : 1.48,
              }}
              className="text-[11px] tracking-[0.18em] text-[#E9B83F]/70 mt-1.5"
            >
              SMAN 10 Fajar Harapan · Banda Aceh
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
