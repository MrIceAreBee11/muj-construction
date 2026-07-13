import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { setActiveLenis, scrollToTop } from '../lib/scroll';

/**
 * Single, app-wide Lenis smooth-scroll instance.
 *
 * - One RAF loop for the whole app (avoids the previous per-page / per-nav
 *   re-instantiation that spawned multiple competing loops).
 * - Respects `prefers-reduced-motion`: when the user asks to reduce motion we
 *   skip Lenis entirely and fall back to native scrolling.
 * - `scrollToTop` uses Lenis when active, otherwise a native smooth scroll,
 *   so callers get consistent behaviour regardless of motion preference.
 */
export function useLenis(enabled: boolean = true) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;
    setActiveLenis(lenis);

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      setActiveLenis(null);
    };
  }, [enabled]);

  return { lenisRef, scrollToTop };
}
