'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface InteractiveHeadingProps {
  text: string;
  className?: string;
  parallaxDirection?: 'left' | 'right' | 'none';
  parallaxStrength?: number;
  as?: 'h1' | 'h2' | 'h3';
}

/**
 * Judul seksi dengan parallax horizontal saat discroll.
 *
 * Varian "signature" (animasi per karakter) dibuang saat migrasi: tidak ada
 * satu pun pemanggilan yang memakainya, sementara kodenya membuat satu
 * motion.span per huruf.
 */
export function InteractiveHeading({
  text,
  className = '',
  parallaxDirection = 'none',
  parallaxStrength = 30,
  as: Heading = 'h2',
}: InteractiveHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const shift = parallaxDirection === 'left' ? parallaxStrength : -parallaxStrength;
  const x = useTransform(scrollYProgress, [0, 1], [shift, -shift]);
  const parallaxActive = parallaxDirection !== 'none' && !prefersReducedMotion;

  return (
    <Heading ref={ref} className={`${className} overflow-visible`}>
      <motion.span
        style={parallaxActive ? { x } : undefined}
        className="flex flex-col items-start overflow-visible"
      >
        {text.split('\n').map((line) => (
          <span key={line} className="inline-flex flex-wrap overflow-visible leading-tight">
            {line.split(' ').map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="mr-[0.25em] inline-block whitespace-nowrap transition-colors duration-200 hover:text-brand-blue"
              >
                {word}
              </span>
            ))}
          </span>
        ))}
      </motion.span>
    </Heading>
  );
}
