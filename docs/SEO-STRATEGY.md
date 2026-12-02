# Strategi SEO — MUJ Construction

> Disusun 21 September 2026. Menggabungkan lima deliverable skill `seo-plan`
> (strategi, analisis kompetitor, arsitektur situs, kalender konten, roadmap)
> jadi satu dokumen supaya tidak terpecah-pecah.

## Metode dan batasannya

**Yang dipakai:** analisis SERP langsung pada pasar Indonesia (DuckDuckGo
`kl=id-id`) untuk empat query inti, plus template industri `local-service`.

**Yang tidak tersedia:** MCP DataForSEO tidak terpasang, jadi **tidak ada angka
volume pencarian maupun keyword difficulty** di dokumen ini. Google memblokir
akses otomatis dengan bot check, dan Bing `id-ID` mengembalikan hasil rusak.

Prioritas di bawah karena itu disusun dari **bukti SERP** — siapa yang nyatanya
ranking dan halaman bentuk apa yang dimenangkan — bukan dari estimasi volume.
Untuk angka volume, perlu langganan DataForSEO/Ahrefs atau akses Google Keyword
Planner.

---

## Temuan 1 — "jasa konstruksi" bukan query komersial

SERP `jasa konstruksi` didominasi konten **definisi dan regulasi**:

| Peringkat teratas | Jenis |
|---|---|
| `jdih.kemenkeu.go.id` — Definisi Jasa Konstruksi | Kamus hukum pemerintah |
| `arsitama.co.id` — "Pengertian, Jenis, dan Manfaatnya" | Artikel informasional |
| `menarabeton.com` — "Pengertian, Jenis, dan Pelaksanaannya" | Artikel informasional |
| `lpjk.pu.go.id` — Lembaga Pengembangan Jasa Konstruksi | Portal pemerintah |
| `binakonstruksi.pu.go.id` (PDF) | Dokumen pemerintah |

Google membaca query ini sebagai **"apa itu jasa konstruksi?"**, bukan "carikan
saya kontraktor". Artinya: seandainya MUJ berhasil masuk 10 besar, trafiknya
adalah mahasiswa dan orang yang sedang cari definisi — **bukan calon klien**.

**Keputusan: query ini dicoret dari target.** Bukan karena terlalu sulit, tapi
karena salah intent.

## Temuan 2 — tipe halaman yang menang sudah sangat jelas

Pada query komersial, **setiap** hasil teratas adalah landing page khusus
dengan keyword ada di slug URL-nya:

`kontraktor fit out kantor jakarta`
```
pmplusid.com/id/kontraktor-fit-out-kantor/
www.creatve.id/kontraktor-interior/
pilarinterior.com/kontraktor-fit-out-jakarta/
mbspro.co.id/kontraktor-bangunan-gedung-perkantoran-jakarta/
mbspro.co.id/kontraktor-fit-out-kantor-jakarta/
```

`jasa renovasi gudang bekasi`
```
ruangamanah.com/jasa-kontraktor-gudang/
baroskontraktor.com/kontraktor-gudang/bekasi/     ← pola /layanan/kota/
mitraandalan.co.id/komoditas/kontraktor-gudang-pabrik-bekasi/
kaptenkontruksi.com/layanan/bangun-gudang-di-bekasi
```

Tidak satu pun yang menang dengan halaman "Services" generik. MUJ sekarang
punya **satu** `/services` untuk sepuluh layanan di sembilan kota — secara
struktur, tidak ada halaman yang "tentang" query mana pun.

**Ini penyebab utama nomor satu, di atas soal bahasa sekalipun.**

## Temuan 3 — kompetitornya bisa dikalahkan

Yang ranking bukan BUMN karya atau korporasi besar, melainkan firma kecil-menengah:
`pmplusid`, `creatve.id`, `pilarinterior`, `mbspro`, `ruangamanah`,
`baroskontraktor`, `kaptenkontruksi`, `cassadesign`, `amertacorona`.

Mereka menang lewat **spesifisitas**, bukan otoritas domain:

- `ruangamanah` menyebut kawasan industri spesifik: **MM2100, Jababeka, KIIC**
- `kaptenkontruksi` menyebut kecamatan: **Bekasi Timur, Pondok Gede, Jatiasih**, plus pengurusan **PBG Kota Bekasi**
- `mitraandalan` menyebut proses teknis: sondir/boring, floor hardener, cladding
- `ruangamanah` menawarkan **"Gratis Survey & 3D"** — persis proses tiga tahap MUJ

Yang MUJ punya dan mereka tidak: **20 proyek nyata berfoto di 9 kota**, dengan
klien sekelas Tokopedia, Bukalapak, Hilti, Epiroc, Hyundai, Amar Bank. Itu
bukti E-E-A-T yang sulit ditandingi firma seukuran mereka.

