import { Building2, Droplet, Wrench, Zap, type LucideIcon } from 'lucide-react';
import type { Localized, LocalizedList } from '@/lib/i18n/localized';

/* Lapisan yang dinyalakan di gambar potongan bangunan (BuildingCutaway).
   Disimpan eksplisit, bukan diturunkan dari indeks, supaya urutan sektor bisa
   diubah tanpa diam-diam menyalakan lapisan yang salah. */
export type SectorLayer = 'civil' | 'electrical' | 'mep' | 'plumbing';

export interface Sector {
  num: string;
  layer: SectorLayer;
  title: Localized;
  description: Localized;
  highlights: LocalizedList;
  icon: LucideIcon;
}

export interface ServiceDetail {
  title: Localized;
  description: Localized;
  tags: LocalizedList;
}

export interface ProcessStep {
  step: string;
  title: Localized;
  description: Localized;
}

/* Empat sektor operasional MUJ. Dipakai di grid capability home dan sebagai
   pengelompokan di halaman Services, jadi urutan num harus tetap 01-04.

   Catatan istilah: pasar Indonesia mencari "kontraktor MEP", bukan
   "mechanical electrical" — lihat docs/SEO-STRATEGY.md. */
export const sectors: Sector[] = [
  {
    num: '01',
    layer: 'civil',
    title: { id: 'Sipil', en: 'Civil' },
    description: {
      id: 'Pekerjaan struktur dan ruang untuk kantor, gudang, dan hunian — dari penguatan struktur lama sampai penyelesaian interior.',
      en: 'Structural and space work for offices, warehouses, and homes — from reinforcing an existing frame to finishing the interior.',
    },
    highlights: {
      id: ['Rumah & Gudang', 'Fit Out Kantor', 'Infrastruktur'],
      en: ['Houses & Warehouses', 'Office Fit-Out', 'Infrastructure'],
    },
    icon: Building2,
  },
  {
    num: '02',
    layer: 'electrical',
    title: { id: 'Elektrikal', en: 'Electrical' },
    description: {
      id: 'Instalasi daya, panel distribusi, dan penyambungan ke jaringan yang stabil untuk beban kantor maupun industri.',
      en: 'Power installation, distribution panels, and stable grid connections for office and industrial loads.',
    },
    highlights: {
      id: ['HVAC', 'Panel Listrik', 'Integrasi Daya'],
      en: ['HVAC', 'Electrical Panels', 'Power Integration'],
    },
    icon: Zap,
  },
  {
    num: '03',
    layer: 'mep',
    title: { id: 'Mekanikal Elektrikal (MEP)', en: 'Mechanical Electrical (MEP)' },
    description: {
      id: 'Sistem mesin operasional, jalur kabel, dan desain MEP terpadu untuk area dalam maupun luar bangunan.',
      en: 'Operational machinery, cable routing, and integrated MEP design for indoor and outdoor areas.',
    },
    highlights: {
      id: ['Instalasi Lampu', 'Pekerjaan MEP', 'Cabling'],
      en: ['Lighting Installation', 'MEP Works', 'Cabling'],
    },
    icon: Wrench,
  },
  {
    num: '04',
    layer: 'plumbing',
    title: { id: 'Plumbing', en: 'Plumbing' },
    description: {
      id: 'Jaringan perpipaan, pengolahan air limbah sesuai regulasi, dan penyaluran air bersih dengan tekanan stabil.',
      en: 'Pipe networks, wastewater treatment that meets regulation, and clean water delivery at stable pressure.',
    },
    highlights: {
      id: ['STP / Air Limbah', 'Jaringan Air Bersih', 'Uji Kebocoran'],
      en: ['STP / Wastewater', 'Clean Water Lines', 'Leak Testing'],
    },
    icon: Droplet,
  },
];

