import type { Locale } from './config';

/** Semua rute situs, tanpa prefiks bahasa. */
export const routes = {
  home: '/',
  services: '/services',
  projects: '/projects',
  profile: '/profile',
  gallery: '/gallery',
  video: '/video',
  faq: '/faq',
  contact: '/contact',
} as const;

export type RouteKey = keyof typeof routes;

/** Bentuk path lengkap: `/id`, `/en/services`, dan seterusnya. */
export function href(locale: Locale, route: RouteKey): string {
  const path = routes[route];
  return path === '/' ? `/${locale}` : `/${locale}${path}`;
}

/** Path yang sama di bahasa lain — dipakai tombol ID/EN dan tag hreflang. */
export function swapLocale(pathname: string, target: Locale): string {
  const segments = pathname.split('/').filter(Boolean);
  segments[0] = target;
  return `/${segments.join('/')}`;
}

/**
 * Blok `alternates` untuk Metadata API.
 *
 * `languages` inilah yang dirender Next jadi tag `hreflang`, dan itu satu
 * alasan utama tiap bahasa harus punya URL sendiri. `x-default` menunjuk ke
 * Indonesia karena itu pasar utamanya.
 */
export function alternatesFor(locale: Locale, route: RouteKey) {
  return {
    canonical: href(locale, route),
    languages: {
      'id-ID': href('id', route),
      en: href('en', route),
      'x-default': href('id', route),
    },
  };
}
