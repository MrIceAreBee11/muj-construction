import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface LogoProps {
  /** Beranda bahasa aktif, mis. `/id`. */
  href: string;
  className?: string;
  /** Prioritaskan pemuatan saat logo berada di atas lipatan (navbar). */
  priority?: boolean;
}

/**
 * Brand lockup MUJ: mark + wordmark.
 *
 * PNG transparan adalah satu-satunya sumber logo. Jangan menggambar ulang
 * jadi inline SVG — percobaan sebelumnya menghasilkan mark yang jelas berbeda.
 */
export function Logo({ href, className, priority = false }: LogoProps) {
  return (
    <Link href={href} className="group flex shrink-0 items-center gap-3" aria-label="MUJ Construction">
      <Image
        src="/brand/MUJ_trans_logo.png"
        alt=""
        width={44}
        height={44}
        priority={priority}
        draggable={false}
        className="h-10 w-auto object-contain transition-transform duration-500 group-hover:scale-105 md:h-11"
      />
      <span className="flex flex-col">
        <span
          className={cn(
            'font-display text-xl leading-none font-black tracking-wide text-white uppercase md:text-2xl',
            className,
          )}
        >
          MUJ
        </span>
        <span className="mt-1 font-sans text-[8px] leading-none font-medium tracking-[0.24em] text-gray-400 uppercase md:text-[9.5px]">
          Construction
        </span>
      </span>
    </Link>
  );
}
