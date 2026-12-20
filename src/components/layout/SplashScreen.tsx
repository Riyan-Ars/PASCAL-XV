"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
  useReducedMotion,
} from "framer-motion";

interface SplashScreenProps {
  onFinished: () => void;
}

interface Point2D {
  x: number;
  y: number;
}

interface SampledPose {
  s: number; // normalized arc length [0..1]
  x: number;
  y: number;
  angle: number;
}

// Sweeping graceful arc from bottom-left through center-heart to top-right (1200x800 viewBox)
const P0: Point2D = { x: -130, y: 675 };
const P1: Point2D = { x: 290, y: 610 };
const P2: Point2D = { x: 640, y: 230 };
const P3: Point2D = { x: 1330, y: 105 };

function evalRawBezier(t: number): { x: number; y: number; angle: number } {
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

/**
 * Builds an arc-length parameterized lookup table so:
 * 1) Velocity is aerodynamically smooth (no sudden Bezier control-point whip),
 * 2) Bird position matches SVG pathLength 1:1 at every frame (60/120/144fps).
 */
function buildArcLengthLut(segments = 240): SampledPose[] {
  const raw: { x: number; y: number; angle: number; cumDist: number }[] = [];
  let totalDist = 0;
  let prev = evalRawBezier(0);
  raw.push({ ...prev, cumDist: 0 });

  for (let i = 1; i <= segments; i++) {
    const cur = evalRawBezier(i / segments);
    totalDist += Math.hypot(cur.x - prev.x, cur.y - prev.y);
    raw.push({ ...cur, cumDist: totalDist });
    prev = cur;
  }

  return raw.map((pt) => ({
    s: totalDist > 0 ? pt.cumDist / totalDist : 0,
    x: pt.x,
    y: pt.y,
    angle: pt.angle,
  }));
}

function lookupPoseByArc(lut: SampledPose[], sInput: number): SampledPose {
  const s = Math.max(0, Math.min(1, sInput));
  let lo = 0;
  let hi = lut.length - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (lut[mid].s <= s) lo = mid;
    else hi = mid;
  }
  const a = lut[lo];
  const b = lut[hi];
  const span = b.s - a.s;
  const f = span > 1e-6 ? (s - a.s) / span : 0;
  return {
    s,
    x: a.x + (b.x - a.x) * f,
    y: a.y + (b.y - a.y) * f,
    angle: a.angle + (b.angle - a.angle) * f,
  };
}

