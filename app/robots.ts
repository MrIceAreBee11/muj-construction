import type { MetadataRoute } from 'next';
import { ALLOW_INDEXING, SITE_URL } from '@/lib/site.config';

/**
 * Perayap tetap DIIZINKAN masuk walaupun situs sedang tidak boleh diindeks.
 *
 * Kedengarannya terbalik, tapi itu yang benar: larangan indeksnya dipasang
 * sebagai meta `noindex` di tiap halaman (lihat layout), dan Google hanya bisa
 * membaca meta itu kalau boleh merayap. `Disallow: /` justru membuat Google
 * tidak pernah melihat `noindex`-nya, dan halaman yang sudah ditautkan dari
 * tempat lain tetap bisa muncul di hasil pencarian tanpa deskripsi.
 *
 * Yang ditahan hanya sitemap-nya: tidak ada gunanya mengundang perayap ke
 * daftar halaman yang semuanya bertanda noindex.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(ALLOW_INDEXING && { sitemap: `${SITE_URL}/sitemap.xml` }),
  };
}
