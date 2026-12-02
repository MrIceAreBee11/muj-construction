import type { Localized } from '@/lib/i18n/localized';

/* Kunci kategori, bukan teksnya. Labelnya diambil dari kamus
   (dict.projects.categories) supaya lima label tidak ditulis ulang 20 kali. */
export type ProjectCategory = 'fitout' | 'warehouse' | 'commercial' | 'mep' | 'residential';

/* Pulau tempat proyek dikerjakan. Copy di beberapa halaman mengklaim "Jawa,
   Kalimantan, dan Sumatra"; ini yang membuat klaim itu bisa diperiksa. */
export type Island = 'jawa' | 'kalimantan' | 'sumatra';

export interface ProjectHighlight {
  imageUrl: string;
  location: Localized;
  stats: Localized;
}

export interface Project {
  /** Kunci stabil untuk memilih proyek tanpa bergantung pada teks. */
  key: string;
  bgImage: string;
  headline: Localized;
  description: Localized;
  location: Localized;
  /* Nama kota yang sudah dinormalkan. `location` ditulis bebas untuk dibaca
     manusia — "Jakarta", "TMT Building, Jakarta", "Cibubur, Jawa Barat" — jadi
     tidak bisa dipakai menghitung. Badge "9 kota" di hero dulu dihitung tangan;
     dengan field ini ia diturunkan dan ikut berubah kalau proyek bertambah. */
  city: string;
  island: Island;
  category: ProjectCategory;
  subProjects: ProjectHighlight[];
}

/* Dua puluh proyek yang benar-benar dikerjakan MUJ. Fotonya ada di
   public/projects/<nama folder>/{1,2,3}.jpg — nama folder mengandung spasi dan
   tanda kurung, jadi jangan diubah tanpa ikut merename foldernya.
 */
