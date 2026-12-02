import type { Localized } from '@/lib/i18n/localized';

export interface FaqItem {
  id: number;
  q: Localized;
  a: Localized;
}

export const generalQuestions: FaqItem[] = [
  {
    id: 1,
    q: {
      id: 'Apa itu PT. Multitech Utama Jaya?',
      en: 'What is PT. Multitech Utama Jaya?',
    },
    a: {
      id: 'PT. Multitech Utama Jaya, atau MUJ, adalah perusahaan konstruksi yang menyediakan jasa kontraktor umum — meliputi pekerjaan sipil, mekanikal, elektrikal, dan plumbing.',
      en: 'PT. Multitech Utama Jaya, or MUJ, is a construction company providing general contractor services — covering civil, mechanical, electrical, and plumbing work.',
    },
  },
  {
    id: 2,
    q: { id: 'Kapan MUJ didirikan?', en: 'When was MUJ established?' },
    a: {
      id: 'PT. Multitech Utama Jaya berdiri pada 17 November 2019.',
      en: 'PT. Multitech Utama Jaya was established on 17 November 2019.',
    },
  },
  {
    id: 3,
    q: { id: 'Apa saja layanan yang dikerjakan MUJ?', en: 'What services does MUJ provide?' },
    a: {
      id: 'MUJ mengerjakan pekerjaan sipil, sistem elektrikal, mekanikal elektrikal, dan plumbing — termasuk renovasi, fit out kantor, infrastruktur, perakitan panel, sistem HVAC, cabling, pengolahan air limbah, dan jaringan air bersih.',
      en: 'MUJ handles civil work, electrical systems, mechanical electrical, and plumbing — including renovation, office fit-out, infrastructure, panel building, HVAC systems, cabling, wastewater treatment, and clean water networks.',
    },
  },
  {
    id: 4,
    q: {
      id: 'Apakah MUJ punya dokumen legalitas perusahaan?',
      en: 'Does MUJ have complete legal documents?',
    },
    a: {
      id: 'Ya. Dokumen legalitas MUJ lengkap, meliputi Akta Notaris, Nomor Induk Berusaha (NIB), dan Nomor Pokok Wajib Pajak (NPWP).',
      en: 'Yes. MUJ holds complete legal documentation, including a Notarial Deed, Business Identification Number (NIB), and Taxpayer Identification Number (NPWP).',
    },
  },
  {
    id: 5,
    q: { id: 'Apa kekuatan utama MUJ?', en: 'What are MUJ’s main strengths?' },
    a: {
      id: 'Mutu hasil kerja, desain yang matang, pengalaman lintas sektor, dan komitmen pada kepuasan klien.',
      en: 'Build quality, considered design, cross-sector experience, and a commitment to client satisfaction.',
    },
  },
  {
    id: 6,
    q: { id: 'Apa yang membedakan MUJ?', en: 'What makes MUJ different?' },
    a: {
      id: 'MUJ didukung tenaga yang berpengalaman di bidangnya, memperhatikan detail proyek, dan fokus pada hasil yang bisa dipertanggungjawabkan untuk setiap klien.',
      en: 'MUJ is backed by people experienced in their own trade, pays attention to project detail, and focuses on results it can stand behind for every client.',
    },
  },
  {
    id: 7,
    q: { id: 'Di mana kantor MUJ?', en: 'Where is MUJ located?' },
    a: {
      id: 'Di Mediterania Regency Cikunir Blok C104–105, Jakamulya, Bekasi Selatan, Kota Bekasi, Jawa Barat.',
      en: 'At Mediterania Regency Cikunir Blok C104–105, Jakamulya, South Bekasi, Bekasi City, West Java.',
    },
  },
  {
    id: 8,
    q: { id: 'Bagaimana cara menghubungi MUJ?', en: 'How can I contact MUJ?' },
    a: {
      id: 'Lewat nomor telepon dan alamat email yang tercantum di halaman Kontak, atau kirim lingkup pekerjaan Anda melalui formulir permintaan penawaran — kami balas pada jam kerja.',
      en: 'Through the phone numbers and email addresses listed on the Contact page, or send your scope of work through the quote request form — we reply during working hours.',
    },
  },
];

