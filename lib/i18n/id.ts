/**
 * Copy bahasa Indonesia. Ini yang jadi acuan bentuk kamus — `en.ts` diwajibkan
 * mengikuti tipe berkas ini, jadi kunci yang lupa diterjemahkan gagal compile.
 *
 * Nada yang dipakai: lugas dan teknis, seperti cara kontraktor Indonesia
 * bicara ke calon klien. Hindari kata pemanis tanpa isi ("solusi menyeluruh",
 * "mewujudkan visi", "unggul di kelasnya") — pembaca B2B konstruksi mencari
 * lingkup kerja, bukan puisi.
 */
export const id = {
  nav: {
    label: 'Navigasi utama',
    mobileLabel: 'Navigasi',
    openMenu: 'Buka menu navigasi',
    closeMenu: 'Tutup menu navigasi',
    home: 'Beranda',
    about: 'Tentang Kami',
    profile: 'Profil Perusahaan',
    gallery: 'Galeri',
    video: 'Galeri Video',
    faq: 'FAQ',
    services: 'Layanan',
    projects: 'Proyek',
    contact: 'Kontak',
    quoteCta: 'Minta Penawaran',
    mobileQuoteNote: 'Kirim lingkup kerjanya, kami balas dengan jadwal survei.',
    switchLabel: 'Pilih bahasa',
  },

  common: {
    skipToContent: 'Langsung ke konten utama',
    contactUs: 'Hubungi Kami',
    chatWhatsApp: 'Chat WhatsApp',
    sendBrief: 'Kirim Detail Proyek',
    /* Pembuka chat. Tanpa ini pengunjung mendarat di ruang kosong dan harus
       memikirkan kalimat pertamanya sendiri. */
    waOpener: 'Halo MUJ, saya ingin konsultasi proyek.',
  },

  home: {
    metaTitle: 'Kontraktor Fit Out Kantor, Renovasi & MEP',
    metaDescription:
      'PT. Multitech Utama Jaya (MUJ Construction) mengerjakan fit out kantor, renovasi gudang dan rumah, serta pekerjaan MEP di Jakarta, Bekasi, Yogyakarta, Balikpapan, dan kota lainnya. Survei dan desain 3D sebelum pekerjaan dimulai.',
    heroEyebrow: 'Sejak 2019',
    heroHeading: 'Kontraktor Fit Out Kantor,\nRenovasi & MEP',
    heroLead:
      'Satu tim untuk pekerjaan sipil, elektrikal, mekanikal, dan plumbing — dari survei dan desain 3D sampai serah terima. {projects} proyek selesai di {cities} kota sejak 2019.',
    /* Sengaja berbahasa Inggris di kedua versi: ini slogan merek, bukan kalimat
       biasa. Ganti di sini kalau ingin versi bahasa Indonesia. */
    heroTagline: 'Strong Foundations. Greater Tomorrows.',
    heroPrimaryCta: 'Lihat Proyek Kami',
    heroSecondaryCta: 'Layanan Kami',
    credentials: [
      { top: '{projects} Proyek', bottom: 'Selesai' },
      { top: '{cities} Kota', bottom: 'Jangkauan' },
      { top: 'Survei & 3D', bottom: 'Sebelum Mulai' },
    ],

    sectorsEyebrow: 'Empat sektor kerja',
    sectorsHeading: 'Sipil, Elektrikal,\nMekanikal, Plumbing',
    sectorsLink: 'Lihat rincian lengkap',

    milestonesEyebrow: 'Rekam jejak',
    milestonesHeading: 'Perjalanan MUJ Sejak 2019',

    projectsEyebrow: 'Proyek terpilih',
    /* {shown} dan {total} diisi dari data di FeaturedProjects — pernah
       tertulis "Empat dari 20" sementara yang tampil delapan kartu. */
    projectsHeading: '{shown} dari {total} Proyek\nyang Sudah Selesai',
    projectsLink: 'Buka portofolio lengkap',

    brandsEyebrow: 'Material & peralatan',
    brandsHeading: 'Merek yang Kami Pakai\ndi Lapangan',
    brandsNote: '{count} merek material dan peralatan yang kami spesifikasikan di proyek MUJ.',

    ctaEyebrow: 'Konsultasi proyek',
    ctaHeading: 'Ceritakan Kebutuhan Proyek Anda',
    ctaBody:
      'Kirim lingkup kerja dan lokasinya. Kami jadwalkan survei, lalu menyusun RAB berdasarkan ukuran lapangan — bukan perkiraan.',
  },

  services: {
    metaTitle: 'Layanan',
    metaDescription:
      'Lingkup kerja MUJ Construction: fit out kantor, renovasi rumah dan gudang, infrastruktur, HVAC, panel listrik, genset, instalasi lampu, cabling, hydrant, STP, dan jaringan air bersih.',
    heroEyebrow: 'Lingkup kerja',
    heroTitle: 'Layanan',
    heroDescription:
      'Empat sektor yang menutup satu siklus bangunan: struktur, kelistrikan, sistem mekanikal, dan air. Dikerjakan satu kontraktor, dalam satu jadwal.',

    approachEyebrow: 'Cara kami bekerja',
    approachHeading: 'Ukur Dulu,\nBaru Hitung',
    approachBody:
      'Setiap penawaran kami berangkat dari survei lapangan, bukan dari daftar harga umum. Kondisi bangunan lama, akses masuk, dan titik utilitas menentukan biaya jauh lebih besar daripada luas ruangannya.',
    /* Faktor di kolom kanan diambil dari teks MUJ yang sudah ada: tiga
       pertama dari approachBody di atas, dua terakhir dari jawaban FAQ soal
       tahap survei. Jangan menambah yang tidak ada sumbernya. */
    compare: {
      listLabel: 'Daftar harga umum',
      surveyLabel: 'Survei lapangan MUJ',
      sees: 'Yang dihitung',
      factorCount: '{n} faktor',
      factorCountOne: '{n} faktor',
      listFactors: ['Luas ruangan'],
      surveyFactors: [
        'Luas ruangan',
        'Kondisi bangunan lama',
        'Akses masuk & bongkar muat',
        'Titik utilitas',
        'Dimensi dan kondisi lapangan terukur',
        'Kebutuhan dan preferensi klien',
      ],
    },

    scopeCount: '{n} lingkup',
    scopeCountOne: '{n} lingkup',
    categoriesEyebrow: 'Empat sektor kerja',
    categoriesHeading: 'Sektor yang Kami Tangani',


    processEyebrow: 'Alur kerja',
    processHeading: 'Survei, Desain 3D, Pelaksanaan',

    brandsEyebrow: 'Material & peralatan',
    brandsHeading: 'Merek yang Kami Pakai',

    ctaHeading: 'Ceritakan Kebutuhan Proyek Anda',
    ctaBody:
      'Kirim lingkup kerja dan lokasinya. Kami atur survei, lalu susun penawaran dari ukuran lapangan.',
  },

  projects: {
    metaTitle: 'Proyek',
    metaDescriptionPrefix: 'proyek yang sudah diselesaikan MUJ Construction',
    metaDescriptionSuffix:
      '— fit out kantor, gudang, renovasi hunian, dan instalasi MEP di seluruh Indonesia.',
    registerEyebrow: 'Daftar kerja',
    registerHeading: '{projects} Proyek,\n{cities} Kota',
    reachSummary: '{projects} proyek selesai di {cities} kota, tersebar di {islands} pulau. Disusun menurut wilayah — cari yang paling dekat dengan lokasi Anda.',
    registerCount: '{shown} dari {total} proyek',
    filterAll: 'Semua',
    islandCount: '{n} proyek',
    islands: {
      jawa: 'Jawa',
      kalimantan: 'Kalimantan',
      sumatra: 'Sumatra',
    },
    categories: {
      fitout: 'Fit Out Kantor',
      warehouse: 'Gudang & Industri',
      commercial: 'Renovasi & Komersial',
      mep: 'MEP & Elektrikal',
      residential: 'Hunian',
    },
  },

  gallery: {
    metaTitle: 'Galeri',
    metaDescription:
      'Dokumentasi foto proyek MUJ Construction: fit out kantor, renovasi hunian, gudang, MEP, dan pekerjaan komersial di seluruh Indonesia.',
    heroEyebrow: 'Dokumentasi proyek',
    heroTitle: 'Galeri',
    heroDescription:
      'Foto yang diambil di lokasi kami sendiri — fit out, renovasi, gudang, dan pekerjaan MEP di Jawa, Kalimantan, dan Sumatra.',
    filterAll: 'Semua',
    countSummary: '{photos} foto dari {projects} proyek',
  },

  video: {
    metaTitle: 'Galeri Video',
    metaDescription:
      'Materi video MUJ Construction mengenai pekerjaan lapangan dan kapasitas pelaksanaan.',
    heroEyebrow: 'Materi video',
    heroTitle: 'Galeri Video',
    heroDescription:
      'Rekaman cara kami bekerja. Dokumentasi lapangan ditambahkan di sini setiap satu proyek selesai.',
    conceptBadge: 'Visual konsep',
    play: 'Putar',
    close: 'Tutup video',
  },

  profile: {
    metaTitle: 'Profil Perusahaan',
    metaDescription:
      'PT. Multitech Utama Jaya — kontraktor umum berdiri 17 November 2019, mengerjakan pekerjaan sipil, elektrikal, mekanikal, dan plumbing di seluruh Indonesia.',
    heroEyebrow: 'Tentang kami',
    heroTitle: 'Profil Perusahaan',
    heroDescription:
      'PT. Multitech Utama Jaya mengerjakan kontrak umum sejak November 2019 — sipil, elektrikal, mekanikal, dan plumbing, di bawah satu tim yang bertanggung jawab.',

    overviewEyebrow: 'Ringkas perusahaan',
    overviewHeading: 'Kontraktor yang\nSelesai Sampai Tuntas',
    overviewBody1:
      'MUJ adalah kontraktor umum untuk pekerjaan sipil, mekanikal, elektrikal, dan plumbing. Dokumen badan hukum kami lengkap — Akta Notaris, NIB, dan NPWP — dan kami sudah mengerjakan proyek untuk klien kantor, perbankan, gudang, ritel, serta makanan dan minuman di Jawa, Kalimantan, dan Sumatra.',
    overviewBody2:
      'Kekuatan kami ada di detail: survei yang teliti, desain yang disetujui klien sebelum pekerjaan dimulai, dan penempatan tenaga sesuai keahliannya masing-masing.',
    downloadProfile: 'Company profile (PDF, 15 MB)',

    journeyEyebrow: 'Perjalanan kami',
    journeyHeading: 'Dari 2019 Sampai Sekarang',
    /* Blok revisi. Istilahnya sengaja memakai istilah gambar kerja, bukan
       istilah timeline — itu bahasa yang dipakai di lapangan. */
    revColRev: 'Rev',
    revColYear: 'Tahun',
    revColDesc: 'Uraian',
    revGap: '+{years} tahun',
    revGapOne: '+{years} tahun',
    revSheetLabel: 'Lembar',
    revSheetValue: 'Riwayat Perusahaan',
    revLatestLabel: 'Revisi terakhir',

    visionLabel: 'Visi',
    missionLabel: 'Misi',
    valuesMandate: 'Wajib di setiap proyek',
    valuesLabel: 'Nilai yang kami pegang',
    leadershipHeading: 'Orang di Balik Pekerjaan Kami',

    ctaHeading: 'Siap Mulai?',
    ctaBody: 'Kirim lingkup dan lokasi proyek Anda — kami atur survei, lalu menyusun penawaran.',
  },

  faq: {
    metaTitle: 'FAQ',
    metaDescription:
      'Pertanyaan yang sering diajukan ke MUJ Construction: lingkup layanan, dokumen legalitas, alur kerja, jangkauan wilayah, dan cara menghubungi tim kami.',
    heroEyebrow: 'Tanya jawab',
    heroTitle: 'Pertanyaan Umum',
    heroDescription:
      'Hal-hal yang biasa ditanyakan klien sebelum proyek dimulai — latar perusahaan, lingkup layanan, dan cara kami menjalankan pekerjaan dari survei sampai serah terima.',
    searchPlaceholder: 'Cari pertanyaan…',
    searchClear: 'Kosongkan pencarian',
    searchCount: '{shown} dari {total} pertanyaan',
    searchEmpty: 'Tidak ada pertanyaan yang cocok dengan “{query}”. Coba kata kunci lain, atau tanyakan langsung lewat WhatsApp.',
    chapters: {
      company: 'Tentang perusahaan',
      scope: 'Lingkup pekerjaan',
      process: 'Cara kerja',
      principles: 'Prinsip & bukti',
    },
  },

  contact: {
    metaTitle: 'Kontak',
    metaDescription:
      'Hubungi PT. Multitech Utama Jaya di Bekasi. Minta survei dan penawaran untuk pekerjaan sipil, elektrikal, mekanikal, dan plumbing.',
    heroEyebrow: 'Hubungi kami',
    heroTitle: 'Kontak Tim Kami',
    heroDescription:
      'Ada proyek atau rencana kerja sama? Hubungi langsung tim operasional dan engineering kami, atau kirim lingkup pekerjaannya lewat formulir — kami tindak lanjuti dengan jadwal survei.',

    channelsEyebrow: 'Kanal kantor',
    channelsHeading: 'Informasi Kontak',
    channelsBody:
      'Hubungi divisi engineering, pengadaan, dan operasional kami lewat telepon, email, atau datang langsung ke kantor.',
    officeLabel: 'Kantor / Lokasi',
    phoneLabel: 'Telepon',
    emailLabel: 'Email',

    mapEyebrow: 'Penunjuk lokasi',
    mapHeading: 'Peta Kantor',
    mapBody:
      'Basis operasional kami di Jakamulya, Bekasi Selatan. Pakai peta di bawah untuk menuju kantor.',
    openInMaps: 'Buka di Google Maps',
    mapTitle: 'Lokasi kantor MUJ Construction',

    form: {
      heading: 'Minta Penawaran',
      intro:
        'Empat isian saja. Nomor Anda sudah ikut terbawa lewat WhatsApp, jadi tidak perlu diketik ulang.',
      name: 'Nama Anda',
      work: 'Jenis pekerjaan',
      location: 'Lokasi proyek',
      message: 'Yang ingin dikerjakan',
      placeholderName: 'contoh: Budi Santoso',
      placeholderLocation: 'contoh: Bekasi, Jawa Barat',
      placeholderMessage:
        'Ceritakan kondisi bangunan sekarang dan hasil akhir yang Anda harapkan. Sedetail apa pun membantu kami menyiapkan survei.',
      submit: 'Kirim via WhatsApp',
      previewNote: 'Pesannya terbuka dulu di WhatsApp — Anda bisa membaca dan mengubahnya sebelum dikirim.',
      workTypes: [
        'Sipil / Struktur',
        'Elektrikal',
        'Mekanikal Elektrikal (MEP)',
        'Plumbing',
        'Fit out kantor',
        'Renovasi (rumah / gudang)',
        'Beberapa sekaligus / belum pasti',
      ],
      sentHeading: 'WhatsApp Terbuka',
      sentBody:
        'Terima kasih, {name}. Pesannya sudah tersusun di WhatsApp — periksa sebentar, lalu tekan kirim. Kami balas dalam 24 jam kerja.',
      sentAgain: 'Isi lagi',
    },
  },

  footer: {
    blurb:
      'Kontraktor sipil, elektrikal, mekanikal, dan plumbing. Berbadan hukum lengkap, mengerjakan proyek kantor, gudang, dan hunian sejak 2019.',
    quickLinks: 'Tautan Cepat',
    ourServices: 'Layanan Kami',
    contactUs: 'Kontak',
    workingHours: 'Jam Kerja',
    allServices: 'Semua layanan',
    closedNote: 'Tutup pada hari Minggu dan hari libur nasional.',
    hours: [
      { days: 'Senin – Jumat', time: '09.00 – 17.00' },
      { days: 'Sabtu', time: '08.00 – 12.00' },
    ],
    /* Sama seperti slogan hero: dibiarkan berbahasa Inggris di kedua versi. */
    motto: ['Build', 'Engineer', 'Deliver'],
    phoneLabel: 'Telepon',
    emailLabel: 'Email',
    addressLabel: 'Alamat kantor',
    emailRoles: { operational: 'Email operasional', company: 'Email perusahaan' },
    viewOnMaps: 'Lihat di Google Maps',
    followUs: 'Ikuti kami',
    bannerHeading: 'Ada proyek yang mau dibangun?',
    bannerBody: 'Kirim lingkup kerjanya, tim kami tindak lanjuti dengan jadwal survei.',
    bannerCta: 'Chat WhatsApp',
    rights: 'Seluruh hak dilindungi.',
  },
};

/* Bentuk kamus. `en.ts` memakai tipe ini, jadi kunci yang belum
   diterjemahkan langsung gagal compile. */
export type Dictionary = typeof id;