## Temuan 4 — koreksi terminologi

| Dipakai sekarang | Yang dicari pasar | Catatan |
|---|---|---|
| "Mechanical Electrical" | **kontraktor MEP** / "mekanikal elektrikal plumbing" | MEP adalah singkatan baku di SERP Indonesia |
| "sewa kontraktor" | **jasa kontraktor**, "kontraktor bangunan", "jasa borongan" | "sewa kontraktor" bukan pola yang diketik orang |
| "Fit Out Office" | **fit out kantor**, "kontraktor interior kantor" | Sebagian pasar mencari lewat kata "interior" |
| "Special Lighting" | "instalasi lampu", "lighting gedung" | — |

Kompetitor MEP (`charisbangunindonesia`, `binkei-indonesia`, `bmperkasatama`,
`petranusakencana`) semuanya memakai istilah "MEP".

Halaman hydrant patut dicatat: dikuasai spesialis fire-safety (`bromindo`,
`patigeni`, `instalasifirealarm`) yang menyebut standar **NFPA & SNI**. MUJ
lebih realistis menang di sini lewat framing "kontraktor MEP" daripada bersaing
langsung sebagai spesialis hydrant.

---

## Peta keyword → halaman

Diprioritaskan berdasarkan bukti SERP dan aset proyek yang MUJ punya.

### Tier 1 — bangun duluan (bukti kuat, kompetisi menengah)

| Target keyword | URL | Bukti proyek |
|---|---|---|
| kontraktor fit out kantor jakarta | `/layanan/fit-out-kantor/jakarta` | CSUL TMT, Epiroc |
| jasa renovasi gudang bekasi | `/layanan/renovasi-gudang/bekasi` | Renovasi Warehouse Bekasi |
| kontraktor fit out kantor yogyakarta | `/layanan/fit-out-kantor/yogyakarta` | Bukalapak, Tokopedia, CS Office |
| kontraktor MEP jakarta | `/layanan/mep/jakarta` | Epiroc, HILTI |
| jasa renovasi kantor jakarta | `/layanan/renovasi-kantor/jakarta` | HILTI Nusantara, Amar Bank |

### Tier 2 — kompetisi tipis, cepat naik

| Target keyword | URL | Bukti proyek |
|---|---|---|
| instalasi panel genset yogyakarta | `/layanan/panel-genset/yogyakarta` | Bukalapak genset |
| jasa instalasi AC kantor balikpapan | `/layanan/instalasi-ac/balikpapan` | AC Office Balikpapan |
| instalasi hydrant pekanbaru | `/layanan/hydrant/pekanbaru` | Hydrant Pekanbaru |
| kontraktor gudang depok | `/layanan/civil-electrical-lan/depok` | Warehouse Depok |
| renovasi workshop balikpapan | `/layanan/renovasi-workshop/balikpapan` | Workshop TUE |
| instalasi tangki solar banjarmasin | `/layanan/tangki-solar/banjarmasin` | Panel & tangki Banjarmasin |

### Tier 3 — hub layanan (tanpa kota)

`/layanan/fit-out-kantor`, `/layanan/renovasi-gudang`, `/layanan/mep`,
`/layanan/plumbing`, `/layanan/civil` — halaman induk yang menaungi dan saling
menautkan dengan Tier 1 & 2.

### Tidak ditarget

`jasa konstruksi` (intent informasional), `sewa kontraktor` (bukan query nyata),
`jasa konstruksi jabodetabek` (boleh jadi target sekunder di `/area/jabodetabek`,
tapi jangan jadi KPI).

---

## Arsitektur situs

```
/
├── /layanan
│   ├── /fit-out-kantor          hub
│   │   ├── /jakarta
│   │   └── /yogyakarta
│   ├── /renovasi-gudang
│   │   └── /bekasi
│   ├── /mep
│   │   └── /jakarta
│   └── ...
├── /area
│   ├── /jakarta                 semua layanan di Jakarta
│   ├── /bekasi
│   └── ...
├── /proyek                      (sekarang /projects)
├── /galeri                      (sekarang /gallery)
├── /tentang-kami                (sekarang /profile)
├── /faq
└── /kontak                      (sekarang /contact)
```

**Quality gate (template `local-service`):** peringatan di 30+ halaman lokasi,
stop keras di 50+. Matriks penuh 9 kota × 10 layanan = 90 halaman — **jangan**.
Hanya bangun kombinasi yang punya foto proyek nyata: **±16 halaman**. Aman, dan
tiap halaman punya isi asli.

### Syarat isi per tipe halaman

