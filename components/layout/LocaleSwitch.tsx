'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n/config';
import { swapLocale } from '@/lib/i18n/routes';
import { cn } from '@/lib/utils';

interface LocaleSwitchProps {
  current: Locale;
  label: string;
  className?: string;
}

/**
 * Tombol ID | EN.
 *
 * Dirender sebagai `<Link>`, bukan tombol yang menukar state: tiap bahasa
 * punya URL sendiri yang bisa diindeks, dan tautan antar keduanya itulah yang
 * membuat `hreflang` bermakna. Menukar teks di tempat tanpa mengubah URL akan
 * membuat Google hanya melihat satu bahasa.
 */
export function LocaleSwitch({ current, label, className }: LocaleSwitchProps) {
  const pathname = usePathname();

  return (
    <div role="group" aria-label={label} className={cn('flex items-center', className)}>
      {locales.map((locale, index) => (
        <div key={locale} className="flex items-center">
          {index > 0 && (
            <span aria-hidden="true" className="mx-2 h-3 w-px rotate-[18deg] bg-white/25" />
          )}
          <Link
            href={swapLocale(pathname, locale)}
            hrefLang={locale}
            aria-current={locale === current ? 'true' : undefined}
            className={cn(
              'font-mono text-xs font-medium tracking-[0.1em] uppercase transition-colors',
              locale === current ? 'text-white' : 'text-gray-500 hover:text-gray-300',
            )}
          >
            {locale}
          </Link>
        </div>
      ))}
    </div>
  );
}
