'use client';

import { usePathname } from 'next/navigation';
import type { Dictionary } from '@/lib/i18n/dictionary';
import { routes, type RouteKey } from '@/lib/i18n/routes';
import { waLink } from '@/lib/site.config';

/**
 * Pita WhatsApp di kaki halaman — hanya untuk halaman yang belum punya ajakan
 * penutupnya sendiri.
 *
 * home, profile, dan services sudah memakai <CtaActions>, yang tombol
 * utamanya juga WhatsApp; menampilkan pita ini di sana berarti menawarkan
 * jalur yang sama dua kali berturut-turut.
 *
 * `contact` dikecualikan dengan alasan berbeda: formulirnya sendiri berujung
 * di WhatsApp, dan meletakkan jalan pintas tepat di bawahnya justru memotong
 * brief terstruktur yang memang ingin dikumpulkan MUJ di halaman itu.
 *
 * Sisanya — projects, gallery, video, faq — berakhir tanpa ajakan apa pun,
 * dan di situlah pita ini benar-benar bekerja.
 */
const CLOSES_WITH_OWN_CTA: readonly RouteKey[] = ['home', 'profile', 'services', 'contact'];

function routeKeyOf(pathname: string): RouteKey | undefined {
  /* `/id/services` -> `/services`, `/id` -> `/`. Locale selalu segmen pertama. */
  const rest = pathname.split('/').slice(2).join('/');
  const path = rest ? `/${rest}` : '/';
  return (Object.keys(routes) as RouteKey[]).find((key) => routes[key] === path);
}

export function FooterCta({ dict }: { dict: Dictionary }) {
  const pathname = usePathname();
  const key = routeKeyOf(pathname);

  if (key && CLOSES_WITH_OWN_CTA.includes(key)) return null;

  const f = dict.footer;

  return (
    <div className="mx-auto max-w-7xl px-6 pb-10 md:px-16">
      <div className="relative flex flex-col items-center justify-between gap-6 overflow-hidden border border-white/10 bg-white/5 p-6 md:flex-row">
        <div className="flex flex-col gap-1 text-left">
          <h2 className="font-display text-sm font-black tracking-wider text-white uppercase md:text-base">
            {f.bannerHeading}
          </h2>
          <p className="max-w-lg text-xs leading-relaxed text-gray-300">{f.bannerBody}</p>
        </div>
        <a
          href={waLink(dict.common.waOpener)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex shrink-0 items-center gap-2 bg-white px-6 py-3.5 text-[10px] font-black tracking-widest text-brand-navy uppercase shadow-md transition-colors hover:bg-neutral-100 md:text-xs"
        >
          <span>{f.bannerCta}</span>
          <span className="font-mono font-black text-brand-red">&rarr;</span>
        </a>
      </div>
    </div>
  );
}
