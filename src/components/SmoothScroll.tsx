"use client";

import { useEffect, useSyncExternalStore } from "react";
import type Lenis from "lenis";

type ScrollWindow = Window & { __lenis?: Lenis };
const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(update: () => void) {
  const media = window.matchMedia(MOTION_QUERY);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export function useReducedMotionPreference() {
  return useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(MOTION_QUERY).matches,
    () => false,
  );
}

export function jumpToPagePosition(top: number) {
  const lenis = (window as ScrollWindow).__lenis;
  if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
  else window.scrollTo({ top, behavior: "instant" });
}

/**
 * Lenis smooth scroll. It eases the native scroll position, so every
 * scroll-scrubbed animation (the hero acts) inherits organic momentum for free.
 * Guardrails: disabled entirely under prefers-reduced-motion, and never on touch
 * (syncTouch stays off so mobile keeps its native scroll).
 */
export function SmoothScroll() {
  const reduce = useReducedMotionPreference();
  useEffect(() => {
    if (reduce || window.matchMedia(MOTION_QUERY).matches) return;

    let lenis: Lenis | undefined;
    let raf = 0;
    let cancelled = false;

    (async () => {
      const Lenis = (await import("lenis")).default;
      if (cancelled) return;
      lenis = new Lenis({
        duration: 1.05,
        // expo-out: fast pickup, long organic settle
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 1.6,
      });
      // Exposed so anchors / tooling can drive the scroll through Lenis
      // (a raw window.scrollTo would fight Lenis's rAF loop).
      (window as ScrollWindow).__lenis = lenis;
      const loop = (time: number) => {
        lenis?.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    })();

    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
      lenis?.destroy();
      delete (window as ScrollWindow).__lenis;
    };
  }, [reduce]);

  return null;
}
