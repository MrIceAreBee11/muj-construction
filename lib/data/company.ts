import {
  Award,
  Flame,
  HardHat,
  Medal,
  ShieldCheck,
  User,
  type LucideIcon,
} from 'lucide-react';
import type { Localized } from '@/lib/i18n/localized';

export interface Milestone {
  year: string;
  title: Localized;
  description: Localized;
}

export interface CoreValue {
  title: Localized;
  description: Localized;
  icon: LucideIcon;
}

export interface LeadershipMember {
  name: string;
  role: Localized;
  bio: Localized;
  image: string;
}

export const vision: Localized = {
  id: 'Menjadi kontraktor yang dipercaya karena integritasnya, terus memperbaiki cara kerjanya, dan menempatkan kebutuhan klien di depan — di setiap sektor yang kami kerjakan.',
  en: 'To be a contractor trusted for its integrity, that keeps improving how it works, and that puts client needs first — in every sector we build in.',
};

export const mission: Localized = {
  id: 'Memberikan jasa kontraktor yang profesional dan bisa diandalkan: mengutamakan mutu, memenuhi harapan klien, menawarkan solusi desain dan konstruksi yang masuk akal, serta mengelola perusahaan secara efektif, efisien, dan kompetitif.',
  en: 'Deliver professional, reliable contracting: prioritise quality, meet client expectations, offer sensible design and construction solutions, and run the company effectively, efficiently, and competitively.',
};

export const milestones: Milestone[] = [
  {
    year: '2019',
    title: { id: 'MUJ Berdiri', en: 'MUJ Founded' },
    description: {
      id: 'Didirikan 17 November 2019 sebagai kontraktor umum untuk pekerjaan sipil, mekanikal, elektrikal, dan plumbing.',
      en: 'Established 17 November 2019 as a general contractor for civil, mechanical, electrical, and plumbing work.',
    },
  },
  {
    year: '2020',
    title: { id: 'Legalitas Lengkap', en: 'Legal Documentation' },
    description: {
      id: 'Akta Notaris No. 01 (3 Desember 2020) terbit, bersama pendaftaran NIB dan NPWP.',
      en: 'Notarial Deed No. 01 (3 December 2020) issued, alongside NIB and NPWP registration.',
    },
  },
  {
    year: '2021',
    title: { id: 'Lintas Sektor', en: 'Multi-Sector Delivery' },
    description: {
      id: 'Menyelesaikan proyek di sektor kantor, perbankan, gudang, serta makanan dan minuman di Jawa, Kalimantan, dan Sumatra.',
      en: 'Completed projects across office, banking, warehouse, and food & beverage sectors in Java, Kalimantan, and Sumatra.',
    },
  },
  {
    year: '2026',
    title: { id: 'Perluasan Kapasitas', en: 'Expanding Capacity' },
    description: {
      id: 'Memperluas kemampuan MEP dan merapikan alur survei sampai serah terima untuk mengejar jadwal klien yang makin ketat.',
      en: 'Expanding MEP capability and tightening the survey-to-handover process to meet shorter client schedules.',
    },
  },
];

export const coreValues: CoreValue[] = [
  {
    title: { id: 'Fokus ke Klien', en: 'Client Focus' },
    description: {
      id: 'Memberikan layanan yang benar-benar berguna bagi klien dan mitra — tepat waktu, akurat, dan efisien.',
      en: 'Deliver services that are genuinely useful to clients and partners — on time, accurate, and efficient.',
    },
    icon: User,
  },
  {
    title: { id: 'Profesional', en: 'Professional' },
    description: {
      id: 'Menempatkan orang yang kompeten di posisi yang sesuai keahliannya, supaya setiap tahap ditangani yang memang mampu.',
      en: 'Place competent people where their expertise fits, so every stage is handled by someone qualified for it.',
    },
    icon: Medal,
  },
  {
    title: { id: 'Integritas', en: 'Integrity' },
    description: {
      id: 'Menjaga standar etika dan mematuhi setiap ketentuan yang berlaku, di semua tingkat perusahaan.',
      en: 'Hold to ethical standards and comply with every applicable regulation, at every level of the company.',
    },
    icon: ShieldCheck,
  },
  {
    title: { id: 'Inovatif', en: 'Innovative' },
    description: {
      id: 'Menyesuaikan diri dengan kondisi yang berubah dan terbuka pada cara membangun yang lebih baik.',
      en: 'Adapt to changing conditions and stay open to better ways of building.',
    },
    icon: Flame,
  },
  {
    title: { id: 'Keselamatan', en: 'Safety' },
    description: {
      id: 'Melindungi keselamatan pekerja, mitra, dan orang di sekitar setiap lokasi yang kami kerjakan.',
      en: 'Protect the safety of our crews, our partners, and the people around every site we work on.',
    },
    icon: HardHat,
  },
  {
    title: { id: 'Mutu', en: 'Quality' },
    description: {
      id: 'Menjaga mutu hasil kerja dan memperbaiki standar yang kami pakai di proyek sebelumnya.',
      en: 'Hold the quality of our work and improve on the standard we set in the previous project.',
    },
    icon: Award,
  },
];

/* Kosong sampai MUJ mengirim data pengurus yang benar. Bagian "leadership" di
   halaman Profile otomatis tidak dirender selama array ini kosong — versi
   sebelumnya menampilkan enam direktur fiktif lengkap dengan foto stok. */
export const leadership: LeadershipMember[] = [];
