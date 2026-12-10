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
 * Brand lockup MUJ: lencana bundar + wordmark.
 *
 * Lencananya PNG transparan — latar putih di dalam lingkaran sudah dibuang,
 * jadi ia duduk langsung di atas navbar gelap. Berkasnya sudah dipangkas pas
 * ke lingkaran, sehingga ukuran CSS = diameter yang terlihat.
 *
 * Ukurannya sengaja sedikit lebih besar dari logo lama (48px, bukan 44px).
 * Lingkaran tampak lebih kecil daripada bentuk persegi setinggi sama, dan huruf
 * MUJ hanya mengisi sekitar 54% diameternya. 48px kira-kira 1,26x tinggi blok
 * wordmark di sebelahnya — cukup untuk membingkainya tanpa menelannya.
 */
export function Logo({ href, className, priority = false }: LogoProps) {
  return (
    <Link href={href} className="group flex shrink-0 items-center gap-3" aria-label="MUJ Construction">
      <Image
        src="/brand/MUJ_logo.png"
        alt=""
        width={48}
        height={48}
        priority={priority}
        draggable={false}
        className="h-[42px] w-[42px] object-contain transition-transform duration-500 group-hover:scale-105 md:h-12 md:w-12"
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