export const projects: Project[] = [
  {
    key: 'warehouse-depok',
    bgImage: '/projects/Civil, electrical, LAN cabling warehouse (Depok)/1.jpg',
    headline: {
      id: 'Gudang Depok — Sipil, Elektrikal & LAN',
      en: 'Depok Warehouse — Civil, Electrical & LAN',
    },
    description: {
      id: 'Pekerjaan struktur sipil, panel distribusi daya, dan cabling jaringan terstruktur untuk fasilitas logistik modern.',
      en: 'Civil structural work, power distribution panels, and structured network cabling for a modern logistics facility.',
    },
    location: { id: 'Depok, Jawa Barat', en: 'Depok, West Java' },
    city: 'Depok',
    island: 'jawa',
    category: 'warehouse',
    subProjects: [
      {
        imageUrl: '/projects/Civil, electrical, LAN cabling warehouse (Depok)/1.jpg',
        location: { id: 'Tampak Luar', en: 'Exterior' },
        stats: { id: 'Struktur utama & fasad', en: 'Main structure & façade' },
      },
      {
        imageUrl: '/projects/Civil, electrical, LAN cabling warehouse (Depok)/2.jpg',
        location: { id: 'Sistem Elektrikal', en: 'Electrical System' },
        stats: { id: 'Panel board custom', en: 'Custom panel board' },
      },
      {
        imageUrl: '/projects/Civil, electrical, LAN cabling warehouse (Depok)/3.jpg',
        location: { id: 'Infrastruktur LAN', en: 'LAN Infrastructure' },
        stats: { id: 'Manajemen kabel terstruktur', en: 'Structured cable management' },
      },
    ],
  },
  {
    key: 'coworking-smun08',
    bgImage: '/projects/Co-Working space SMUN 08 (Alumni)/1.jpg',
    headline: {
      id: 'Co-Working Space Alumni SMUN 08',
      en: 'SMUN 08 Alumni Co-Working Space',
    },
    description: {
      id: 'Ruang kerja bersama untuk pertemuan komunitas, memadukan area kolaborasi terbuka dengan aksen interior modern.',
      en: 'A shared workspace for community gatherings, combining open collaboration areas with modern interior accents.',
    },
    location: { id: 'Jakarta', en: 'Jakarta' },
    city: 'Jakarta',
    island: 'jawa',
    category: 'commercial',
    subProjects: [
      {
        imageUrl: '/projects/Co-Working space SMUN 08 (Alumni)/1.jpg',
        location: { id: 'Area Lounge', en: 'Lounge Area' },
        stats: { id: 'Tempat duduk kolaboratif', en: 'Collaborative seating' },
      },
      {
        imageUrl: '/projects/Co-Working space SMUN 08 (Alumni)/2.jpg',
        location: { id: 'Ruang Rapat', en: 'Meeting Rooms' },
        stats: { id: 'Sekat akustik & papan tulis', en: 'Acoustic separation & boards' },
      },
      {
        imageUrl: '/projects/Co-Working space SMUN 08 (Alumni)/3.jpg',
        location: { id: 'Pantry & Kafetaria', en: 'Pantry & Cafeteria' },
        stats: { id: 'Countertop & kabinet custom', en: 'Custom countertops & cabinetry' },
      },
    ],
  },
  {
    key: 'csul-tmt',
    bgImage: '/projects/Fit Out CSUL Office, TMT Building/1.jpg',
    headline: {
      id: 'Fit Out CSUL Office — TMT Building',
      en: 'CSUL Office Fit-Out — TMT Building',
    },
    description: {
      id: 'Fit out kantor menyeluruh: partisi akustik custom, pencahayaan dekoratif, dan penataan workstation yang ergonomis.',
      en: 'Complete office fit-out: custom acoustic partitions, decorative lighting, and an ergonomic workstation layout.',
    },
    location: { id: 'TMT Building, Jakarta', en: 'TMT Building, Jakarta' },
    city: 'Jakarta',
    island: 'jawa',
    category: 'fitout',
    subProjects: [
      {
        imageUrl: '/projects/Fit Out CSUL Office, TMT Building/1.jpg',
        location: { id: 'Resepsionis', en: 'Reception' },
        stats: { id: 'Dinding merek di lobi', en: 'Branded reception wall' },
      },
      {
        imageUrl: '/projects/Fit Out CSUL Office, TMT Building/2.jpg',
        location: { id: 'Zona Workstation', en: 'Workstation Zone' },
        stats: { id: 'Tata terbuka & cabling', en: 'Open-plan layout & cabling' },
      },
      {
        imageUrl: '/projects/Fit Out CSUL Office, TMT Building/3.jpg',
        location: { id: 'Lounge Eksekutif', en: 'Executive Lounge' },
        stats: { id: 'Finishing kelas korporat', en: 'Corporate-grade finishing' },
      },
    ],
  },
  {
    key: 'cs-yogyakarta',
    bgImage: '/projects/Fit Out Customer Service (Jogjakarta)/1.jpg',
    headline: {
      id: 'Fit Out Pusat Layanan Pelanggan Yogyakarta',
      en: 'Yogyakarta Customer Service Centre Fit-Out',
    },
    description: {
      id: 'Ruang pusat layanan yang ditata ergonomis supaya perputaran kerja staf layanan pelanggan tetap efisien sepanjang hari.',
      en: 'A service centre laid out ergonomically so customer service staff keep working efficiently through the day.',
    },
    location: { id: 'Yogyakarta', en: 'Yogyakarta' },
    city: 'Yogyakarta',
    island: 'jawa',
    category: 'fitout',
    subProjects: [
      {
        imageUrl: '/projects/Fit Out Customer Service (Jogjakarta)/1.jpg',
        location: { id: 'Lobi Meja Layanan', en: 'Service Desk Lobby' },
        stats: { id: 'Alur meja yang dioptimalkan', en: 'Optimised desk routing' },
      },
      {
        imageUrl: '/projects/Fit Out Customer Service (Jogjakarta)/2.jpg',
        location: { id: 'Area Istirahat Staf', en: 'Staff Breakout Area' },
        stats: { id: 'Lounge & pantry', en: 'Lounge & pantry' },
      },
      {
        imageUrl: '/projects/Fit Out Customer Service (Jogjakarta)/3.jpg',
        location: { id: 'Backoffice', en: 'Back Office' },
        stats: { id: 'Cabling terstruktur & titik daya', en: 'Structured cabling & power points' },
      },
    ],
  },
  {
    key: 'epiroc-jakarta',
    bgImage: '/projects/Fit Out Epiroc Office (Jakarta)/1.jpg',
    headline: { id: 'Fit Out Kantor Epiroc Jakarta', en: 'Epiroc Office Fit-Out Jakarta' },
    description: {
      id: 'Fit out kantor pusat dengan penanganan akustik khusus dan sistem pengaturan suhu yang terkendali per zona.',
      en: 'Head office fit-out with dedicated acoustic treatment and climate control managed per zone.',
    },
    location: { id: 'Jakarta', en: 'Jakarta' },
    city: 'Jakarta',
    island: 'jawa',
    category: 'fitout',
    subProjects: [
      {
        imageUrl: '/projects/Fit Out Epiroc Office (Jakarta)/1.jpg',
        location: { id: 'Ruang Rapat Utama', en: 'Boardroom' },
        stats: { id: 'Panel dinding kaca akustik', en: 'Glass acoustic wall panels' },
      },
      {
        imageUrl: '/projects/Fit Out Epiroc Office (Jakarta)/2.jpg',
        location: { id: 'Zona Kolaborasi', en: 'Collaboration Zone' },
        stats: { id: 'Meja kerja fleksibel', en: 'Flexible workbenches' },
      },
      {
        imageUrl: '/projects/Fit Out Epiroc Office (Jakarta)/3.jpg',
        location: { id: 'Koridor Utama', en: 'Main Hallway' },
        stats: { id: 'Detail dinding identitas merek', en: 'Brand identity wall detail' },
      },
    ],
  },
  {
    key: 'hyundai-bsd',
    bgImage: '/projects/Fit Out Interior (Hyundai BSD)/1.jpg',
    headline: {
      id: 'Fit Out Interior Showroom Hyundai BSD',
      en: 'Hyundai BSD Showroom Interior Fit-Out',
    },
    description: {
      id: 'Ruang ritel otomotif dengan tampilan bersih, detail bersudut rapi, dan sistem pencahayaan galeri.',
      en: 'An automotive retail space with clean lines, tidy detailing, and gallery-grade lighting.',
    },
    location: { id: 'BSD, Tangerang', en: 'BSD, Tangerang' },
    city: 'Tangerang',
    island: 'jawa',
    category: 'fitout',
    subProjects: [
      {
        imageUrl: '/projects/Fit Out Interior (Hyundai BSD)/1.jpg',
        location: { id: 'Showroom Utama', en: 'Main Showroom' },
        stats: { id: 'Lantai glossy & lampu sorot', en: 'High-gloss floor & spotlights' },
      },
      {
        imageUrl: '/projects/Fit Out Interior (Hyundai BSD)/2.jpg',
        location: { id: 'Area Konsultasi', en: 'Consultation Area' },
        stats: { id: 'Partisi kaca & unit meja', en: 'Glass partitions & desk units' },
      },
      {
        imageUrl: '/projects/Fit Out Interior (Hyundai BSD)/3.jpg',
        location: { id: 'Lounge Serah Terima', en: 'Delivery Lounge' },
        stats: { id: 'Bay penyerahan unit', en: 'Vehicle handover bay' },
      },
    ],
  },
  {
    key: 'restoran-cibubur',
    bgImage: '/projects/Fit Out Interior Restaurant (Cibubur)/1.jpg',
    headline: { id: 'Fit Out Interior Restoran Cibubur', en: 'Cibubur Restaurant Interior Fit-Out' },
    description: {
      id: 'Ruang makan bersuasana hangat dengan panel kayu custom, pencahayaan meja, dan zona dapur komersial.',
      en: 'A warm dining room with custom timber panelling, table lighting, and commercial kitchen zones.',
    },
    location: { id: 'Cibubur, Jakarta Timur', en: 'Cibubur, East Jakarta' },
    city: 'Cibubur',
    island: 'jawa',
    category: 'commercial',
    subProjects: [
      {
        imageUrl: '/projects/Fit Out Interior Restaurant (Cibubur)/1.jpg',
        location: { id: 'Area Makan', en: 'Dining Floor' },
        stats: { id: 'Booth & panel kayu custom', en: 'Custom booths & timber panels' },
      },
      {
        imageUrl: '/projects/Fit Out Interior Restaurant (Cibubur)/2.jpg',
        location: { id: 'Bar', en: 'Bar Counter' },
        stats: { id: 'Countertop batu alam', en: 'Polished stone countertop' },
      },
      {
        imageUrl: '/projects/Fit Out Interior Restaurant (Cibubur)/3.jpg',
        location: { id: 'Dapur & HVAC', en: 'Kitchen & HVAC' },
        stats: { id: 'Sistem ventilasi komersial', en: 'Commercial ventilation system' },
      },
    ],
  },
  {
    key: 'bukalapak-cs-yogyakarta',
    bgImage: '/projects/Fit out CS Office Bukalapak (Jogjakarta)/1.jpg',
    headline: {
      id: 'Fit Out CS Office Bukalapak Yogyakarta',
      en: 'Bukalapak CS Office Fit-Out Yogyakarta',
    },
    description: {
      id: 'Pusat layanan pelanggan bernuansa warna Bukalapak, dengan meja modular dan jaringan LAN berkecepatan tinggi.',
      en: 'A customer service hub in Bukalapak’s colours, with modular desks and a high-speed LAN.',
    },
    location: { id: 'Yogyakarta', en: 'Yogyakarta' },
    city: 'Yogyakarta',
    island: 'jawa',
    category: 'fitout',
    subProjects: [
      {
        imageUrl: '/projects/Fit out CS Office Bukalapak (Jogjakarta)/1.jpg',
        location: { id: 'Area Kerja Utama', en: 'Main Working Bay' },
        stats: { id: 'Workstation modular & wiring', en: 'Modular workstations & wiring' },
      },
      {
        imageUrl: '/projects/Fit out CS Office Bukalapak (Jogjakarta)/2.jpg',
        location: { id: 'Ruang Supervisor', en: 'Supervisor Cabins' },
        stats: { id: 'Kabin kaca akustik', en: 'Glass acoustic cabins' },
      },
      {
        imageUrl: '/projects/Fit out CS Office Bukalapak (Jogjakarta)/3.jpg',
        location: { id: 'Ruang Server & Rak', en: 'Server & Rack Room' },
        stats: { id: 'Cabling terstruktur & pendinginan', en: 'Structured cabling & cooling' },
      },
    ],
  },
  {
    key: 'tokopedia-cs-yogyakarta',
    bgImage: '/projects/Fit out CS Office Tokopedia (Jogjakarta)/1.jpg',
    headline: {
      id: 'Fit Out CS Office Tokopedia Yogyakarta',
      en: 'Tokopedia CS Office Fit-Out Yogyakarta',
    },
    description: {
      id: 'Kantor operasional dengan plafon terbuka, tata ruang lapang, dan beberapa area istirahat untuk tim shift.',
      en: 'An operations office with exposed ceilings, a roomy layout, and several breakout areas for shift teams.',
    },
    location: { id: 'Yogyakarta', en: 'Yogyakarta' },
    city: 'Yogyakarta',
    island: 'jawa',
    category: 'fitout',
    subProjects: [
      {
        imageUrl: '/projects/Fit out CS Office Tokopedia (Jogjakarta)/1.jpg',
        location: { id: 'Ruang Kerja', en: 'Workspace' },
        stats: { id: 'Sistem meja kolaboratif', en: 'Collaborative bench systems' },
      },
      {
        imageUrl: '/projects/Fit out CS Office Tokopedia (Jogjakarta)/2.jpg',
        location: { id: 'Area Istirahat', en: 'Breakout Area' },
        stats: { id: 'Zona santai & beanbag', en: 'Relax zone & beanbags' },
      },
      {
        imageUrl: '/projects/Fit out CS Office Tokopedia (Jogjakarta)/3.jpg',
        location: { id: 'Ruang Konferensi', en: 'Conference Room' },
        stats: { id: 'Panel display & audio', en: 'Display & audio panels' },
      },
    ],
  },
  {
    key: 'ac-balikpapan',
    bgImage: '/projects/Instalasi AC Office (Balikpapan)/1.jpg',
    headline: {
      id: 'Instalasi AC Kantor Balikpapan',
      en: 'Office AC Installation Balikpapan',
    },
    description: {
      id: 'Perancangan sistem pendingin terpusat, pemasangan ducting, dan pengujian aliran udara untuk fasilitas berlantai banyak.',
      en: 'Central cooling design, ductwork installation, and airflow testing for a multi-storey facility.',
    },
    location: { id: 'Balikpapan', en: 'Balikpapan' },
    city: 'Balikpapan',
    island: 'kalimantan',
    category: 'mep',
    subProjects: [
      {
        imageUrl: '/projects/Instalasi AC Office (Balikpapan)/1.jpg',
        location: { id: 'Unit Chiller / Kompresor', en: 'Chiller / Compressor Unit' },
        stats: { id: 'Platform kompresor luar', en: 'Outdoor compressor platform' },
      },
      {
        imageUrl: '/projects/Instalasi AC Office (Balikpapan)/2.jpg',
        location: { id: 'Jalur Ducting Utama', en: 'Main Ductwork' },
        stats: { id: 'Ducting berinsulasi', en: 'Insulated air ducts' },
      },
      {
        imageUrl: '/projects/Instalasi AC Office (Balikpapan)/3.jpg',
        location: { id: 'Uji Sistem Diffuser', en: 'Diffuser System Test' },
        stats: { id: 'Uji aliran udara plafon', en: 'Ceiling airflow test' },
      },
    ],
  },
  {
    key: 'hydrant-pekanbaru',
    bgImage: '/projects/Instalasi Hydrant (Pekanbaru)/1.jpg',
    headline: {
      id: 'Instalasi Sistem Hydrant Pekanbaru',
      en: 'Fire Hydrant System Installation Pekanbaru',
    },
    description: {
      id: 'Infrastruktur keselamatan kebakaran: perpipaan hydrant bertekanan, pompa elektrik dan diesel, tangki suplai, dan sambungan alarm.',
      en: 'Fire safety infrastructure: pressurised hydrant pipework, electric and diesel pumps, supply tank, and alarm hookups.',
    },
    location: { id: 'Pekanbaru, Riau', en: 'Pekanbaru, Riau' },
    city: 'Pekanbaru',
    island: 'sumatra',
    category: 'mep',
    subProjects: [
      {
        imageUrl: '/projects/Instalasi Hydrant (Pekanbaru)/1.jpg',
        location: { id: 'Rumah Pompa', en: 'Pump Station' },
        stats: { id: 'Pompa kebakaran elektrik & diesel', en: 'Electric & diesel fire pumps' },
      },
      {
        imageUrl: '/projects/Instalasi Hydrant (Pekanbaru)/2.jpg',
        location: { id: 'Jalur Pipa Hydrant', en: 'Hydrant Piping Loop' },
        stats: { id: 'Pipa las bertekanan tinggi', en: 'High-pressure welded pipes' },
      },
      {
        imageUrl: '/projects/Instalasi Hydrant (Pekanbaru)/3.jpg',
        location: { id: 'Pillar Hydrant Luar', en: 'Outdoor Hydrant Pillar' },
        stats: { id: 'Pillar & box selang terpasang', en: 'Pillar & hose box installed' },
      },
    ],
  },
  {
    key: 'panel-genset-yogyakarta',
    bgImage: '/projects/Instalasi panel & genset Bukalapak Office (Jogjakarta)/1.jpg',
    headline: {
      id: 'Instalasi Panel & Genset Yogyakarta',
      en: 'Panel & Generator Installation Yogyakarta',
    },
    description: {
      id: 'Integrasi daya cadangan: genset diesel berkanopi kedap suara, panel distribusi, dan automatic transfer switch.',
      en: 'Backup power integration: sound-insulated diesel generator, distribution panels, and automatic transfer switches.',
    },
    location: { id: 'Yogyakarta', en: 'Yogyakarta' },
    city: 'Yogyakarta',
    island: 'jawa',
    category: 'mep',
    subProjects: [
      {
        imageUrl: '/projects/Instalasi panel & genset Bukalapak Office (Jogjakarta)/1.jpg',
        location: { id: 'Bay Genset', en: 'Generator Bay' },
        stats: { id: 'Genset kanopi kedap suara', en: 'Soundproof canopy generator' },
      },
      {
        imageUrl: '/projects/Instalasi panel & genset Bukalapak Office (Jogjakarta)/2.jpg',
        location: { id: 'Panel Distribusi', en: 'Distribution Panels' },
        stats: { id: 'Panel kontrol ATS/AMF', en: 'ATS/AMF control panel' },
      },
      {
        imageUrl: '/projects/Instalasi panel & genset Bukalapak Office (Jogjakarta)/3.jpg',
        location: { id: 'Sistem Pembumian', en: 'Earthing System' },
        stats: { id: 'Susunan grounding rod', en: 'Grounding rod arrays' },
      },
    ],
  },
  {
    key: 'panel-tangki-banjarmasin',
    bgImage: '/projects/Panel Warehouse dan instalasi tangki solar & oil (Banjarmasin)/1.jpg',
    headline: {
      id: 'Panel & Sistem Tangki Solar Banjarmasin',
      en: 'Panel & Fuel Tank System Banjarmasin',
    },
    description: {
      id: 'Pekerjaan mekanikal berat: tangki bahan bakar, jalur suplai oli, dan panel listrik industri untuk kompleks gudang.',
      en: 'Heavy mechanical work: fuel storage tanks, oil supply lines, and industrial electrical panels for a warehouse complex.',
    },
    location: { id: 'Banjarmasin', en: 'Banjarmasin' },
    city: 'Banjarmasin',
    island: 'kalimantan',
    category: 'warehouse',
    subProjects: [
      {
        imageUrl: '/projects/Panel Warehouse dan instalasi tangki solar & oil (Banjarmasin)/1.jpg',
        location: { id: 'Pemasangan Tangki Solar', en: 'Fuel Tank Installation' },
        stats: { id: 'Tangki dinding ganda', en: 'Double-wall storage tank' },
      },
      {
        imageUrl: '/projects/Panel Warehouse dan instalasi tangki solar & oil (Banjarmasin)/2.jpg',
        location: { id: 'Jalur Pipa Oli', en: 'Oil Pipeline' },
        stats: { id: 'Pipa baja anti bocor', en: 'Leak-proof steel piping' },
      },
      {
        imageUrl: '/projects/Panel Warehouse dan instalasi tangki solar & oil (Banjarmasin)/3.jpg',
        location: { id: 'Panel Konsol Kontrol', en: 'Control Console Panel' },
        stats: { id: 'Kontrol pompa & sensor', en: 'Pump control & sensors' },
      },
    ],
  },
  {
    key: 'hilti-nusantara',
    bgImage: '/projects/Renovasi Nusantara Office HILTI/1.jpg',
    headline: {
      id: 'Renovasi Kantor HILTI Nusantara',
      en: 'HILTI Nusantara Office Renovation',
    },
    description: {
      id: 'Renovasi berspesifikasi tinggi: warna identitas HILTI, rak display beban berat, dan penataan ruang kerja baru.',
      en: 'High-spec renovation: HILTI brand colours, heavy-duty display racking, and a reworked office layout.',
    },
    location: { id: 'Jakarta', en: 'Jakarta' },
    city: 'Jakarta',
    island: 'jawa',
    category: 'commercial',
    subProjects: [
      {
        imageUrl: '/projects/Renovasi Nusantara Office HILTI/1.jpg',
        location: { id: 'Showroom Produk', en: 'Product Showroom' },
        stats: { id: 'Rak display beban berat', en: 'Heavy-duty display racking' },
      },
      {
        imageUrl: '/projects/Renovasi Nusantara Office HILTI/2.jpg',
        location: { id: 'Ruang Kerja Terbuka', en: 'Open Office' },
        stats: { id: 'Karpet baru & lampu linear', en: 'New carpeting & linear lights' },
      },
      {
        imageUrl: '/projects/Renovasi Nusantara Office HILTI/3.jpg',
        location: { id: 'Lobi Resepsionis', en: 'Reception Lobby' },
        stats: { id: 'Signage pintu masuk', en: 'Entrance signage' },
      },
    ],
  },
  {
    key: 'rumah-bahari',
    bgImage: '/projects/Renovasi Rumah Bahari/1.jpg',
    headline: { id: 'Renovasi Rumah Bahari', en: 'Bahari House Renovation' },
    description: {
      id: 'Penataan ulang tata ruang rumah Bahari, pembaruan fasad, dan penambahan bukaan agar cahaya alami masuk lebih banyak.',
      en: 'Reworking the layout of the Bahari house, refreshing the façade, and adding openings so more daylight gets in.',
    },
    location: { id: 'Jakarta', en: 'Jakarta' },
    city: 'Jakarta',
    island: 'jawa',
    category: 'residential',
    subProjects: [
      {
        imageUrl: '/projects/Renovasi Rumah Bahari/1.jpg',
        location: { id: 'Fasad Depan', en: 'Front Façade' },
        stats: { id: 'Dinding luar minimalis', en: 'Minimalist outer wall' },
      },
      {
        imageUrl: '/projects/Renovasi Rumah Bahari/2.jpg',
        location: { id: 'Ruang Keluarga', en: 'Living Room' },
        stats: { id: 'Lantai granit & plafon gypsum', en: 'Granite floors & gypsum ceiling' },
      },
      {
        imageUrl: '/projects/Renovasi Rumah Bahari/3.jpg',
        location: { id: 'Teras Belakang', en: 'Rear Terrace' },
        stats: { id: 'Decking kayu & dinding taman', en: 'Timber decking & garden wall' },
      },
    ],
  },
  {
    key: 'cibubur-country',
    bgImage: '/projects/Renovasi Rumah Cibubur Country/1.jpg',
    headline: {
      id: 'Renovasi Rumah Cibubur Country',
      en: 'Cibubur Country House Renovation',
    },
    description: {
      id: 'Pemulihan rumah dengan perbaikan rangka plafon, unit dry kitchen custom, dan penataan ruang makan yang lebih lapang.',
      en: 'House restoration with repaired ceiling trusses, a custom dry kitchen, and a roomier dining layout.',
    },
    location: { id: 'Cibubur, Jawa Barat', en: 'Cibubur, West Java' },
    city: 'Cibubur',
    island: 'jawa',
    category: 'residential',
    subProjects: [
      {
        imageUrl: '/projects/Renovasi Rumah Cibubur Country/1.jpg',
        location: { id: 'Pintu Masuk & Kanopi', en: 'Entrance & Portico' },
        stats: { id: 'Pintu & rangka kanopi custom', en: 'Custom door & canopy frame' },
      },
      {
        imageUrl: '/projects/Renovasi Rumah Cibubur Country/2.jpg',
        location: { id: 'Dapur & Kabinet', en: 'Kitchen & Cabinetry' },
        stats: { id: 'Kabinet & perangkat modern', en: 'Modern cabinetry & appliances' },
      },
      {
        imageUrl: '/projects/Renovasi Rumah Cibubur Country/3.jpg',
        location: { id: 'Koridor Lantai Atas', en: 'Upper Floor Hallway' },
        stats: { id: 'Railing baja & lantai kayu', en: 'Steel balustrade & hardwood floor' },
      },
    ],
  },
  {
    key: 'penrose-bekasi',
    bgImage: '/projects/Renovasi Rumah Penrose Bekasi/1.jpg',
    headline: { id: 'Renovasi Rumah Penrose Bekasi', en: 'Penrose Bekasi House Renovation' },
    description: {
      id: 'Peningkatan rumah dua lantai: penguatan struktur, tangga custom, dan perbaikan alur sirkulasi antar ruang.',
      en: 'Two-storey house upgrade: structural reinforcement, a custom staircase, and better circulation between rooms.',
    },
    location: { id: 'Bekasi, Jawa Barat', en: 'Bekasi, West Java' },
    city: 'Bekasi',
    island: 'jawa',
    category: 'residential',
    subProjects: [
      {
        imageUrl: '/projects/Renovasi Rumah Penrose Bekasi/1.jpg',
        location: { id: 'Fasad Luar', en: 'Outer Façade' },
        stats: { id: 'Tekstur monokrom & pencahayaan', en: 'Monochrome textures & lighting' },
      },
      {
        imageUrl: '/projects/Renovasi Rumah Penrose Bekasi/2.jpg',
        location: { id: 'Ruang Keluarga', en: 'Living Area' },
        stats: { id: 'Tata ruang konsep terbuka', en: 'Open-concept layout' },
      },
      {
        imageUrl: '/projects/Renovasi Rumah Penrose Bekasi/3.jpg',
        location: { id: 'Kamar Mandi', en: 'Bathrooms' },
        stats: { id: 'Sanitary & keramik', en: 'Sanitaryware & tiling' },
      },
    ],
  },
  {
    key: 'warehouse-bekasi',
    bgImage: '/projects/Renovasi Warehouse (Bekasi)/1.jpg',
    headline: { id: 'Renovasi Gudang Industri Bekasi', en: 'Bekasi Industrial Warehouse Renovation' },
    description: {
      id: 'Peningkatan gudang industri: penguatan rangka baja kuda-kuda dan pengerasan lantai beton untuk beban alat berat.',
      en: 'Industrial warehouse upgrade: steel truss reinforcement and concrete floor hardening for heavy equipment loads.',
    },
    location: { id: 'Bekasi, Jawa Barat', en: 'Bekasi, West Java' },
    city: 'Bekasi',
    island: 'jawa',
    category: 'warehouse',
    subProjects: [
      {
        imageUrl: '/projects/Renovasi Warehouse (Bekasi)/1.jpg',
        location: { id: 'Area Penyimpanan Utama', en: 'Main Storage Hall' },
        stats: { id: 'Slab beton bertulang', en: 'Reinforced concrete slab' },
      },
      {
        imageUrl: '/projects/Renovasi Warehouse (Bekasi)/2.jpg',
        location: { id: 'Rangka Baja', en: 'Steel Truss Framing' },
        stats: { id: 'Pekerjaan pengelasan struktur', en: 'Structural welding works' },
      },
      {
        imageUrl: '/projects/Renovasi Warehouse (Bekasi)/3.jpg',
        location: { id: 'Pintu Loading Dock', en: 'Loading Dock Gates' },
        stats: { id: 'Rolling door beban berat', en: 'Heavy-duty roller shutter' },
      },
    ],
  },
  {
    key: 'workshop-tue-balikpapan',
    bgImage: '/projects/Renovasi Workshop TUE (Balikpapan)/1.jpg',
    headline: { id: 'Renovasi Workshop TUE Balikpapan', en: 'TUE Workshop Renovation Balikpapan' },
    description: {
      id: 'Pembenahan menyeluruh ruang workshop: bay alat berat, sistem kelistrikan, dan koridor keselamatan.',
      en: 'Full refurbishment of a workshop: heavy equipment bays, electrical systems, and safety corridors.',
    },
    location: { id: 'Balikpapan', en: 'Balikpapan' },
    city: 'Balikpapan',
    island: 'kalimantan',
    category: 'commercial',
    subProjects: [
      {
        imageUrl: '/projects/Renovasi Workshop TUE (Balikpapan)/1.jpg',
        location: { id: 'Bay Alat Berat', en: 'Heavy Machine Bay' },
        stats: { id: 'Platform bongkar muat diperkuat', en: 'Reinforced loading platforms' },
      },
      {
        imageUrl: '/projects/Renovasi Workshop TUE (Balikpapan)/2.jpg',
        location: { id: 'Koridor Keselamatan', en: 'Safety Corridors' },
        stats: { id: 'Marka lantai visibilitas tinggi', en: 'High-visibility floor markings' },
      },
      {
        imageUrl: '/projects/Renovasi Workshop TUE (Balikpapan)/3.jpg',
        location: { id: 'Mezanin Kantor', en: 'Office Mezzanine' },
        stats: { id: 'Ruang kontrol lantai atas', en: 'Upper-level control room' },
      },
    ],
  },
  {
    key: 'amar-bank',
    bgImage: '/projects/Renovasi kantor AMAR BANK (Wallpaper & Diffuser)/1.jpg',
    headline: { id: 'Renovasi Kantor Pusat Amar Bank', en: 'Amar Bank Head Office Renovation' },
    description: {
      id: 'Pemasangan wallpaper, diffuser akustik, dan penataan pencahayaan untuk ruang perbankan yang rapi dan tenang.',
      en: 'Wallpaper installation, acoustic diffusers, and lighting layout for a tidy, quiet banking space.',
    },
    location: { id: 'Jakarta', en: 'Jakarta' },
    city: 'Jakarta',
    island: 'jawa',
    category: 'commercial',
    subProjects: [
      {
        imageUrl: '/projects/Renovasi kantor AMAR BANK (Wallpaper & Diffuser)/1.jpg',
        location: { id: 'Lobi Resepsionis', en: 'Reception Lobby' },
        stats: { id: 'Wallpaper & pencahayaan', en: 'Wallpaper & lighting' },
      },
      {
        imageUrl: '/projects/Renovasi kantor AMAR BANK (Wallpaper & Diffuser)/2.jpg',
        location: { id: 'Panel Dinding Akustik', en: 'Acoustic Wall Panels' },
        stats: { id: 'Pemasangan diffuser suara', en: 'Sound diffuser installation' },
      },
      {
        imageUrl: '/projects/Renovasi kantor AMAR BANK (Wallpaper & Diffuser)/3.jpg',
        location: { id: 'Ruang Eksekutif', en: 'Executive Room' },
        stats: { id: 'Panel veneer kayu', en: 'Wood veneer panels' },
      },
    ],
  },
];