export const detailQuestions: FaqItem[] = [
  {
    id: 101,
    q: { id: 'Pekerjaan sipil apa saja yang dikerjakan MUJ?', en: 'What civil work does MUJ do?' },
    a: {
      id: 'Renovasi rumah dan gudang, fit out kantor, serta pekerjaan infrastruktur seperti persiapan lahan, pondasi, dan drainase.',
      en: 'House and warehouse renovation, office fit-out, and infrastructure work such as site preparation, foundations, and drainage.',
    },
  },
  {
    id: 102,
    q: {
      id: 'Pekerjaan elektrikal apa saja yang dikerjakan MUJ?',
      en: 'What electrical work does MUJ do?',
    },
    a: {
      id: 'Sistem HVAC, perakitan dan pengujian panel listrik, serta integrasi pasokan daya termasuk genset cadangan dan ATS/AMF.',
      en: 'HVAC systems, electrical panel assembly and testing, and power supply integration including backup generators and ATS/AMF.',
    },
  },
  {
    id: 103,
    q: { id: 'Apa lingkup pekerjaan MEP di MUJ?', en: 'What does MUJ’s MEP scope cover?' },
    a: {
      id: 'Instalasi lampu khusus, pekerjaan mekanikal untuk area dalam dan luar ruang, serta cabling daya dan jaringan.',
      en: 'Special lighting installation, mechanical work for indoor and outdoor areas, and power and network cabling.',
    },
  },
  {
    id: 104,
    q: {
      id: 'Pekerjaan plumbing apa saja yang dikerjakan MUJ?',
      en: 'What plumbing work does MUJ do?',
    },
    a: {
      id: 'Pengolahan air limbah (STP) dan pemasangan jaringan air bersih, termasuk rumah pompa dan instalasi sanitasi.',
      en: 'Wastewater treatment (STP) and clean water network installation, including pump houses and sanitary fit-out.',
    },
  },
  {
    id: 105,
    q: { id: 'Apa visi MUJ?', en: 'What is MUJ’s vision?' },
    a: {
      id: 'Menjadi kontraktor yang dipercaya karena integritasnya, terus memperbaiki cara kerjanya, dan menempatkan kebutuhan klien di depan.',
      en: 'To be a contractor trusted for its integrity, that keeps improving how it works, and that puts client needs first.',
    },
  },
  {
    id: 106,
    q: { id: 'Apa misi MUJ?', en: 'What is MUJ’s mission?' },
    a: {
      id: 'Memberikan jasa kontraktor yang profesional dan andal: mengutamakan mutu, memenuhi harapan klien, menawarkan solusi desain dan konstruksi yang masuk akal, serta mengelola perusahaan secara efektif dan kompetitif.',
      en: 'Deliver professional, reliable contracting: prioritise quality, meet client expectations, offer sensible design and construction solutions, and run the company effectively and competitively.',
    },
  },
  {
    id: 107,
    q: { id: 'Apa nilai-nilai yang dipegang MUJ?', en: 'What are MUJ’s core values?' },
    a: {
      id: 'Fokus ke klien, profesionalisme, integritas, inovasi, keselamatan, dan mutu.',
      en: 'Client focus, professionalism, integrity, innovation, safety, and quality.',
    },
  },
  {
    id: 108,
    q: {
      id: 'Bagaimana MUJ menjaga kepuasan klien?',
      en: 'How does MUJ keep clients satisfied?',
    },
    a: {
      id: 'Dengan menjaga mutu bangunan, menyelesaikan proyek sesuai jadwal, menekan pemborosan biaya, dan memberi keleluasaan pada penyusunan anggaran.',
      en: 'By holding build quality, finishing on schedule, keeping cost waste down, and staying flexible on how the budget is structured.',
    },
  },
  {
    id: 109,
    q: { id: 'Proyek jenis apa saja yang sudah ditangani MUJ?', en: 'What project types has MUJ handled?' },
    a: {
      id: 'Hunian, kantor, makanan dan minuman, kesehatan, pabrik, perbankan, gudang, dan sektor komersial lainnya.',
      en: 'Residential, office, food and beverage, healthcare, factory, banking, warehouse, and other commercial sectors.',
    },
  },
  {
    id: 110,
    q: { id: 'Bagaimana alur kerja di MUJ?', en: 'What is MUJ’s workflow?' },
    a: {
      id: 'Tiga tahap: survei dan desain 3D, lalu pelaksanaan pekerjaan fisik, lalu instalasi sistem pendukung.',
      en: 'Three stages: survey and 3D design, then physical construction, then installation of supporting systems.',
    },
  },
  {
    id: 111,
    q: { id: 'Apa yang terjadi di tahap survei?', en: 'What happens during the survey stage?' },
    a: {
      id: 'Tim MUJ datang ke lokasi untuk mengumpulkan data penting, mengukur dan mencatat kondisi lapangan, menilai dimensi proyek, dan memastikan apa yang dibutuhkan serta disukai klien.',
      en: 'The MUJ team visits the site to gather the information that matters, measure and record site conditions, assess project dimensions, and confirm what the client needs and prefers.',
    },
  },
  {
    id: 112,
    q: {
      id: 'Kenapa desain 3D penting dalam prosesnya?',
      en: 'Why does 3D design matter in the process?',
    },
    a: {
      id: 'Desain 3D membuat rencana interior atau eksterior terlihat sebelum pekerjaan fisik dimulai. Klien bisa memahami konsep akhirnya dengan jelas dan meminta penyesuaian sebelum ada biaya yang terpakai.',
      en: '3D design makes the interior or exterior plan visible before physical work starts. The client can see the end result clearly and ask for changes before any cost is committed.',
    },
  },
  {
    id: 113,
    q: { id: 'Apa yang dikerjakan di tahap pelaksanaan?', en: 'What happens during construction?' },
    a: {
      id: 'Tim MUJ mengerjakan pekerjaan fisik sesuai desain yang disetujui — memasang partisi, mengganti lantai, mengecat dinding, memasang furnitur, menata pencahayaan, dan melengkapi kebutuhan konstruksi lainnya.',
      en: 'The MUJ team carries out the physical work against the approved design — building partitions, replacing flooring, painting walls, installing furniture, arranging lighting, and completing the remaining construction items.',
    },
  },
  {
    id: 114,
    q: { id: 'Apa saja yang termasuk tahap instalasi?', en: 'What does the installation stage include?' },
    a: {
      id: 'Pemasangan infrastruktur, sistem elektrikal, sistem plumbing, dan elemen lain sesuai desain dan spesifikasi yang disetujui.',
      en: 'Installation of infrastructure, electrical systems, plumbing systems, and other elements per the approved design and specifications.',
    },
  },
  {
    id: 115,
    q: { id: 'Proyek apa saja yang ada di portofolio MUJ?', en: 'What is in MUJ’s portfolio?' },
    a: {
      id: 'Antara lain Fit Out CSUL Office di TMT Building, Renovasi Workshop TUE Balikpapan, Instalasi AC kantor di Balikpapan, Instalasi Hydrant di Pekanbaru, Fit Out Interior Hyundai BSD, Renovasi Gudang Bekasi, Fit Out Customer Service Yogyakarta, Fit Out Epiroc Office Jakarta, Fit Out Restoran Cibubur, dan Renovasi Rumah Cibubur Country.',
      en: 'Among others: CSUL Office fit-out at TMT Building, TUE Workshop renovation in Balikpapan, office AC installation in Balikpapan, hydrant installation in Pekanbaru, Hyundai BSD interior fit-out, Bekasi warehouse renovation, Yogyakarta customer service fit-out, Epiroc Office Jakarta fit-out, Cibubur restaurant fit-out, and Cibubur Country house renovation.',
    },
  },
  {
    id: 116,
    q: { id: 'Siapa saja klien MUJ?', en: 'Who are MUJ’s clients?' },
    a: {
      id: 'Beberapa klien yang tercatat di company profile MUJ: Trakindo, Hilti, Sarana Mulya Logistics, Altrak 1978, Ninja Xpress, Tokopedia, VADS, Epiroc, Hyundai, STS, dan Burger Lumer.',
      en: 'Clients listed in MUJ’s company profile include Trakindo, Hilti, Sarana Mulya Logistics, Altrak 1978, Ninja Xpress, Tokopedia, VADS, Epiroc, Hyundai, STS, and Burger Lumer.',
    },
  },
];

