import type { RouteKey } from '@/lib/i18n/routes';

/**
 * Struktur navigasi. Labelnya tidak disimpan di sini — hanya kunci, yang
 * dipakai Navbar untuk mengambil teks dari kamus bahasa aktif.
 *
 * `labelKey` terpisah dari `route` karena induk dropdown berlabel "Tentang
 * Kami" tapi menuju halaman profil.
 */
export interface NavItem {
  labelKey: 'home' | 'about' | 'services' | 'projects' | 'contact';
  route: RouteKey;
  children?: Extract<RouteKey, 'profile' | 'gallery' | 'video' | 'faq'>[];
}

export const navItems: NavItem[] = [
  { labelKey: 'home', route: 'home' },
  { labelKey: 'about', route: 'profile', children: ['profile', 'gallery', 'video', 'faq'] },
  { labelKey: 'services', route: 'services' },
  { labelKey: 'projects', route: 'projects' },
  { labelKey: 'contact', route: 'contact' },
];
