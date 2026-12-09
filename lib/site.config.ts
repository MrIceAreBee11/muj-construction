/**
 * URL kanonik situs.
 *
 * Urutannya: NEXT_PUBLIC_SITE_URL kalau diset (domain resmi saat launch), lalu
 * domain produksi proyek Vercel ini, lalu URL deploy ini sendiri, dan terakhir
 * domain resmi sebagai cadangan untuk pengembangan lokal.
 *
 * Kenapa urutan ini penting: OG image, canonical, hreflang, sitemap, dan
 * JSON-LD semuanya dibangun dari sini. Versi lama langsung jatuh ke
 * multitechutamajaya.com — di deploy Vercel untuk review, pratinjau tautan
 * yang dibagikan lewat WhatsApp akan mencari gambarnya di domain yang belum
 * hidup, lalu tampil kosong.
 *
 * Variabel VERCEL_* hanya ada di server. Itu aman: SITE_URL tidak pernah
 * dirender oleh komponen klien, hanya oleh metadata, sitemap, dan JSON-LD.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit;

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;

  return 'https://multitechutamajaya.com';
}

export const SITE_URL = resolveSiteUrl().replace(/\/$/, '');

/**
 * Boleh diindeks mesin pencari atau tidak — ditentukan oleh TEMPAT deploy-nya.
 *
 * Vercel hanya dipakai sementara, untuk review copy, lalu dihapus. Production
 * akhirnya di server kantor MUJ sendiri. Jadi:
 *
 *   build di Vercel        → noindex otomatis (Vercel menyetel VERCEL=1)
 *   build di tempat lain   → boleh diindeks otomatis
 *
 * Tidak ada saklar yang harus diingat saat launch. Versi sebelumnya bawaannya
 * noindex di mana pun, dan lupa menyalakannya saat build di server kantor
 * berarti situs resmi tidak pernah muncul di Google tanpa ada yang sadar.
 *
 * NEXT_PUBLIC_ALLOW_INDEXING tetap bisa memaksa salah satu arah ("true"/"false").
 */
const indexingOverride = process.env.NEXT_PUBLIC_ALLOW_INDEXING;
export const ALLOW_INDEXING =
  indexingOverride === 'true' || (indexingOverride !== 'false' && !process.env.VERCEL);

/* Nomor operasional pertama sekaligus kanal WhatsApp. Disimpan tanpa tanda baca
   karena wa.me menolak format bertanda hubung. */
export const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER || '6281380025751';

const ESTATE = 'Mediterania Regency Cikunir';
const BLOCK = 'Blok C104-105';

export const siteConfig = {
  name: 'MUJ Construction',
  legalName: 'PT. Multitech Utama Jaya',
  slogan: 'Quality Product, Honest Service, Great Value',
  foundedYear: '2019',
  foundedDate: '2019-11-17',
  ogImage: `${SITE_URL}/brand/MUJ_trans_logo.png`,
  phones: ['+62 813-8002-5751'],
  /* Tiap email diberi peran, bukan sekadar urutan: footer menampilkannya sebagai
     tautan berlabel ("Email operasional"), dan labelnya diambil dari kamus
     menurut peran ini — jadi menukar urutan tidak menukar labelnya. */
  emails: [
    { address: 'multitech.utmjaya@gmail.com', role: 'operational' },
    { address: 'maulinda@multitechutamajaya.com', role: 'company' },
  ] as { address: string; role: 'operational' | 'company' }[],
  address: {
    /* Nama kompleks dan bloknya disimpan terpisah supaya footer bisa
       menebalkan nama kompleks saja; `street` utuh tetap dipakai JSON-LD dan
       halaman Kontak. */
    estate: ESTATE,
    block: BLOCK,
    street: `${ESTATE} ${BLOCK}`,
    locality: 'Jakamulya, Bekasi Selatan',
    region: 'Kota Bekasi, Jawa Barat',
    country: 'ID',
    postalCode: '17146',
    mapsUrl: 'https://maps.app.goo.gl/jvh1HALyinFTM5eP8',
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.9756741266324!2d106.9578319252064!3d-6.266929496202921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e698d98335b3933%3A0x5ba7a777a08595ca!2sMediterania%20Regency%20Cikunir%2C%20Jl%20Chrysan%20III!5e0!3m2!1sid!2sid!4v1783052548250!5m2!1sid!2sid',
  },
  /* Akun resmi saja. Blok "Ikuti kami" di footer tidak dirender selama array
     ini kosong — versi lama memajang empat ikon dengan href="#".
     URL disimpan tanpa parameter pelacak bagikan (?bqrl=...) dari aplikasi. */
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/multitechutamajaya/' },
  ] as { label: string; href: string }[],
} as const;

/**
 * Kota yang benar-benar punya bukti proyek di public/projects.
 *
 * Dipakai sebagai `areaServed` di JSON-LD. Sengaja tidak diisi daftar kota
 * yang belum pernah dikerjakan: areaServed yang mengklaim wilayah tanpa bukti
 * adalah sinyal palsu, dan halaman lokasinya nanti tidak akan punya isi.
 */
export const serviceAreas = [
  { name: 'Jakarta', region: 'DKI Jakarta' },
  { name: 'Bekasi', region: 'Jawa Barat' },
  { name: 'Depok', region: 'Jawa Barat' },
  { name: 'Cibubur', region: 'Jawa Barat' },
  { name: 'Tangerang', region: 'Banten' },
  { name: 'Yogyakarta', region: 'DI Yogyakarta' },
  { name: 'Balikpapan', region: 'Kalimantan Timur' },
  { name: 'Pekanbaru', region: 'Riau' },
  { name: 'Banjarmasin', region: 'Kalimantan Selatan' },
] as const;


export function waLink(message?: string): string {
  const base = `https://wa.me/${WA_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
