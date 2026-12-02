export interface Partner {
  src: string;
  alt: string;
}

/* Semua logo PNG transparan, digambar ulang dalam resolusi tinggi. Bukan
   vektor: mark-mark ini milik vendor, jadi menggambar ulangnya jadi SVG
   berisiko meleset dari bentuk resminya — aturan yang sama dipakai interior5.
   next/image yang mengecilkan dan mengubahnya jadi WebP saat dikirim, jadi
   berkas sumber boleh besar; yang penting transparan dan tajam.

   Kalau menambah brand baru: PNG dengan alpha, tanpa pelat latar. */
export const partners: Partner[] = [
  { src: '/partners/3m_logo_standardized.png', alt: '3M' },
  { src: '/partners/bosch_logo_standardized.png', alt: 'Bosch' },
  { src: '/partners/broco_logo_standardized.png', alt: 'Broco' },
  { src: '/partners/daikin_logo_standardized.png', alt: 'Daikin' },
  { src: '/partners/ergotec_logo_standardized.png', alt: 'Ergotec' },
  { src: '/partners/fischer_logo_standardized.png', alt: 'Fischer' },
  { src: '/partners/grc_board_logo_standardized.png', alt: 'GRC Board' },
  { src: '/partners/hikvision_logo_standardized.png', alt: 'Hikvision' },
  { src: '/partners/hilti_logo_standardized.png', alt: 'Hilti' },
  { src: '/partners/jotun_logo_standardized.png', alt: 'Jotun' },
  { src: '/partners/kansai_paint_logo_standardized.png', alt: 'Kansai Paint' },
  { src: '/partners/makita_logo_standardized.png', alt: 'Makita' },
  { src: '/partners/nippon_paint_logo_standardized.png', alt: 'Nippon Paint' },
  { src: '/partners/onda_logo_standardized.png', alt: 'Onda' },
  { src: '/partners/osram_logo_standardized.png', alt: 'OSRAM' },
  { src: '/partners/philips_logo_standardized.png', alt: 'Philips' },
  { src: '/partners/rucika_logo_standardized.png', alt: 'Rucika' },
  { src: '/partners/schneider_electric_logo_standardized.png', alt: 'Schneider Electric' },
  { src: '/partners/semen_garuda_logo_standardized.png', alt: 'Semen Garuda' },
  { src: '/partners/wasser_logo_standardized.png', alt: 'Wasser' },
];