/* Gabungan kedua kelompok untuk blok FAQPage JSON-LD. Id-nya dibuat tidak
   bertabrakan (1-8 dan 101-116) supaya bisa dipakai sebagai key React dan
   id DOM di satu halaman yang memuat dua akordeon. */
export const faqItems: FaqItem[] = [...generalQuestions, ...detailQuestions];

/* Bab. Pembagian lama "umum" vs "detail" tidak pernah berarti apa-apa: lingkup
   sipil/elektrikal/MEP/plumbing masuk "detail", sementara "apa saja layanan
   MUJ" masuk "umum"; visi, misi, dan nilai juga terdampar di "detail".

   Bab dirujuk lewat id, bukan dengan memindahkan objeknya, supaya teks tanya
   jawabnya tidak tersentuh sama sekali — teks itu juga yang dipakai
   faqJsonLd. Id yang salah ketik gagal saat build, bukan diam-diam hilang. */
export type FaqChapterKey = 'company' | 'scope' | 'process' | 'principles';

export interface FaqChapter {
  key: FaqChapterKey;
  /** Bab ini urutan langkah, bukan kumpulan pertanyaan lepas. */
  sequential?: boolean;
  items: FaqItem[];
}

const CHAPTER_IDS: { key: FaqChapterKey; sequential?: boolean; ids: number[] }[] = [
  { key: 'company', ids: [1, 2, 4, 5, 6, 7, 8] },
  { key: 'scope', ids: [3, 101, 102, 103, 104, 109] },
  { key: 'process', sequential: true, ids: [110, 111, 112, 113, 114] },
  { key: 'principles', ids: [105, 106, 107, 108, 115, 116] },
];

export const faqChapters: FaqChapter[] = CHAPTER_IDS.map(({ key, sequential, ids }) => ({
  key,
  sequential,
  items: ids.map((id) => {
    const item = faqItems.find((candidate) => candidate.id === id);
    if (!item) throw new Error(`FAQ item not found: ${id}`);
    return item;
  }),
}));

/* Tiap pertanyaan harus masuk tepat satu bab — kalau ada yang tertinggal saat
   menambah pertanyaan baru, build yang memberi tahu, bukan pengunjung. */
const assigned = faqChapters.flatMap((chapter) => chapter.items.length);
if (assigned.reduce((sum, n) => sum + n, 0) !== faqItems.length) {
  throw new Error('FAQ: jumlah pertanyaan di bab tidak sama dengan faqItems');
}
