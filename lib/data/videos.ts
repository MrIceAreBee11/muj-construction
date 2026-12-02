import type { Localized } from '@/lib/i18n/localized';

export interface VideoClip {
  id: number;
  title: Localized;
  description: Localized;
  category: Localized;
  videoUrl: string;
  /** Render visual, bukan rekaman lapangan. Ditandai di UI supaya tidak
   *  terbaca sebagai dokumentasi proyek. */
  isConceptVisual?: boolean;
}

/* Dua klip lama dibuang: "SCBD Tower A Concrete Lift" dan "LEED Platinum Steel
   Assembly" mengklaim proyek yang tidak pernah dikerjakan MUJ, dan yang ketiga
   bahkan memakai ulang URL video yang sama dengan klip pertama.
   Begitu ada rekaman lapangan asli, tambahkan di sini tanpa isConceptVisual. */
export const videoClips: VideoClip[] = [
  {
    id: 1,
    title: {
      id: 'Pekerjaan Lapangan Saat Hujan',
      en: 'Wet-Weather Site Operations',
    },
    description: {
      id: 'Visual konsep yang menggambarkan bagaimana MUJ menjaga pekerjaan pondasi dan drainase lokasi tetap berjalan saat hujan deras.',
      en: 'A concept visual showing how MUJ keeps foundation work and site drainage running through heavy rain.',
    },
    category: { id: 'Visual Brand', en: 'Brand Visual' },
    videoUrl:
      'https://res.cloudinary.com/dmk3615za/video/upload/v1782375842/kling_20260625_Image_to_Video_rainy_driz_4064_0_r5mgsd.mp4',
    isConceptVisual: true,
  },
];