function SplashCornerMandala({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      className={`pointer-events-none absolute w-44 h-44 sm:w-60 sm:h-60 text-[#E9B83F] ${className}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <motion.circle
        cx="100"
        cy="100"
        r="88"
        strokeWidth="1"
        strokeOpacity="0.2"
        strokeDasharray="553"
        initial={{ strokeDashoffset: 553 }}
        animate={{ strokeDashoffset: 0 }}
        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx="100"
        cy="100"
        r="62"
        strokeWidth="0.9"
        strokeOpacity="0.24"
        strokeDasharray="390"
        initial={{ strokeDashoffset: 390 }}
        animate={{ strokeDashoffset: 0 }}
        transition={{ duration: 2.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
        <g key={deg} transform={`rotate(${deg} 100 100)`}>
          <motion.path
            d="M 100 14 Q 110 36 100 60 Q 90 36 100 14 Z"
            strokeWidth="1"
            strokeOpacity="0.26"
            fill="currentColor"
            fillOpacity="0.04"
            strokeDasharray="110"
            initial={{ strokeDashoffset: 110 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{
              duration: 1.6,
              delay: 0.2 + idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
          <circle
            cx="100"
            cy="9"
            r="1.8"
            fill="currentColor"
            fillOpacity="0.28"
          />
        </g>
      ))}
    </svg>
  );
}

const FLIGHT_DELAY = 0.08;
const FLIGHT_DURATION = 2.45;

export default function SplashScreen({ onFinished }: SplashScreenProps) {
  const [exit, setExit] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const onFinishedRef = useRef(onFinished);

  useEffect(() => {
    onFinishedRef.current = onFinished;
  }, [onFinished]);

  const arcLut = useMemo(() => buildArcLengthLut(240), []);

  // Single 120/144fps continuous motion value driving bird + comet wake in lockstep
  const flightProgress = useMotionValue(0);

  const birdX = useTransform(flightProgress, (s) => lookupPoseByArc(arcLut, s).x);
  const birdY = useTransform(flightProgress, (s) => lookupPoseByArc(arcLut, s).y);
  const birdRotate = useTransform(
    flightProgress,
    (s) => lookupPoseByArc(arcLut, s).angle
  );
  const birdOpacity = useTransform(
    flightProgress,
    [0, 0.07, 0.88, 1],
    [0, 1, 1, 0]
  );
  // Subtle natural perspective scale: slightly larger mid-flight, tapering into the distance
  const birdScale = useTransform(
    flightProgress,
    [0, 0.45, 1],
    [0.92, 1.16, 0.94]
  );

  // Trail length locked 1:1 to bird arc-length position, softly fading out at flight completion
  const trailOpacity = useTransform(
    flightProgress,
    [0, 0.08, 0.78, 1],
    [0, 0.88, 0.72, 0]
  );
  const secondaryTrailOpacity = useTransform(
    flightProgress,
    [0, 0.1, 0.76, 1],
    [0, 0.42, 0.32, 0]
  );

  const trailSparkles = useMemo(() => {
    const samples = [0.14, 0.22, 0.3, 0.38, 0.46, 0.54, 0.62, 0.7, 0.78, 0.85];
    return samples.map((s, idx) => {
      const pt = lookupPoseByArc(arcLut, s);
      const offsetY = (idx % 2 === 0 ? -1 : 1) * (9 + (idx % 3) * 5);
      const offsetX = (idx % 3 === 0 ? -1 : 1) * 6;
      return {
        id: idx,
        x: pt.x + offsetX,
        y: pt.y + offsetY,
        r: idx % 3 === 0 ? 3.0 : 2.0,
        // Timed to bloom right as the bird passes arc position s
        delay: FLIGHT_DELAY + s * FLIGHT_DURATION * 0.92,
      };
    });
  }, [arcLut]);

  useEffect(() => {
    let controls: ReturnType<typeof animate> | undefined;
    if (!prefersReducedMotion) {
      flightProgress.set(0);
      controls = animate(flightProgress, 1, {
        duration: FLIGHT_DURATION,
        delay: FLIGHT_DELAY,
        // Gentle launch, silky mid-air glide, soft horizon exit
        ease: [0.32, 0.08, 0.24, 1],
      });
    }

    const totalMs = prefersReducedMotion ? 1200 : 3200;

    const exitTimer = setTimeout(() => {
      setExit(true);
    }, totalMs);

    const doneTimer = setTimeout(() => {
      onFinishedRef.current();
    }, totalMs + 650);

    return () => {
      controls?.stop();
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [prefersReducedMotion, flightProgress]);

  const flightPathD = `M ${P0.x} ${P0.y} C ${P1.x} ${P1.y}, ${P2.x} ${P2.y}, ${P3.x} ${P3.y}`;
  const secondaryPlumePathD = `M ${P0.x} ${P0.y + 16} C ${P1.x + 14} ${P1.y + 20}, ${P2.x + 12} ${P2.y + 16}, ${P3.x} ${P3.y + 12}`;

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
              "linear-gradient(90deg, #0F301F 0%, #123824 28%, #0E291B 58%, #1B1713 82%, #2B110E 100%)",
          }}
        >
          {/* Ambient vignette for high contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 35%, rgba(6, 14, 10, 0.65) 100%)",
            }}
          />

          {/* Anchored Bungong Jeumpa / Batik Kawung Corner Mandalas */}
          <SplashCornerMandala className="-top-20 -left-20 sm:-top-24 sm:-left-24" />
          <SplashCornerMandala className="-top-20 -right-20 sm:-top-24 sm:-right-24" />
          <SplashCornerMandala className="-bottom-20 -left-20 sm:-bottom-24 sm:-left-24" />
          <SplashCornerMandala className="-bottom-20 -right-20 sm:-bottom-24 sm:-right-24" />

          {/* Full-screen SVG Canvas: Batik stroke-dashoffset drawing + Cenderawasih motion path */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 w-full h-full"
          >
            <defs>
              <linearGradient id="splashGoldGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9A6B16" stopOpacity="0.05" />
                <stop offset="40%" stopColor="#E9B83F" stopOpacity="0.75" />
                <stop offset="85%" stopColor="#FFF3A8" stopOpacity="0.98" />
                <stop offset="100%" stopColor="#FFF6BD" stopOpacity="0.95" />
              </linearGradient>

              <linearGradient id="cenderawasihBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF8C9" />
                <stop offset="45%" stopColor="#E9B83F" />
                <stop offset="100%" stopColor="#A67114" />
              </linearGradient>

              {/* GPU-fast radial aura (replaces expensive per-frame feGaussianBlur SVG filter) */}
              <radialGradient id="birdAuraGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF3A8" stopOpacity="0.34" />
                <stop offset="50%" stopColor="#E9B83F" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#E9B83F" stopOpacity="0" />
              </radialGradient>

              <radialGradient id="sparkleHaloGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF8C9" stopOpacity="1" />
                <stop offset="45%" stopColor="#E9B83F" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#E9B83F" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* 1. Batik Kawung Center Crest — drawn slowly via stroke-dashoffset */}
            <g
              transform="translate(600, 355)"
              fill="none"
              stroke="#E9B83F"
              strokeLinecap="round"
            >
              <motion.circle
                cx="0"
                cy="0"
                r="168"
                strokeWidth="1"
                strokeOpacity="0.26"
                strokeDasharray="1056"
                initial={{ strokeDashoffset: 1056 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
              />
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
                    duration: 2.0,
                    delay: 0.15 + i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}
              <motion.path
                d="M 0 -196 L 196 0 L 0 196 L -196 0 Z"
                strokeWidth="0.9"
                strokeOpacity="0.2"
                strokeDasharray="1110"
                initial={{ strokeDashoffset: 1110 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 2.3, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              />
            </g>

            {/* 2. Lockstep Golden Shimmer Trail + Soaring Cenderawasih */}
            {!prefersReducedMotion && (
              <>
                <motion.path
                  d={flightPathD}
                  fill="none"
                  stroke="url(#splashGoldGrad)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  style={{
                    pathLength: flightProgress,
                    opacity: trailOpacity,
                  }}
                />
                <motion.path
                  d={secondaryPlumePathD}
                  fill="none"
                  stroke="#E9B83F"
                  strokeWidth="1"
                  strokeDasharray="4 9"
                  strokeLinecap="round"
                  style={{
                    pathLength: flightProgress,
                    opacity: secondaryTrailOpacity,
                  }}
                />

                {/* Fine Gold Sparkle Motes blooming smoothly in the bird's wake */}
                {trailSparkles.map((sp) => (
                  <g key={sp.id} transform={`translate(${sp.x}, ${sp.y})`}>
                    <motion.circle
                      r={sp.r * 2.4}
                      fill="url(#sparkleHaloGrad)"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: [0, 0.95, 0],
                        scale: [0.2, 1.3, 0.4],
                        y: [0, -12, -22],
                      }}
                      transition={{
                        duration: 1.2,
                        delay: sp.delay,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </g>
                ))}

                {/* 3. Continuous 120fps GPU-Composited Golden Vector Burung Cenderawasih */}
                <motion.g
                  style={{
                    x: birdX,
                    y: birdY,
                    rotate: birdRotate,
                    scale: birdScale,
                    opacity: birdOpacity,
                  }}
                >
                  {/* Soft GPU vector golden aura around the bird */}
                  <circle cx="-12" cy="-4" r="64" fill="url(#birdAuraGrad)" />

                  {/* Gentle secondary vertical hover breathing */}
                  <motion.g
                    animate={{ y: [-2.5, 2.5, -2.5] }}
                    transition={{
                      duration: 0.68,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    {/* Flowing undulating Cenderawasih paradise tail ribbons — root welded to tail base */}
                    <motion.path
                      fill="url(#cenderawasihBodyGrad)"
                      opacity="0.94"
                      initial={{
                        d: "M -20 3 C -56 8, -96 26, -142 12 C -106 18, -64 3, -23 -1 Z",
                      }}
                      animate={{
                        d: [
                          "M -20 3 C -56 8, -96 26, -142 12 C -106 18, -64 3, -23 -1 Z",
                          "M -20 3 C -56 16, -96 4, -142 22 C -106 2, -64 11, -23 -1 Z",
                          "M -20 3 C -56 8, -96 26, -142 12 C -106 18, -64 3, -23 -1 Z",
                        ],
                      }}
                      transition={{
                        duration: 0.76,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                    <motion.path
                      fill="#E9B83F"
                      opacity="0.78"
                      initial={{
                        d: "M -19 5 C -52 22, -92 42, -132 34 C -96 34, -56 15, -22 1 Z",
                      }}
                      animate={{
                        d: [
                          "M -19 5 C -52 22, -92 42, -132 34 C -96 34, -56 15, -22 1 Z",
                          "M -19 5 C -52 14, -92 28, -132 44 C -96 22, -56 9, -22 1 Z",
                          "M -19 5 C -52 22, -92 42, -132 34 C -96 34, -56 15, -22 1 Z",
                        ],
                      }}
                      transition={{
                        duration: 0.76,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.12,
                      }}
                    />
                    <motion.path
                      fill="none"
                      stroke="#FFF3A8"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      opacity="0.88"
                      initial={{
                        d: "M -22 1 C -62 -4, -104 8, -150 -6",
                      }}
                      animate={{
                        d: [
                          "M -22 1 C -62 -4, -104 8, -150 -6",
                          "M -22 1 C -62 6, -104 -6, -150 6",
                          "M -22 1 C -62 -4, -104 8, -150 -6",
                        ],
                      }}
                      transition={{
                        duration: 0.76,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.06,
                      }}
                    />

                    {/* Far wing — welded inside torso at (4,1)..(-16,2), behind body */}
                    <motion.path
                      fill="#C89223"
                      initial={{
                        d: "M 4 1 C -8 -26, -34 -50, -64 -44 C -46 -28, -30 -12, -16 2 Z",
                      }}
                      animate={{
                        d: [
                          "M 4 1 C -8 -26, -34 -50, -64 -44 C -46 -28, -30 -12, -16 2 Z",
                          "M 4 1 C -6 12, -28 26, -54 20 C -40 12, -26 6, -16 2 Z",
                          "M 4 1 C -8 -26, -34 -50, -64 -44 C -46 -28, -30 -12, -16 2 Z",
                        ],
                      }}
                      transition={{
                        duration: 0.76,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />

                    {/* Sleek body, arched chest, crown & slender Cenderawasih beak */}
                    <path
                      d="M -26 2 C -14 -8, 6 -9, 22 -4 C 28 -2, 34 -3, 44 1 C 35 2, 29 3, 23 5 C 10 11, -10 10, -26 2 Z"
                      fill="url(#cenderawasihBodyGrad)"
                    />
                    <path
                      d="M 18 -6 C 10 -13, 0 -14, -8 -11 C 2 -11, 10 -8, 15 -4 Z"
                      fill="#FFF3A8"
                    />

                    {/* Main near wing — shoulder root welded inside torso at (8,1)..(-14,3) */}
                    <motion.path
                      fill="url(#cenderawasihBodyGrad)"
                      initial={{
                        d: "M 8 1 C -2 -30, -26 -58, -58 -54 C -45 -40, -38 -29, -47 -25 C -34 -20, -27 -12, -35 -8 C -23 -5, -17 -1, -14 3 Z",
                      }}
                      animate={{
                        d: [
                          "M 8 1 C -2 -30, -26 -58, -58 -54 C -45 -40, -38 -29, -47 -25 C -34 -20, -27 -12, -35 -8 C -23 -5, -17 -1, -14 3 Z",
                          "M 8 1 C 2 18, -18 40, -48 36 C -37 25, -31 17, -39 14 C -28 11, -22 7, -29 5 C -20 4, -16 3, -14 3 Z",
                          "M 8 1 C -2 -30, -26 -58, -58 -54 C -45 -40, -38 -29, -47 -25 C -34 -20, -27 -12, -35 -8 C -23 -5, -17 -1, -14 3 Z",
                        ],
                      }}
                      transition={{
                        duration: 0.76,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </motion.g>
                </motion.g>
              </>
            )}
          </svg>

          {/* Center Emblem & Cinzel Metallic Title Reveal */}
          <div className="relative z-10 flex flex-col items-center text-center px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.9,
                delay: prefersReducedMotion ? 0.1 : 0.85,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative mb-5 flex items-center justify-center"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full blur-2xl opacity-50"
                style={{
                  background:
                    "radial-gradient(circle, rgba(233,184,63,0.32) 0%, rgba(40,115,75,0.22) 55%, transparent 75%)",
                }}
              />
              <img
                src="/images/logo-pascal-xv.png"
                alt="Logo Resmi PASCAL XV"
                className="relative w-40 h-40 sm:w-48 sm:h-48 object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.75)]"
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: prefersReducedMotion ? 0.2 : 1.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mb-3 flex justify-center"
            >
              <span className="sr-only">PASCAL XV</span>
              <img
                src="/images/wordmark-pascal-xv.png"
                alt="PASCAL XV"
                width={1002}
                height={186}
                className="w-[250px] sm:w-[370px] max-w-[82vw] h-auto object-contain drop-shadow-[0_8px_22px_rgba(0,0,0,0.88)]"
              />
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: prefersReducedMotion ? 0.3 : 1.38,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-xs sm:text-sm font-semibold tracking-[0.24em] uppercase text-[#F0DFC0]/85"
            >
              Wonderful Indonesia - Cultural
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.65,
                delay: prefersReducedMotion ? 0.35 : 1.58,
              }}
              className="text-[11px] tracking-[0.18em] text-[#E9B83F]/70 mt-1.5"
            >
              SMAN 10 Fajar Harapan · Banda Aceh
            </motion.p>
          </div>

          {/* Bottom Credit: POWERED BY RYNARS — synced with Cenderawasih flight */}
          <motion.div
            aria-hidden="true"
            initial={{
              opacity: 0,
              y: 10,
              letterSpacing: "0.14em",
              filter: "blur(4px)",
            }}
            animate={
              prefersReducedMotion
                ? { opacity: [0, 1, 1, 0], y: 0, filter: "blur(0px)" }
                : {
                    opacity: [0, 1, 1, 0],
                    y: [10, 0, 0, -6],
                    letterSpacing: ["0.14em", "0.3em", "0.34em", "0.42em"],
                    filter: ["blur(4px)", "blur(0px)", "blur(0px)", "blur(4px)"],
                  }
            }
            transition={{
              duration: prefersReducedMotion ? 1.0 : FLIGHT_DURATION,
              delay: prefersReducedMotion ? 0.05 : FLIGHT_DELAY,
              times: [0, 0.16, 0.86, 1],
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute bottom-7 sm:bottom-9 inset-x-0 z-10 flex items-center justify-center gap-3 px-4"
          >
            <span className="w-6 sm:w-8 h-px bg-gradient-to-r from-transparent to-[#E9B83F]/45" />
            <p className="text-[10px] sm:text-[11px] uppercase whitespace-nowrap">
              <span className="font-medium text-[#F0DFC0]/55">POWERED BY </span>
              <span className="font-display font-extrabold bg-gradient-to-b from-[#FFF3A8] via-[#E9B83F] to-[#B67F1B] bg-clip-text text-transparent">
                RYNARS
              </span>
            </p>
            <span className="w-6 sm:w-8 h-px bg-gradient-to-l from-transparent to-[#E9B83F]/45" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