export const serviceDetails: ServiceDetail[] = [
  {
    title: { id: 'Renovasi Rumah & Gudang', en: 'House & Warehouse Renovation' },
    description: {
      id: 'Renovasi struktur, perbaikan menyeluruh, dan penambahan kapasitas untuk bangunan komersial, industri, dan hunian yang sudah berdiri — dikerjakan dengan gangguan seminimal mungkin terhadap operasional yang berjalan.',
      en: 'Structural renovation, full refurbishment, and capacity upgrades for existing commercial, industrial, and residential buildings — with as little disruption to running operations as possible.',
    },
    tags: {
      id: ['Kekuatan Struktur', 'Optimasi Ruang', 'Sesuai Regulasi'],
      en: ['Structural Integrity', 'Space Optimisation', 'Code Compliance'],
    },
  },
  {
    title: { id: 'Fit Out Kantor', en: 'Office Fit-Out' },
    description: {
      id: 'Pekerjaan interior menyeluruh: partisi gypsum, plafon akustik, lantai, partisi kaca, kitchen set dan kabinet custom, sampai finishing akhir.',
      en: 'Complete interior work: drywall partitions, acoustic ceilings, flooring, glass partitions, custom cabinetry, and final finishing.',
    },
    tags: {
      id: ['Identitas Merek', 'Akustik', 'Tata Ruang Kerja'],
      en: ['Brand Identity', 'Acoustics', 'Workspace Layout'],
    },
  },
  {
    title: { id: 'Infrastruktur', en: 'Infrastructure' },
    description: {
      id: 'Persiapan lahan, galian, penguatan pondasi, saluran drainase, perkerasan akses, dan jaringan utilitas pendukung yang dirancang untuk usia pakai panjang.',
      en: 'Site preparation, excavation, foundation reinforcement, drainage, access paving, and supporting utility networks built for a long service life.',
    },
    tags: {
      id: ['Pondasi', 'Pekerjaan Tanah', 'Jalur Utilitas'],
      en: ['Foundations', 'Earthworks', 'Utility Paths'],
    },
  },
  {
    title: { id: 'Sistem HVAC', en: 'HVAC System' },
    description: {
      id: 'Sistem pendingin dan ventilasi untuk gedung komersial dan industri: chiller, AHU, pembagian zona suhu, dan distribusi udara yang dihitung per ruangan.',
      en: 'Cooling and ventilation for commercial and industrial buildings: chillers, air handling units, temperature zoning, and air distribution calculated room by room.',
    },
    tags: {
      id: ['Kenyamanan Termal', 'Filtrasi Udara', 'Efisiensi Energi'],
      en: ['Thermal Comfort', 'Air Filtration', 'Energy Efficiency'],
    },
  },
  {
    title: { id: 'Perakitan Panel Listrik', en: 'Electrical Panel Building' },
    description: {
      id: 'Perancangan, perakitan, dan pengujian panel kontrol tegangan rendah dan menengah, lemari switchgear, relay otomasi, serta pemutus arus — dikerjakan di workshop kami sendiri.',
      en: 'Design, assembly, and testing of low- and medium-voltage control panels, switchgear cabinets, automation relays, and circuit breakers — built in our own workshop.',
    },
    tags: {
      id: ['Switchgear Custom', 'Pembagian Beban', 'Uji Pabrik'],
      en: ['Custom Switchgear', 'Load Balancing', 'Factory Tested'],
    },
  },
  {
    title: { id: 'Integrasi Daya & Genset', en: 'Power & Generator Integration' },
    description: {
      id: 'Instalasi jaringan distribusi, genset cadangan, UPS, gardu, dan ATS/AMF supaya operasional tidak berhenti saat pasokan utama padam.',
      en: 'Distribution wiring, backup generators, UPS, substations, and ATS/AMF so operations keep running when the main supply drops.',
    },
    tags: {
      id: ['Daya Cadangan', 'Sambungan Jaringan', 'Proteksi Beban'],
      en: ['Backup Power', 'Grid Coupling', 'Overload Protection'],
    },
  },
  {
    title: { id: 'Instalasi Lampu Khusus', en: 'Special Lighting' },
    description: {
      id: 'Pencahayaan arsitektural, industri, dan area berisiko — dari sorot fasad sampai grid lampu bengkel berintensitas tinggi, mengikuti standar keselamatan dan efisiensi energi.',
      en: 'Architectural, industrial, and hazard-area lighting — from façade accents to high-lux workshop grids, meeting safety and energy-efficiency standards.',
    },
    tags: {
      id: ['Fasad Arsitektural', 'Industri Lux Tinggi', 'Integrasi LED'],
      en: ['Architectural Façade', 'High-Lux Industrial', 'LED Integration'],
    },
  },
  {
    title: { id: 'Instalasi Dalam & Luar Ruang', en: 'Indoor & Outdoor Installation' },
    description: {
      id: 'Pekerjaan mekanikal dan elektrikal untuk kondisi lapangan berat: tahan cuaca, tahan ledakan, dan tahan suhu tinggi.',
      en: 'Mechanical and electrical work built for harsh site conditions: weatherproof, explosion-proof, and high-temperature rated.',
    },
    tags: {
      id: ['Tahan Ledakan', 'Tahan Cuaca', 'Jalur Utilitas'],
      en: ['Explosion-Proof', 'Weatherproof', 'Utility Loops'],
    },
  },
  {
    title: { id: 'Pengolahan Air Limbah (STP)', en: 'Wastewater Treatment (STP)' },
    description: {
      id: 'Sistem filtrasi biologis dan mekanis, sewage treatment plant, grease trap, dan penyeimbang pH otomatis untuk memenuhi ketentuan lingkungan.',
      en: 'Biological and mechanical filtration, sewage treatment plants, grease traps, and automated pH balancing to meet environmental requirements.',
    },
    tags: {
      id: ['Sistem STP', 'Daur Ulang', 'Kepatuhan Lingkungan'],
      en: ['STP Systems', 'Water Recycling', 'Environmental Compliance'],
    },
  },
  {
    title: { id: 'Jaringan Air Bersih', en: 'Clean Water Network' },
    description: {
      id: 'Jaringan suplai air bersih bertekanan, rumah pompa, pencegah aliran balik, dan instalasi sanitasi untuk gedung komersial berlantai banyak.',
      en: 'Pressurised clean water supply networks, pump houses, backflow preventers, and sanitary installation for multi-storey commercial buildings.',
    },
    tags: {
      id: ['Jalur Sanitasi', 'Pompa Tekanan Tinggi', 'Jaringan Air Minum'],
      en: ['Sanitary Loops', 'High-Pressure Pumps', 'Potable Networks'],
    },
  },
];

