import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface InteractiveHeadingProps {
  text: string;
  className?: string;
  parallaxDirection?: "left" | "right" | "none";
  parallaxStrength?: number;
  as?: "h1" | "h2" | "h3";
  /**
   * "signature" → per-character micro-motion (reserve for hero / key moments).
   * "default"   → lightweight per-word rendering with CSS hover (cheap, used
   *               for the many section headings).
   */
  variant?: "signature" | "default";
}

/** Detect `prefers-reduced-motion` once on mount and react to changes. */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

export default function InteractiveHeading({
  text,
  className = "",
  parallaxDirection = "none",
  parallaxStrength = 30,
  as: Component = "h2",
  variant = "default",
}: InteractiveHeadingProps) {
  const headingRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  // Scroll parallax logic — kept as a signature effect, but disabled when the
  // user prefers reduced motion.
  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ["start end", "end start"],
  });

  const parallaxActive = parallaxDirection !== "none" && !reducedMotion;

  const transformX = useTransform(
    scrollYProgress,
    [0, 1],
    parallaxDirection === "left"
      ? [parallaxStrength, -parallaxStrength]
      : parallaxDirection === "right"
      ? [-parallaxStrength, parallaxStrength]
      : [0, 0]
  );

  const lines = text.split("\n");
  const useSignature = variant === "signature" && !reducedMotion;

  return (
    <Component ref={headingRef} className={`${className} overflow-visible select-none`}>
      <motion.span
        style={{ x: parallaxActive ? transformX : 0 }}
        className="flex flex-col items-start overflow-visible"
      >
        {lines.map((line, lineIdx) => {
          const words = line.split(" ");
          return (
            <span key={lineIdx} className="inline-flex flex-wrap leading-tight overflow-visible">
              {words.map((word, wordIdx) => (
                <span
                  key={wordIdx}
                  className="inline-block whitespace-nowrap mr-[0.25em] overflow-visible"
                >
                  {useSignature ? (
                    // SIGNATURE: per-character micro-motion. Hover colour is pure
                    // CSS (near-free); only y/scale run through framer.
                    word.split("").map((char, charIdx) => (
                      <motion.span
                        key={charIdx}
                        className="inline-block origin-bottom transition-colors duration-200 hover:text-[#0156C5]"
                        whileHover={{
                          y: -6,
                          scale: 1.08,
                          transition: { type: "spring", stiffness: 400, damping: 10 },
                        }}
                        whileTap={{
                          y: 0,
                          scale: 1,
                          transition: { type: "spring", stiffness: 500, damping: 15 },
                        }}
                      >
                        {char}
                      </motion.span>
                    ))
                  ) : (
                    // DEFAULT: plain per-word span, colour hover via CSS only.
                    <span className="inline-block transition-colors duration-200 hover:text-[#0156C5]">
                      {word}
                    </span>
                  )}
                </span>
              ))}
            </span>
          );
        })}
      </motion.span>
    </Component>
  );
}
