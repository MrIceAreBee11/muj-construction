import type { Locale } from './config';

/**
 * Satu nilai teks dalam dua bahasa.
 *
 * Dipakai di modul data (proyek, layanan, FAQ) supaya kedua bahasa duduk
 * bersebelahan. Alternatifnya — satu berkas data per bahasa — membuat kedua
 * versi mudah menyimpang: menambah proyek di satu berkas dan lupa di berkas
 * lainnya tidak akan terdeteksi compiler.
 */
export type Localized = Record<Locale, string>;

export type LocalizedList = Record<Locale, string[]>;

export const t = (value: Localized, locale: Locale): string => value[locale];

export const tList = (value: LocalizedList, locale: Locale): string[] => value[locale];