/* Empat proyek yang tampil di home, dipilih supaya tiap kategori terwakili:
   fit out kantor, renovasi komersial, hunian, dan industri. */
export const featuredProjects: Project[] = [
  'epiroc-jakarta',
  'hilti-nusantara',
  'cibubur-country',
  'warehouse-bekasi',
].map((key) => {
  const project = projects.find((candidate) => candidate.key === key);
  if (!project) throw new Error(`Featured project not found: ${key}`);
  return project;
});

/* Delapan proyek untuk showreel dua baris di home, dipilih supaya tiap kategori
   muncul dan kotanya berganti-ganti. Dipecah empat-empat oleh komponennya. */
export const showreelProjects: Project[] = [
  'epiroc-jakarta',
  'warehouse-bekasi',
  'hyundai-bsd',
  'hydrant-pekanbaru',
  'hilti-nusantara',
  'cibubur-country',
  'restoran-cibubur',
  'workshop-tue-balikpapan',
].map((key) => {
  const project = projects.find((candidate) => candidate.key === key);
  if (!project) throw new Error(`Showreel project not found: ${key}`);
  return project;
});

/* Tiga proyek untuk Company Overview di halaman profil, satu per pulau.
   Kalimat di sebelahnya mengklaim "di Jawa, Kalimantan, dan Sumatra" — ketiga
   foto ini yang membuktikannya, dan urutannya sengaja sama dengan urutan di
   kalimat itu. Sebelumnya di sana ada dua foto stok siluet derek saat matahari
   terbenam: satu palet, satu suasana, dan nol kaitan dengan MUJ. */
