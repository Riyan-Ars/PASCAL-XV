"use client";

import { useCallback, useEffect, useRef } from "react";

interface BackgroundAudioProps {
  /** True once SplashScreen has finished */
  active: boolean;
}

const TARGET_VOLUME = 0.55;
const FADE_DURATION_MS = 1200;

export default function BackgroundAudio({ active }: BackgroundAudioProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const activeRef = useRef(active);
  const startedRef = useRef(false);
  const tryingRef = useRef(false);
  const unlockedDuringSplashRef = useRef(false);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const fadeInVolume = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    cancelFade();

    const startVol = 0.04;
    audio.volume = startVol;
    const startTime = performance.now();

    const step = (now: number) => {
      const el = audioRef.current;
      if (!el || el.paused) {
        fadeRafRef.current = null;
        return;
      }
      const progress = Math.min(1, (now - startTime) / FADE_DURATION_MS);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.volume = startVol + (TARGET_VOLUME - startVol) * eased;
      if (progress < 1) {
        fadeRafRef.current = requestAnimationFrame(step);
      } else {
        fadeRafRef.current = null;
      }
    };

    fadeRafRef.current = requestAnimationFrame(step);
  }, [cancelFade]);

  const tryPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !activeRef.current || startedRef.current || tryingRef.current) {
      return;
    }

    tryingRef.current = true;
    audio.loop = true;
    audio.muted = false;
    audio.volume = 0.04;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          tryingRef.current = false;
          startedRef.current = true;
          fadeInVolume();
        })
        .catch(() => {
          tryingRef.current = false;
        });
    } else {
      tryingRef.current = false;
      if (!audio.paused) {
        startedRef.current = true;
        fadeInVolume();
      }
    }
  }, [fadeInVolume]);

  useEffect(() => {
    activeRef.current = active;
    if (active) {
      const audio = audioRef.current;
      // If already unlocked & playing silently from splash interaction, just unmute & fade in
      if (audio && !audio.paused) {
        audio.muted = false;
        startedRef.current = true;
        fadeInVolume();
      } else {
        tryPlay();
      }
    }
  }, [active, fadeInVolume, tryPlay]);

  useEffect(() => {
    const handleUnlockOrRetry = () => {
      const audio = audioRef.current;
      if (!audio || startedRef.current) return;

      if (!activeRef.current) {
        if (unlockedDuringSplashRef.current) return;
        unlockedDuringSplashRef.current = true;
        audio.loop = true;
        audio.muted = false;
        audio.volume = 0;
        const p = audio.play();
        if (p !== undefined) {
          p.then(() => {
            if (!activeRef.current) {
              audio.pause();
              audio.currentTime = 0;
            } else {
              startedRef.current = true;
              fadeInVolume();
            }
          }).catch(() => {
            unlockedDuringSplashRef.current = false;
          });
        }
        return;
      }

      tryPlay();
    };

    const events: (keyof WindowEventMap)[] = [
      "pointerdown",
      "pointerup",
      "mousedown",
      "touchstart",
      "touchend",
      "keydown",
      "click",
      "scroll",
      "wheel",
    ];

    for (const evt of events) {
      window.addEventListener(evt, handleUnlockOrRetry, {
        capture: true,
        passive: true,
      });
    }

    return () => {
      for (const evt of events) {
        window.removeEventListener(evt, handleUnlockOrRetry, { capture: true });
      }
      cancelFade();
    };
  }, [cancelFade, fadeInVolume, tryPlay]);

  const handleEnded = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  };

  return (
    <audio
      ref={audioRef}
      src="/audio/backsound-nusantara.mp3"
      loop
      preload="auto"
      playsInline
      onEnded={handleEnded}
    />
  );
}
