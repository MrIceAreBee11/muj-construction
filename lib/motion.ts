/**
 * Matematika gerak murni — tanpa impor DOM, React, atau pustaka animasi.
 *
 * Dipisah begini supaya bisa di-assert `check.mjs` di Node polos, tanpa
 * browser dan tanpa test framework. Angka yang disetel dengan mata mudah
 * "dirapikan" orang lain tanpa sadar; assert-nya yang menjaga.
 */

export const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

/**
 * Progres sebuah section melintasi viewport.
 *
 * 0 saat tepi atasnya baru menyentuh dasar viewport, 1 saat tepi bawahnya
 * meninggalkan puncaknya. Rentangnya `height + viewportHeight` — bukan
 * `height` saja — karena section sudah mulai terlihat sebelum tepi atasnya
 * mencapai puncak layar.
 */
export function sectionProgress(top: number, height: number, viewportHeight: number): number {
  const total = height + viewportHeight;
  if (total <= 0) return 0;
  return clamp01((viewportHeight - top) / total);
}

/**
 * Pergeseran horizontal untuk satu baris counter-parallax.
 *
 * Dipusatkan di 0.5 dengan sengaja: tanpa itu baris hanya pernah melayang ke
 * satu arah dan kartunya sudah keluar bingkai sebelum section selesai dilewati.
 * `ratio` adalah dx/dy — tak berdimensi — jadi ia mengalikan sebuah jarak,
 * bukan sebuah progres.
 */
export function parallaxOffset(progress: number, rangePx: number, ratio: number): number {
  return (clamp01(progress) - 0.5) * rangePx * ratio;
}

/* Rasio drift dua baris showreel. Berlawanan tanda supaya keduanya saling
   berpapasan, dan besarannya tidak sama supaya tidak terbaca sebagai satu blok
   yang digeser. Kalau ada yang "membulatkan" jadi 0.3 / -0.3, check.mjs gagal. */
export const SHOWREEL_RATIO_ROW_1 = 0.28;
export const SHOWREEL_RATIO_ROW_2 = -0.35;