export const profileProjects: { project: Project; island: Localized }[] = [
  { key: 'amar-bank', island: { id: 'Jawa', en: 'Java' } },
  { key: 'panel-tangki-banjarmasin', island: { id: 'Kalimantan', en: 'Kalimantan' } },
  { key: 'hydrant-pekanbaru', island: { id: 'Sumatra', en: 'Sumatra' } },
].map(({ key, island }) => {
  const project = projects.find((candidate) => candidate.key === key);
  if (!project) throw new Error(`Profile project not found: ${key}`);
  return { project, island };
});

/* Sebaran geografis — sumbu yang membedakan halaman Proyek dari Galeri.
 *
 * Galeri mengelompokkan foto per proyek dan menjawab "seperti apa hasilnya".
 * Halaman Proyek mengelompokkan per pulau lalu kota, dan menjawab pertanyaan
 * yang berbeda: "pernah kerja di tempat saya, di sektor saya?".
 *
 * Urutan pulau mengikuti urutan yang dipakai copy di seluruh situs: Jawa,
 * Kalimantan, Sumatra. */
export const ISLAND_ORDER: readonly Island[] = ['jawa', 'kalimantan', 'sumatra'];

export interface CityGroup {
  city: string;
  projects: Project[];
}

export interface IslandGroup {
  island: Island;
  cities: CityGroup[];
  total: number;
}

