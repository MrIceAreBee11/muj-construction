import type { MetadataRoute } from 'next';
import { locales } from '@/lib/i18n/config';
import { href, routes, type RouteKey } from '@/lib/i18n/routes';
import { SITE_URL } from '@/lib/site.config';

const ROUTE_KEYS = Object.keys(routes) as RouteKey[];

/**
 * Setiap rute terdaftar satu kali per bahasa, dan tiap entri membawa
 * `alternates.languages` supaya Google melihat pasangan ID/EN-nya langsung
 * dari sitemap, tidak hanya dari tag di dalam halaman.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return locales.flatMap((locale) =>
    ROUTE_KEYS.map((route) => ({
      url: `${SITE_URL}${href(locale, route)}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: route === 'home' ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          locales.map((alternate) => [alternate, `${SITE_URL}${href(alternate, route)}`]),
        ),
      },
    })),
  );
}