| Tipe | Min kata | Unik | Wajib ada |
|---|---|---|---|
| Layanan (hub) | 800 | 100% | Lingkup kerja, proses, standar (SNI), FAQ |
| Layanan × kota | 600 | 60% | Foto proyek asli di kota itu, nama kawasan/kecamatan, catatan perizinan lokal |
| Area | 500 | 40% | Daftar proyek di kota tsb, jangkauan, kontak |

Yang membuat halaman kota tidak jadi duplikat: **foto proyek nyata**, nama
kawasan industri (MM2100, Jababeka, KIIC untuk Bekasi), catatan PBG/IMB
setempat, dan nama klien di kota itu.

---

## Schema markup

| Halaman | Schema | Status |
|---|---|---|
| Semua (root layout) | `GeneralContractor` + `areaServed` 9 kota + `hasOfferCatalog` | ✅ terpasang |
| `/services` | `ItemList` berisi 10 `Service`, `provider` ter-link `@id` | ✅ terpasang |
| `/faq` | `FAQPage`, 24 pertanyaan | ✅ terpasang |
| Layanan × kota | `Service` + `areaServed` kota tunggal | ⬜ menyusul halamannya |
| `/projects` | `ItemList` of `CreativeWork` per proyek | ⬜ opsional |

**Catatan jujur soal FAQPage:** sejak 2023 Google membatasi rich result FAQ ke
situs pemerintah dan kesehatan. Akordeon FAQ **tidak akan** muncul di SERP
Google untuk situs komersial. Nilainya sekarang di pemahaman entitas dan di
mesin jawaban (Bing, ChatGPT, Perplexity, AI Overviews) yang masih membacanya.

---

## Roadmap

### Fase 1 — Fondasi (minggu 1–4)
- [ ] **Versi bahasa Indonesia** — prasyarat mutlak untuk semua target di atas
- [ ] `hreflang` id/en supaya dua versi tidak saling kanibal
- [ ] Rewrite `<h1>`, `<title>`, meta description dengan bahasa query nyata
      (`<h1>` sekarang "Quality Product, Honest Service, Great Value" — relevansi nol)
- [ ] **Google Business Profile** — untuk query berintent lokal, map pack muncul
      di atas hasil organik. Aksi dengan ROI tertinggi, dan gratis
- [ ] Google Search Console + GA4, submit `sitemap.xml`
- [x] Fondasi teknis: SSR, sitemap, robots, metadata per halaman, schema, kecepatan

### Fase 2 — Ekspansi (minggu 5–12)
- [ ] 5 halaman Tier 1
- [ ] 5 hub layanan (Tier 3)
- [ ] Internal linking: hub ↔ kota ↔ proyek terkait ↔ galeri
- [ ] `alt` deskriptif untuk 41 foto galeri (layanan + kota) — pintu Google Images
- [ ] Konsistensi NAP di GBP dan direktori

### Fase 3 — Skala (minggu 13–24)
- [ ] 6 halaman Tier 2
- [ ] 6 halaman `/area/*`
- [ ] Backlink: Gapensi, LPJK, direktori bisnis, halaman partner Hilti/Epiroc
- [ ] Kumpulkan review Google dari klien lama
- [ ] Studi kasus per proyek besar

### Fase 4 — Otoritas (bulan 7–12)
- [ ] Konten edukatif: "biaya fit out kantor per m²", "checklist renovasi gudang"
- [ ] Optimasi GEO/AI search
- [ ] Iterasi berdasar data Search Console

---

## KPI

Baseline **nol** — domain belum terindeks, belum ada Search Console, belum ada backlink.

| Metrik | Baseline | 3 bulan | 6 bulan | 12 bulan |
|---|---|---|---|---|
| Halaman terindeks | 0 | 15 | 25 | 35 |
| Keyword di 10 besar | 0 | 2–4 (Tier 2) | 6–10 | 15–20 |
| Trafik organik / bulan | 0 | 50–150 | 300–600 | 1.000–2.000 |
| Lead dari organik / bulan | 0 | 1–3 | 5–10 | 15–25 |
| Map pack (query lokal Bekasi) | — | muncul | 3 besar | 3 besar |

Angka ini estimasi berbasis pengalaman untuk situs baru di niche B2B lokal,
**bukan** hasil hitung dari data volume — karena datanya memang tidak tersedia
(lihat Batasan di atas). Perlakukan sebagai urutan besaran, bukan janji.

## Risiko

| Risiko | Mitigasi |
|---|---|
| Halaman kota jadi duplikat tipis → penalti | Hanya bangun yang ada foto proyeknya; minimum kata ditegakkan |
| Dua bahasa saling kanibal | `hreflang` + canonical sejak halaman pertama dibuat |
| Domain belum pernah terindeks | GBP + direktori lebih dulu, supaya ada sinyal awal |
| Tidak ada yang mengisi konten | Tier 1 saja dulu (5 halaman), evaluasi 3 bulan |
