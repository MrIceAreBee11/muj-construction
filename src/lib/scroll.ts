import type Lenis from 'lenis';

/**
 * Shared handle to the single app-wide Lenis instance (registered by the
 * global `useLenis` hook). Any component can trigger a smooth scroll-to-top
 * without owning its own Lenis/RAF loop.
 */
let activeLenis: Lenis | null = null;

/** Register / clear the active Lenis instance. Called only by `useLenis`. */
export function setActiveLenis(lenis: Lenis | null) {
  activeLenis = lenis;
}

/** Smooth scroll to the top via the active Lenis instance, or native fallback. */
export function scrollToTop() {
  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate: false });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
