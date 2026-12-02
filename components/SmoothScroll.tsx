'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

/** Satu instance Lenis untuk seluruh aplikasi. `respectReducedMotion` membuat
 *  Lenis mundur ke scroll native ketika pengguna meminta motion dikurangi. */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      duration: 1.1,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      respectReducedMotion: true,
    });

    return () => lenis.destroy();
  }, []);

  return null;
}