/* Tiga tahap kerja MUJ, sesuai jawaban FAQ "alur kerja". */
export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: { id: 'Survei & Pengukuran', en: 'Survey & Measurement' },
    description: {
      id: 'Tim kami datang ke lokasi untuk mencatat kondisi bangunan, mengukur dimensi, dan memastikan apa yang sebenarnya dibutuhkan — sebelum apa pun digambar.',
      en: 'Our team visits the site to record existing conditions, measure dimensions, and pin down what is actually needed — before anything gets drawn.',
    },
  },
  {
    step: '02',
    title: { id: 'Desain 3D', en: '3D Design' },
    description: {
      id: 'Rencana interior atau eksterior divisualisasikan dalam 3D, supaya konsepnya bisa diperiksa dan diubah sebelum pekerjaan fisik dimulai.',
      en: 'The interior or exterior plan is visualised in 3D so the concept can be reviewed and changed before physical work starts.',
    },
  },
  {
    step: '03',
    title: { id: 'Pelaksanaan & Instalasi', en: 'Construction & Installation' },
    description: {
      id: 'Pekerjaan fisik dijalankan sesuai desain yang sudah disetujui — partisi, lantai, finishing — dilanjutkan instalasi elektrikal, plumbing, dan infrastruktur.',
      en: 'Physical work runs against the approved design — partitions, flooring, finishing — followed by electrical, plumbing, and infrastructure installation.',
    },
  },
];

