export const locales = ['id', 'en'] as const;

export type Locale = (typeof locales)[number];

/* Indonesia adalah pasar utama, jadi `id` yang jadi default dan yang dituju
   dari root. `en` tetap ada karena sebagian klien korporat MUJ berbahasa
   Inggris (Epiroc, Hilti, Hyundai). */
export const defaultLocale: Locale = 'id';

export const localeNames: Record<Locale, string> = {
  id: 'Bahasa Indonesia',
  en: 'English',
};

/** Kode BCP 47 untuk atribut `lang` dan `hreflang`. */
export const localeTags: Record<Locale, string> = {
  id: 'id-ID',
  en: 'en',
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