export function groupByGeography(list: Project[]): IslandGroup[] {
  return ISLAND_ORDER.map((island) => {
    const here = list.filter((project) => project.island === island);
    const cities = [...new Set(here.map((project) => project.city))]
      /* Kota dengan proyek terbanyak lebih dulu; nama kota jadi penentu kedua
         supaya urutannya tetap sama di tiap render (SSR dan klien). */
      .map((city) => ({ city, projects: here.filter((project) => project.city === city) }))
      .sort((a, b) => b.projects.length - a.projects.length || a.city.localeCompare(b.city));
    return { island, cities, total: here.length };
  }).filter((group) => group.total > 0);
}

/* Angka yang dipakai badge hero. Dulu "9 kota" diketik tangan — sekarang
   dihitung, jadi ikut berubah begitu proyek bertambah. */
export const projectReach = {
  projects: projects.length,
  cities: new Set(projects.map((project) => project.city)).size,
  islands: new Set(projects.map((project) => project.island)).size,
};

/**
 * Isi placeholder {projects}, {cities}, {islands} di teks kamus.
 *
 * Dua angka ini dulu diketik tangan di empat tempat per bahasa — dua badge
 * hero, kalimat pembuka hero, dan judul halaman Proyek — jadi delapan string
 * yang semuanya basi begitu proyek ke-21 ditambahkan. Lebih berbahaya lagi
 * untuk penyunting copy: mengubah angka di satu tempat membuat situsnya
 * membantah dirinya sendiri di tempat lain.
 *
 * Kata-kata di sekitarnya tetap bebas diubah; angkanya yang dijaga di sini.
 */
export function withReach(text: string): string {
  return text
    .replaceAll('{projects}', String(projectReach.projects))
    .replaceAll('{cities}', String(projectReach.cities))
    .replaceAll('{islands}', String(projectReach.islands));
}

