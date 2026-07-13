interface LogoProps {
  /** Tailwind sizing/animation classes for the mark, e.g. "h-10 md:h-11". */
  className?: string;
}

/**
 * Official MUJ Construction brand mark.
 *
 * The transparent PNG (`/MUJ_trans_logo.png`) is the single source of truth for
 * the logo. Do NOT re-trace it as inline SVG — an earlier SVG approximation
 * rendered a visibly different mark. Always render the real asset.
 */
export default function Logo({ className = 'h-10 md:h-11' }: LogoProps) {
  return (
    <img
      src="/brand/MUJ_trans_logo.png"
      alt="MUJ Construction"
      draggable={false}
      className={`${className} w-auto object-contain select-none`}
    />
  );
}