/* Divisi: sektor beserta lingkup pekerjaannya.
 *
 * Halaman Layanan dulu memuat dua section yang menceritakan hierarki yang sama
 * — empat kartu sektor dengan chip singkat, lalu sepuluh kartu lingkup dalam
 * bentuk lengkap. Chip-nya memang ringkasan dari lingkup itu sendiri:
 * highlights Sipil persis judul tiga serviceDetails pertama.
 *
 * Pemetaannya ditulis lewat JUDUL lingkupnya, bukan indeks, supaya menyisipkan
 * atau mengurutkan ulang serviceDetails tidak diam-diam memindahkan pekerjaan
 * ke sektor yang salah. Judul yang salah ketik gagal saat build. */
const DIVISION_SCOPE: Record<SectorLayer, string[]> = {
  civil: ['Renovasi Rumah & Gudang', 'Fit Out Kantor', 'Infrastruktur'],
  electrical: ['Sistem HVAC', 'Perakitan Panel Listrik', 'Integrasi Daya & Genset'],
  mep: ['Instalasi Lampu Khusus', 'Instalasi Dalam & Luar Ruang'],
  plumbing: ['Pengolahan Air Limbah (STP)', 'Jaringan Air Bersih'],
};

export interface Division {
  sector: Sector;
  scope: ServiceDetail[];
}

export const divisions: Division[] = sectors.map((sector) => ({
  sector,
  scope: DIVISION_SCOPE[sector.layer].map((title) => {
    const detail = serviceDetails.find((candidate) => candidate.title.id === title);
    if (!detail) throw new Error(`Lingkup tidak ditemukan untuk divisi ${sector.layer}: ${title}`);
    return detail;
  }),
}));

/* Tiap lingkup harus masuk tepat satu divisi — kalau ada yang tertinggal saat
   menambah layanan baru, build yang memberi tahu, bukan pengunjung. */
const scoped = divisions.reduce((sum, division) => sum + division.scope.length, 0);
if (scoped !== serviceDetails.length) {
  throw new Error(`Divisi memuat ${scoped} lingkup, serviceDetails punya ${serviceDetails.length}`);
}

/* Syarat antar tahap.
 *
 * Ketiga deskripsi processSteps sebenarnya bicara soal syarat, bukan kegiatan:
 * "sebelum apa pun digambar", "sebelum pekerjaan fisik dimulai", "sesuai desain
 * yang sudah disetujui". Itu janji paling tajam di halaman ini, dan tiga kartu
 * sejajar menguburnya di kalimat ketiga masing-masing.
 *
 * Ditulis sebagai LARANGAN, bukan anjuran — "tidak ada yang digambar sebelum
 * survei selesai" mengikat, "kami mengukur dulu" tidak. Kalimatnya dibuat utuh
 * sendiri, tanpa kata ganti "ini", supaya bisa dibaca tanpa bergantung pada
 * posisinya di layar. Semuanya parafrase klausa yang sudah ada di processSteps,
 * bukan janji baru.
 *
 * Jumlahnya selalu satu lebih sedikit dari tahapannya; dijaga di bawah. */
export const processGates: Localized[] = [
  {
    id: 'Tidak ada yang digambar sebelum survei selesai.',
    en: 'Nothing gets drawn until the survey is done.',
  },
  {
    id: 'Tidak ada pekerjaan fisik sebelum desain disetujui klien.',
    en: 'No physical work starts until the client signs off the design.',
  },
];

if (processGates.length !== processSteps.length - 1) {
  throw new Error(
    `Syarat harus satu lebih sedikit dari tahap: ${processGates.length} vs ${processSteps.length}`,
  );
}
