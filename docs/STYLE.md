# Gaya Section — Rujukan dari 16 Project Satya

> Disusun 22 September 2026 dari audit menyeluruh: `WebPorto/porto_1..4`,
> `LandingPage/{berdoa,sanad,tamens,marimar-geotrack,ceria-suite,plbn,smart-clustering-system}-landing-v1`,
> `LandingPage/{Berdoa,CERIASUITE,PLBN,Tamens}`, dan `ProjectWebZdkMuj/interior5`.
>
> Tujuannya: tidak perlu mengaudit ulang. Kalau ada yang berubah di project
> sumber, perbarui berkas ini, bukan mengulang pembacaan.

---

## 0. Kalimat kuncinya

Ditulis sendiri di `smart-clustering-system-landing-v1/components/sections/Tiers.tsx`:

> *"Tiga mekanik untuk tiga section, disengaja: Overview BERGANTI (stepper),
> Fitur BERDENYUT (satu detak), Paket MENUMPUK. Kalau ketiga section memakai
> gerak yang sama, halamannya terbaca sebagai satu template yang diulang tiga kali."*

Itu tesisnya. Semua aturan di bawah adalah cara menegakkannya.

---

## 1. Prinsip variasi

Enam tuas. **Section yang berurutan wajib mengubah minimal dua.**

| # | Tuas | Contoh nyata |
|---|---|---|
| 1 | **Kehadiran kontainer** | kartu → tanpa kartu → kartu. interior5 Home: §02 terbuka, §03 daftar, §04 kartu, §05 terbuka, §06 komposit |
| 2 | **Jumlah kolom** | berdoa: 4 → 1 (tour) → 2 → 4 → 1 → 1 → 2. Dua section 2-kolom berdampingan pun **rasio dan bobotnya dibalik** |
| 3 | **Langkah latar** | interior5 `.section--surface` / `--surface-2` dipasang berselang dari JSX; berdoa `.dots` di section ganjil; porto_4 dark/light |
| 4 | **Kosakata pemisah** | tiap section dapat pemisah berbeda: `border-top`+tick, `border-right` per kolom, `border-left: 2px` aksen, `.stat-c-sep` 1px, `gap:1px` di atas grid berwarna |
| 5 | **Kelas gerak** | statis → hover saja → digerakkan scroll → loop mandiri. **Tidak pernah dua loop mandiri berdampingan** |
| 6 | **Inversi densitas** | hero (maks) → strip 90px (min) → bento (maks) → daftar (min) |

**Korolari yang dipatuhi di mana-mana:** *section setelah yang paling kinetik adalah yang paling tenang.*
Tamens Features (pinned) → Testimonials (statis total). berdoa Tour (tab) → Feature rows (statis).
CERIA bento (tilt + glow) → daftar fitur (hover saja).

---

## 2. Gerakan tanda tangan (anti-mainstream)

1. **Bukan grid kartu membulat.** Di tempat yang "seharusnya" kartu (layanan, fitur, nilai), 4 dari 5 project memakai **daftar baris terbuka dengan hairline**. interior5 §02 bahkan berkomentar: *"No background, no border-radius, no box-shadow."*
2. **`gap: 0` + border per-anak = kisi, bukan kartu mengambang.** Penanda "bukan template SaaS" paling konsisten — muncul di 5 dari 7 landing page.
3. **Margin negatif sebagai sambungan section.** `#produk{margin-top:-64px}` (berdoa), `.hm-hero{margin-top:calc(-1 * --header-h)}` (interior5), `.hero-c{margin-top:-100vh}` (Tamens). Section **saling tindih**, bukan bertumpuk rapi.
4. **Routing `pointer-events`** supaya lapisan 3D tetap bisa disentuh menembus konten: `.hero-c{pointer-events:none}` + `.hero-c > *{pointer-events:auto}`. Inilah yang membuat globe Tamens terasa hidup.
5. **Matematika scroll ditulis tangan, bukan GSAP.** Pin Tamens = `position:sticky` + satu baris `-rect.top / total`. interior5 menolak GSAP secara eksplisit di komentar: *"~47 kB gz untuk satu transform linear"*.
6. **WebGL/Three ditulis tangan.** Tidak ada `react-three-fiber`, `cobe`, atau `particles.js`. Semuanya digerbang IntersectionObserver + `visibilitychange`.
7. **Menolak komposisi `nth-child`.** Offset digerakkan indeks data di JSX (`i % 2 === 1`, `i === length - 1`), dengan komentar: *"blanket nth-child(even) bukan komposisi, itu getaran."*
8. **Rasio aspek diukur dari aset aslinya** dan alasannya ditulis di CSS (16/9 foto proyek, 4/3 galeri — `projects.css` mencatat versi lama membuang ~26% tiap foto).
9. **Tidak berpura-pura punya backend.** Form memvalidasi lalu membuka `wa.me`, dan komentarnya bilang begitu.
10. **Lebar huruf, bukan berat huruf**, sebagai hierarki: interior5 memakai sumbu `wdth` Archivo (100% / 106% / 108% / 112%).
11. **Angka hantu**: `font-weight: 200`, `color: rgba(255,255,255,.18)`, ukuran 52px — tekstur, bukan penekanan. Atau outline saja: `-webkit-text-stroke: 1px`.

---

## 3. Katalog arketipe section

Dipakai untuk memastikan tidak mengulang bentuk yang sama dua kali.

**Hero**
- Pinned-3D-backdrop (dua section berbagi satu objek sticky) — Tamens
- Video full-bleed dengan scrim bersilang — interior5 Home
- Foto full-bleed, split 55/45 — interior5 About
- Kartu inset membulat — interior5 Contact (satu-satunya hero yang di-inset)
- Centered di atas tumpukan canvas FX — berdoa
- Editorial kiri + klaster mockup melayang — CERIA
- Grid bernama dengan objek yang **memaksa tinggi baris** — porto_4
- Chrome command-center di atas peta hidup — PLBN

**Badan**
- Bento: span 4-kolom / 12-kolom / penempatan eksplisit gapless / 5×2 dengan tile jangkar 2×2
- **Daftar baris hairline dengan hover-shift** ← pola non-kartu paling sering dipakai
- Grid 2-up berselang-seling (offset `translateY` dari indeks data)
- Showcase lateral pinned oleh scroll
- Product tour bertab (ARIA lengkap, roving tabindex)
- Timeline node horizontal / timeline vertikal
- Marquee (waktu) vs counter-parallax (scroll) — **jangan perlakukan sama**
- Band statistik dengan count-up
- Akordeon (`grid-template-rows: 0fr → 1fr`)
- Split kontak (ledger info | form underline)
- Slab CTA terbalik
- Strip gambar ber-`clip-path` miring
- Sticky sidebar + konten menggulir
- Footer wordmark raksasa
- Sticky telescoping card stack
- Daftar bernomor hairline dengan indeks raksasa

---

## 4. DNA teknis

**Reveal**
- IntersectionObserver menambah kelas, lalu `io.disconnect()`
- Delay lewat custom property (`--d`, `--i`, `--rv-delay`), **bukan** kelas yang di-generate
- Elemen `Reveal` sekaligus jadi anak grid — tidak ada wrapper soup
- Di project GSAP: **selalu `scrub`, jangan sekali-jalan**. porto_4: *"That is the single detail that separates this from a generic fade-in."*

**Scroll**
- Lenis singleton level modul dengan rAF sendiri
- **Posisi scroll tidak pernah masuk React state** — context hanya membawa ref stabil
- Satu rAF menulis **satu custom property** (`--p`, `--hp`, `--ovp`, `--fbp`); CSS mengerjakan sisanya
- Trigger dari **SECTION**, bukan dari elemen teks — posisi elemen sticky membeku saat nge-pin
- Remap sub-jendela di dalam satu trigger: `Math.min(progress / 0.6, 1)`, `(progress - 0.35) / 0.4`

**Pelacakan mouse**
- Tulis `--mx` / `--my` di dalam rAF, **tidak pernah** `setState`
- CSS menghabiskannya: `radial-gradient(540px circle at var(--mx) var(--my), ...)`

**Gerbang loop — selalu tiga lapis**
`IntersectionObserver` + `visibilitychange` + `prefers-reduced-motion`.
berdoa menambah lapis keempat: lewati frame saat `lenis-scrolling`.

**Reduced motion**
Mendarat di **keadaan akhir**, bukan dilewati:
```ts
initTextReveals(false)  // tulis langsung clipPath:'none'
initCardStack(false)    // position:relative; top:auto
```
Yang terbaik (interior5): `usePrefersReducedMotion` sebagai `useSyncExternalStore` — benar di render pertama **dan** reaktif saat pengguna mengubah setelan OS di tengah sesi. Menggerbang instansiasi Lenis seluruhnya.

---

## 5. Tipografi

- **Satu suara mono untuk metadata, satu suara display untuk konten.** Mono tidak pernah jadi body copy — hanya eyebrow, angka, indeks section, tag, timestamp.
- **Letter-spacing adalah tombol volume.** Label `0.14em–0.38em`; judul `-0.01em` sampai `-0.035em`. Jarak antara keduanya adalah seluruh hierarkinya.
- **Tiap section dicap indeks**: `01 —`, `[ 02 ]`, `/ 01`, `FITUR 01`. Penomoran inilah benang yang membuat layout yang berbeda-beda tetap terbaca sebagai satu dokumen.
- Urutan skala: hero `clamp(38–112px)` → judul section `clamp(26–46px)` → judul kartu 19–25px → body 13–16px → label 10–11px.
- Hanya **satu** elemen per halaman boleh melebihi hero (wordmark footer CERIA `clamp(64px, 12.5vw, 176px)`).
- Perlakuan judul berganti per section: gradient-clip, outline `-webkit-text-stroke`, wordmark, atau polos. Tidak seragam.

---

## 6. Warna & latar

- **Kelangkaan aksen itu disiplin.** porto_1 memakai cyan persis di 3 tempat; porto_2 emas di 2 tempat.
- Empat strategi pergeseran suasana:
  - **Langkah kelas**: `.section--surface` / `--surface-2` (interior5), dark/light (porto_4)
  - **Overlay per-section**: `.amb::before` mendefinisikan ulang radial-gradient per `#id`, memindahkan hue dan sudut sumber cahaya (ceria)
  - **Keluarga token terpisah**: `--app-*` untuk UI palsu di dalam halaman (sanad), `--band-*` untuk permukaan yang gelap di kedua tema (smart-clustering)
  - **Semua warna dari lapisan WebGL**, latar DOM datar (porto_1/2/3)
- Token wajib: `--ease`/`--ease-expo`/`--spring`, `--maxw`, `--header-h` yang disuapkan ke `scroll-margin-top` dan `top` sticky.

---

## 7. Gaya komentar

Ini sendiri adalah tanda tangan. Setiap konstanta yang tidak jelas membawa **narasi apa-yang-dulu-rusak**, termasuk kesimpulan yang ditarik kembali dan alternatif yang ditolak.

Contoh nyata yang layak ditiru:
- *"Step diukur dari header yang ter-render, bukan di-hardcode. Step referensinya ~40-60px, tapi itu ukuran header mereka; punya kita harus cocok dengan punya kita atau strip-nya terpotong atau menyisakan celah mati."*
- *"Sebuah elemen sticky dibatasi content box induknya, jadi padding-bottom tidak membeli jangkauan sama sekali. Diukur dengan padding 396px: kartu 03 butuh s >= 854px untuk mencapai offset pin-nya tapi dipaksa lepas pada s <= 854 — jendela selebar nol, jadi ia tidak pernah nge-pin sekali pun."*
- *"Pembacaan itu berasal dari catatan tertulis sebelumnya yang ternyata salah saat diperiksa ulang — lebih baik periksa frame sumbernya daripada percaya ringkasan lama."*
- *"Angka ini diperkirakan dari rekaman ponsel terkompresi; setel dengan mata terhadap screenshot_crop/, jangan diperlakukan sebagai eksak."*

Aturannya: **komentari KENAPA sebuah angka, bukan APA yang dilakukan API.**

---

## 8. Yang tidak pernah dipakai

Berguna sebagai daftar larangan:
- Framework CSS (nol di semua 16 project — selalu `globals.css` tulis tangan)
- Carousel kartu / slider generik
- `ScrollTrigger.pin` sungguhan (pin selalu dipalsukan dengan section tinggi kosong + sticky)
- Canvas 2D untuk hal yang bisa SVG
- Wrapper Three.js (r3f, cobe, drei)
- Backend palsu
- Dead link — interior5 merender `<span>` bukan `<a>` untuk halaman yang belum ada

---

## 9. Kapan WebGL, kapan SVG

Pola yang konsisten di tujuh landing page Next.js:

| Kebutuhan | Alat |
|---|---|
| **Satu subjek besar di hero** (globe, peta, dokumen melayang, kepala) | Three.js tulis tangan |
| **Instrumen per-section** (chart, spine, orbit, radar, kontur) | SVG — `pathLength="1"` + `stroke-dashoffset`, `offset-path`, path terukur `getBoundingClientRect()` |
| **Tekstur latar** (grain, metaball, dot field) | shader mentah atau `feTurbulence` |
| **Mockup produk** | direkonstruksi di DOM/SVG, bukan screenshot |

Jangan pasang Three.js untuk sesuatu yang vektor secara hakikat.

---

## 10. Penerapan ke MUJ Construction

Status per 22 September 2026 — home MUJ melanggar prinsip §1:

| Section | Layout | Mekanik | Pelanggaran |
|---|---|---|---|
| Hero | full-bleed video | stagger masuk | — |
| ~~Sektor~~ | ✅ kisi hairline + potongan bangunan sticky | MENGUNGKAP (isolasi lapisan) | selesai 22 Sep 2026 |
| ~~Milestones~~ | ✅ spine vertikal + node belah ketupat, tahun outline | hover-only (tenang) | selesai 22 Sep 2026 |
| ~~Featured Projects~~ | ✅ showreel 2 baris counter-parallax, full-bleed | scroll-scrubbed | selesai 22 Sep 2026 |
| ~~Clients & Materials~~ | ✅ kartu kertas di atas pita gelap, 5 kolom logo | swap kolom bertimer | selesai 22 Sep 2026 |
| CTA | tengah | fade-up | — |

Tiga jebakan yang ditemukan saat mengerjakan Sektor — catat, karena akan
terulang di section berikutnya:

1. **`overflow: hidden` mematikan `position: sticky` seluruh turunan.** Pembungkus
   latar bersama di `app/[locale]/page.tsx` memakainya; sticky tidak pernah
   bekerja sampai diganti `overflow-x: clip`. Ini pelajaran yang sama persis
   dicatat porto_4 di `base.css`.
2. **Blok penampung sticky sebuah grid item adalah grid area-nya**, bukan seluruh
   grid. Judul yang ikut jadi grid item memakan baris pertama dan menyisakan
   jangkauan 72px saja. Judul harus di luar grid.
**Aturan polaritas terang (dari section Merek).** Kalau satu section butuh
permukaan terang — di sini karena kedua puluh logo partner berwarna penuh dan
digambar untuk latar terang — yang dibuat terang adalah OBJEK di dalamnya,
bukan sectionnya. Sectionnya tetap satu langkah dalam urutan gelap, sehingga
ritme antar section tidak berlubang. Dua syarat lain: (a) nada terangnya
diambil dari tangga nilai brand yang sama (`--color-paper` = hue brand-navy,
lightness ~94%), bukan putih netral yang hue-nya asing; (b) lompatan nilai
sebesar itu diberi jembatan — cahaya biru lemah di bawah kartu — supaya
terbaca sebagai perpindahan, bukan potongan. Jalan pintas yang harus dihindari:
`brightness-0 invert` untuk memaksa logo jadi putih; itu memang menyatu dengan
latar gelap, tapi membuang seluruh warna merek dan hasilnya suram.

**Dibatalkan 23 Sep 2026.** Kartu kertasnya dihapus: ia jadi satu-satunya pita
cerah di situs bertema navy gelap, dan itu tidak masuk akal secara tema berapa
pun bagusnya alasan teknisnya. Diukur ulang dengan logo PNG HD yang baru,
**14 dari 20 terbaca baik langsung di atas ramp gelap** — yang lemah cuma
sub-teks kecil (tagline Wasser, wordmark GRC board dan Nippon Paint). Jadi
premis "semua logo butuh latar terang" ternyata berlaku untuk aset SVG lama,
bukan untuk yang sekarang.

**Efek samping yang terlambat saya cek.** Memangkas padding transparan di
berkas PNG membuat tinta logo memenuhi kotaknya — jadi tinggi CSS yang sama
menampilkan mark **1,84x lebih besar** (rata-rata 21,8px menjadi 40px) tanpa
satu angka pun berubah di kode. Marquee di halaman Layanan jadi terlalu besar,
dan baru ketahuan setelah ditunjuk. Aturannya: **kalau aset diubah, ukur ulang
semua tempat yang memakainya** — bukan cuma tempat yang sedang dikerjakan.

Jarak judulnya juga sempat hilang karena sebab lain: `mb-8` di judul dicopot
waktu kartu kertas dipasang (kartunya punya `margin-top` sendiri), dan waktu
kartunya dibuang jaraknya ikut hilang tanpa ada yang mengembalikan. Pola yang
sama: **saat menghapus sebuah elemen, periksa apa saja yang dulu bergantung
padanya.**

Pelajarannya: yang dulu membuat strip ini suram bukan latar gelapnya, melainkan
`brightness-0 invert` + opacity 60% + ukuran kecil. Begitu ketiganya hilang,
latar gelap tidak jadi masalah. **Ukur ulang premisnya setiap kali asetnya
diganti.**

Pola lamanya hidup sebagai dua kelas di `globals.css` — `.logo-band` (pita gelap +
jembatan cahaya) dan `.logo-paper` (kartunya) — dipakai home dan `/services`.
Gerakannya tetap beda per halaman: home berganti kolom bertimer, services
bergulir marquee. Yang diseragamkan permukaannya, bukan mekaniknya.

**Aturan foto pendamping (dari Company Overview di halaman profil).** Kalau satu
blok teks berdampingan dengan foto, fotonya harus membuktikan klaim di teks itu,
bukan menghias. Contohnya: kalimatnya menyebut "di Jawa, Kalimantan, dan
Sumatra", jadi fotonya tiga proyek MUJ yang asli — satu per pulau, urut sama
dengan kalimatnya, tiap bingkai dilabeli nama pulau dan kotanya. Dua foto stok
siluet derek saat matahari terbenam yang dipakai sebelumnya membuktikan nol.

Dua jebakan tata letak di blok seperti ini:

1. **Offset manual (`mt-8` di satu kartu) tidak pernah rapi.** Ia meragakan tepi
   atas DAN bawah sekaligus tanpa ada yang bisa dijadikan acuan. Kalau mau
   hierarki, pakai ukuran bingkai yang beda dalam satu kisi — di sini kisi 5x2
   dengan satu bingkai `row-span-2` di samping dua bingkai kecil, sehingga
   bloknya selalu persegi panjang utuh.
2. **Rasio aspek tetap tidak bisa menyamai tinggi kolom teks.** Selisihnya ikut
   berubah mengikuti lebar layar dan sempat berbalik arah — 101px terlalu pendek
   di 1024, terlalu tinggi di 1440. Yang benar `h-full` mulai lg: kolom teks yang
   menentukan tinggi baris grid dan blok gambar menyamainya persis, jadi tepi
   atas dan bawah rata di lebar berapa pun. Rasio aspek hanya dipakai di bawah lg,
   saat kolomnya menumpuk dan tidak ada tinggi yang bisa disamai.

3. **Jangkauan sticky = tinggi kontainer − tinggi elemen.** Gambar 46vh terhadap
   daftar 737px hanya memberi 292px, sementara jarak ke baris terakhir ~440px —
   gambar hilang ke atas sebelum baris keempat terbaca. Perlu gambar lebih kecil
   dan baris lebih longgar.

Rencana perbaikan berurutan:
2. **Featured Projects** → komposisi offset atau stack, bukan 4 kolom rata
1. Tambahkan penomoran section sebagai benang dokumen — **sebagian**: 02/03/04 sudah terpasang, Hero dan Klien belum
2. Terapkan langkah latar berselang — **sebagian**: hanya Track Record yang punya pita sendiri

### Peta mekanik home per 22 Sep 2026

| Section | Mekanik | Arketipe |
|---|---|---|
| Hero | stagger masuk | video full-bleed |
| 02 Sektor | scroll-driven (IO + isolasi lapisan) | split sticky + kisi hairline |
| 03 Track Record | hover-only (IO sekali jalan) | spine vertikal + node belah ketupat |
| 04 Showreel | **scroll-scrubbed** (rAF → satu custom property) | dua baris berpapasan, full-bleed |
| Klien | **loop waktu** | marquee |
| CTA | fade-up | tengah |

Pasangan 04 → Klien disengaja: counter-parallax (berhenti saat scroll berhenti)
tepat sebelum marquee (jalan terus). Itu pasangan yang porto_4 catat sendiri —
*"the easiest way to get this section wrong is to give both the same treatment."*

---

## 11. Jebakan performa: `formats: ['image/avif', ...]`

Halaman terasa macet saat berpindah, padahal dokumen HTML-nya tiba dalam 0,15 s.
Penyebabnya `next.config.ts`: AVIF didaftarkan sebagai format pilihan pertama.
AVIF memang menghasilkan berkas jauh lebih kecil, tapi meng-encode-nya sekitar
2,5x lebih mahal dari WebP, dan `next/image` melakukannya saat permintaan
pertama datang. Di halaman Galeri dengan 42 foto, antrian encode itu
menjenuhkan proses Node sampai permintaan lain ikut tertahan.

Diukur di repo ini, halaman Galeri dengan cache gambar benar-benar kosong:

| Format | Total 42 foto | Foto paling lambat | Berat |
|---|---|---|---|
| AVIF + WebP | 3,79 s | 0,79 s | 1,18 MB |
| WebP saja | **1,69 s** | **0,54 s** | 2,20 MB |

Bayarannya ~25 KB per gambar. Halaman yang bisa dibuka lebih berharga.

Catatan cache: di dev, cache gambar ada di `.next/dev/cache/images`, BUKAN
`.next/cache/images`. Menghapus yang kedua tidak melakukan apa pun, dan tiap
pengukuran "cold" setelahnya sebenarnya warm — sempat membuat angka pertama
saya salah baca.

Yang TIDAK jadi penyebab, supaya tidak dicari ulang: rute dan `swapLocale`
sudah benar (`/id/gallery` -> `/en/gallery`), tidak ada elemen yang menutupi
tautan navbar (`elementFromPoint` mengenai tautannya), dan tidak ada `<Image>`
ber-`fill` yang lupa `sizes`.

---

## 12. Sistem warna latar: satu tanjakan, bukan blok per section

Keluhannya: antar section warnanya tidak menyambung. Auditnya menemukan tujuh
nilai latar yang tidak berhubungan dipakai berdampingan — `#000000`, `#05080f`,
`#04101f`, `#011328`, `#0b1726`, `#03172f`, `#021b4e`.

Hue-nya sebenarnya sudah mirip (212–222°). Yang rusak tiga hal lain:

1. **Saturasi melompat 50%–95%** di nilai-nilai yang semestinya satu keluarga.
2. **Tangga terangnya tidak berurut.** L* 6,9 / 8,0 / 9,6 / 9,8 praktis tak
   terbedakan, lalu meloncat ke 15,7. Jadi sebagian perbatasan tak terlihat dan
   sebagian lain menganga.
3. **`#000000` itu penyusup.** Hue 0°, saturasi 0% — keluarga yang sama sekali
   lain dari navy di sebelahnya. Perbatasan dengannya bukan cuma beda gelap,
   tapi beda hue dan chroma sekaligus. Itu yang paling terbaca sebagai potongan.

**Tangga permukaan.** Lima langkah dihitung di ruang LCh: hue Lab dikunci 274°,
L* naik rata ~2,5 per langkah, chroma ikut naik supaya navy-nya tetap pekat.
Diverifikasi bolak-balik: tidak ada langkah yang keluar gamut sRGB.

| token | L* | C | hex |
|---|---|---|---|
| `--color-surface-0` | 1,9 | 4,2 | `#030710` |
| `--color-surface-1` | 4,6 | 8,7 | `#08101c` |
| `--color-surface-2` | 7,0 | 12,6 | `#0a1626` |
| `--color-surface-3` | 9,5 | 16,9 | `#081b31` |
| `--color-surface-4` | 11,9 | 21,1 | `#04203c` |

**Aturannya: section TIDAK mengecat latarnya sendiri.** Satu `.page-ramp` di
`<main>` memegang seluruh warna halaman sebagai satu gradien panjang, dan semua
section transparan di atasnya. Dengan begitu perbatasan yang patah bukan sekadar
diperbaiki — ia jadi mustahil ada. Terukur di home: selisih warna di kelima
perbatasan section **0,000 dari 255**.

Kedalaman antar section dibuat dengan **cahaya yang tepinya luruh**
(`radial-gradient` ke transparan, seperti `.logo-band::after`) atau peredupan
bergradasi, tidak pernah dengan blok warna solid. Cahaya tidak meninggalkan
garis; blok selalu meninggalkan.

**Kartu selalu di atas puncak tanjakan.** `--color-brand-navy` dan
`--color-brand-navy-deep` diarahkan ke surface-3 dan surface-4, bukan diketik
ulang — menggeser tangga otomatis menggeser kartunya. Percobaan pertama memakai
surface-2/3 dan kartunya lenyap di zona tengah halaman: terukur rasio kontras
**1,04** terhadap latarnya. Sekarang minimum 1,09 dan kartu selalu lebih terang
dari tanjakan di titik mana pun.

Sejak kartu kertas dihapus (lihat §11), **tidak ada lagi permukaan terang sama
sekali** di situs ini. Seluruh halaman hidup di tangga navy gelap.

### Kaki hero: luruhkan MEDIA-nya, jangan tumpuk warna

Setelah tanjakan halaman dipasang, satu perbatasan masih terlihat kontras —
hero ke section berikutnya. Penyebabnya bukan tanjakannya, tapi peneduh milik
hero sendiri: `bg-gradient-to-t from-black` setinggi 160px yang berakhir di
**hitam buram** tepat di tepi bawah hero, sementara tanjakan di titik itu
bernilai `#040811`. Kanal biru meloncat 0 → 17 pada satu garis lurus, dan
hue-nya patah dari netral ke navy sekaligus.

Perbaikannya bukan menyetel warna peneduh supaya "mirip" — itu akan memaku
nilai yang ikut berubah setiap tinggi halaman berubah. Yang benar: beri
`mask-image` pada pembungkus media, sehingga foto, video, dan peneduhnya
memudar jadi transparan di kaki hero. Yang terlihat di perbatasan jadi tanjakan
halaman itu sendiri — di kedua sisi.

Diverifikasi dengan `elementsFromPoint` menyapu y−6 sampai y+6 di garis batas:
satu-satunya yang mengecat tinggal `.page-ramp` dan `body`. Media hero tidak
muncul sama sekali di sana, alpha mask-nya 0,000 tepat di tepi bawah.

Aturan umumnya: **kalau sebuah section punya media, akhiri medianya dengan
mask, bukan dengan lapisan warna.** Lapisan warna selalu memaku sebuah nilai;
mask menyerahkan perbatasan ke latar yang sudah menerus.

---

## 13. Aturan CTA: satu ajakan penutup per halaman

Home sempat menaruh tiga tautan ke halaman kontak: "Minta Penawaran" di navbar,
"Hubungi Kami" di section penutup, dan "Hubungi Kami" lagi di pita footer.

Tiga CTA sendiri bukan masalah — halaman panjang memang pantas menawarkan
beberapa titik konversi. Yang salah tiga hal lain:

1. **Dua di antaranya menembak di momen yang sama.** Section penutup dan pita
   footer hanya berjarak beberapa ratus piksel. Itu bukan "kesempatan di
   kedalaman scroll berbeda", itu satu titik keputusan yang ditanya dua kali.
2. **Tulisannya sama persis.** Keduanya "Hubungi Kami" ke `/contact`. Navbar
   setidaknya menjanjikan hal berbeda ("Minta Penawaran").
3. **Di `/contact` pita itu menautkan ke halaman yang sedang dibuka.** CTA mati.

Yang dihapus pita footer, bukan section penutup — section penutup punya judul,
kalimat pendukung, dan pilihan kedua ("Lihat Layanan") yang memberi jalan bagi
pengunjung yang belum siap. Itu momen konversi yang dirancang; pita footer cuma
mengulangnya dengan copy lebih lemah, di wadah yang tujuannya navigasi.

Tapi menghapusnya menyeluruh salah juga: home, profile, dan services punya CTA
penutup sendiri, sementara **projects, gallery, video, dan faq tidak punya sama
sekali**. Jadi pita itu dibuat bersyarat (`FooterCta`, lihat daftarnya di sana).

Aturannya: **tiap halaman berakhir dengan tepat satu ajakan penutup.**

| halaman | CTA di konten | pita footer |
|---|---|---|
| home, profile, services | 1 | 0 |
| projects, gallery, video, faq | 0 | 1 |
| contact | 0 | 0 |

Navbar tidak dihitung: ia menjanjikan hal lain (penawaran, bukan sekadar
kontak) dan melayani pengunjung yang memutuskan lebih awal, di posisi scroll
mana pun. Fungsinya tidak bertabrakan.

### Membedakan jalur, bukan sekadar mengurangi tombol

Menghapus yang duplikat baru separuh pekerjaan. Sisanya: yang tersisa harus
menjanjikan hal yang berlainan — pola yang dipakai interior5 lewat `CtaBand`
(WhatsApp + kirim brief) dan diadopsi ke sini sebagai `<CtaActions>`.

| titik | tujuan | untuk siapa |
|---|---|---|
| Navbar "Minta Penawaran" | `/contact` | memutuskan lebih awal, mau penawaran |
| CTA penutup — tombol 1 | WhatsApp | mau bicara sekarang, belum punya lingkup tertulis |
| CTA penutup — tombol 2 | `/contact` | sudah punya lingkup dan lokasi |
| Pita footer (halaman browse) | WhatsApp | jalur tergesek-paling-rendah |

Tautan WhatsApp-nya membawa kalimat pembuka (`common.waOpener`); tanpa itu
pengunjung mendarat di ruang chat kosong dan harus menyusun kalimat pertamanya
sendiri.

`/contact` tidak menampilkan pita WhatsApp meski bukan lagi tautan mati:
formulirnya sendiri berujung di WhatsApp, dan jalan pintas tepat di bawahnya
justru memotong brief terstruktur yang memang ingin dikumpulkan di sana.

---

## 14. Data yang sama, dua halaman: bentuknya harus berbeda

`milestones` di `lib/data/company.ts` dirender dua kali — home sebagai spine
vertikal, profil sebagai "Perjalanan Kami". Versi profil dulu empat kartu
membulat berjajar: bukan cuma generik, tapi menceritakan empat fakta yang sama
untuk kedua kalinya dengan cara yang lebih lemah.

Kalau satu data muncul di dua tempat, **bentuknya yang harus berbeda**, bukan
sekadar warnanya.

**Yang dipilih: blok revisi gambar kerja.** MUJ kontraktor; tiap gambar yang
mereka terbitkan memuat blok revisi — kolom REV, tanggal, uraian, ditambah
segitiga revisi (simbol baku untuk menandai bagian yang berubah). Memakai
konvensi dokumen mereka sendiri untuk menceritakan riwayat mereka sendiri itu
gerakan orang dalam, bukan template yang bisa ditempel ke industri mana pun.

Secara mekanik ia **satu-satunya tabel di situs ini**, dan itu yang membuatnya
tidak bisa tertukar dengan tetangganya yang memakai grid kartu dan kisi foto.

Yang dipertimbangkan lalu dibuang:

| ide | alasan gugur |
|---|---|
| bangunan tumbuh per lantai | `BuildingCutaway` di home sudah SVG potongan bangunan |
| timeline/spine vertikal | persis mekanik Milestones di home |
| log bor geoteknik | vertikal lagi, terlalu dekat dengan home |
| sumbu waktu proporsional | jujur, tapi menelanjangi jeda 2021→2026 jadi lubang kosong |

**Dua aturan yang lahir dari section ini:**

1. **Angka diturunkan, bukan diketik.** Jarak antar revisi (+1, +1, **+5** tahun)
   dihitung dari `year` tiap milestone. Empat kartu berjarak sama menyiratkan
   ritme yang tidak pernah terjadi; jeda lima tahun itu nyata dan lebih baik
   ditampilkan apa adanya.
2. **Nilai yang berubah saat digulir.** Angka "REVISI TERAKHIR" di kop naik
   00 → 04 mengikuti baris yang sudah terlewat. Section lain menggerakkan
   posisi; ini satu-satunya yang menampilkan angka yang berubah. Memakai
   `Math.max`, bukan increment, supaya melompat-lompat scroll tidak merusak
   hitungannya.

Arah masuknya juga sengaja dari kiri, bukan naik dari bawah — arah itu sudah
dipakai reveal di section lain.

---

## 15. Visi/Misi/Nilai: dua register dalam satu section

Versi lama sembilan kotak berbentuk sama, dan dua di antaranya rusak beneran:
kartu Visi dan Misi hanya **132px** di layar 1500px, jadi kalimatnya patah tiap
**15 karakter**. Rentang yang terbaca 45–75. Itu bug keterbacaan, bukan selera —
dan ia tidak terlihat di layar sempit, cuma muncul justru di layar lebar, karena
`lg:col-span-5` yang dipecah lagi jadi `md:grid-cols-2`.

**Perbaikannya bukan melebarkan kartunya, tapi menyadari keduanya bukan kartu.**
Visi dan misi itu PERNYATAAN; pernyataan tidak butuh bingkai, ia butuh lebar
baris yang benar. Keduanya dilepas dari kotak, dibatasi `max-width: 62ch`, dan
dipisah satu garis rambut vertikal saja. Hasil ukur: 132px/15 karakter menjadi
**548px/56 karakter**.

Nilai justru kebalikannya: ia **kewajiban**, dan kewajiban dipasang di papan.
Bentuknya diambil dari rambu wajib K3 — lingkaran biru pekat dengan piktogram
putih, yang di ISO 7010 artinya harfiah "ini harus dilakukan". Persis definisi
sebuah nilai perusahaan, dan satu-satunya lingkaran di situs yang isinya
persegi semua.

**Satu papan, dibagi garis rambut jadi enam sel — bukan enam kartu.** Selnya
tidak punya bingkai sendiri, hanya pemisah kanan dan bawah. Itu yang membuat
keenamnya berhenti terbaca sebagai pengulangan: papan memberi alasan kenapa
mereka berdiri bersama.

Ide yang dipertimbangkan lalu dibuang:

| ide | alasan gugur |
|---|---|
| piagam/pasal perusahaan | blok revisi di atasnya (§14) baru memakai register dokumen teknis |
| nilai sebagai kolom penyangga visi | `BuildingCutaway` sudah memegang metafora struktur |
| stiker kompetensi di helm | gimmick |
| susunan radial / stempel | sulit dibaca dan sulit responsif |

**Section ini sengaja diam.** Tetangganya di atas punya angka yang berubah saat
digulir; aturan larangan dua section kinetik berdampingan berlaku, jadi di sini
geraknya hanya hover pada cakram rambunya.

Aturan umum yang lahir di sini: **kalau satu blok teks patah di bawah ~45
karakter per baris, itu bug, bukan gaya — dan biasanya tandanya elemen itu
sedang dipaksa jadi bentuk yang salah.**

---

## 16. Biru brand: satu token yang memikul dua peran berlawanan

Keluhannya: tombol birunya terlalu cerah, tidak menyatu dengan sekitarnya.
Diukur, penyebabnya bukan terangnya saja — ada tiga selisih sekaligus terhadap
tangga permukaan:

| | hue Lab | chroma | L* |
|---|---|---|---|
| tangga permukaan | 274–275° | 4–21 | 2–12 |
| `#0156c5` (lama) | **290°** | **67,6** | 39,1 |

Lompatan L* +27 itu **benar** — CTA utama memang harus jelas lebih terang.
Yang salah hue melenceng 15° dan chroma tiga kali lipat apa pun di sekitarnya.
Pola yang sama persis dengan `#000000` di §12: bukan sekadar beda gelap-terang,
tapi beda keluarga warna.

**Temuan kedua, lebih serius.** `--color-brand-blue-bright` dipakai untuk dua
peran dengan syarat kontras yang saling berlawanan: sebagai **warna teks** di
atas latar gelap (butuh terang) dan sebagai **isian tombol hover** dengan teks
putih di atasnya (butuh gelap). Disapu sepanjang L* 44–60, nilai terbaik yang
bisa dicapai satu warna cuma **4,36** dari syarat 4,5 — artinya tidak ada nilai
tunggal yang benar. Token itu memang harus dipecah.

Tiga token, semuanya dikunci di hue 275°:

| token | peran | nilai |
|---|---|---|
| `--color-brand-blue` | isian tombol utama | `#0057a5` |
| `--color-brand-blue-bright` | isian hover, border, fokus isian | `#006bbe` |
| `--color-brand-blue-ink` | aksen teks & outline fokus di atas gelap | `#4888d6` |

Hasil ukur — keempat peran lolos, dan **dua di antaranya sebelumnya gagal**:

| pemeriksaan | lama | baru |
|---|---|---|
| teks putih di atas tombol | 6,69 | **7,22** |
| teks putih di atas tombol hover | 3,94 ❌ | **5,46** |
| aksen teks di atas surface-1 | 4,84 | **5,24** |
| aksen teks di atas surface-4 | 4,17 ❌ | **4,52** |

Aturan yang lahir: **kalau satu token warna dipakai sebagai isian DAN sebagai
warna teks, ia hampir pasti sudah salah** — keduanya menarik kontras ke arah
berlawanan. Pecah menurut peran, jangan cari kompromi.

---

## 17. Galeri: repetisi teks itu gejala, penyakitnya data ganda

Keluhannya: judul foto berulang-ulang padahal tempatnya sama — "Kantor Customer
Service — Yogyakarta" lalu "CS Yogyakarta — Interior". Auditnya menemukan
penyebab yang lebih dalam daripada penulisan copy:

- `lib/data/gallery.ts` (445 baris, 42 item) adalah **salinan tangan paralel**
  dari foto yang sudah ada di `projects.ts`.
- `projects.ts` SUDAH menyimpan metadata per foto di `subProjects[]`:
  `imageUrl`, `location` (nama area sebenarnya — "Resepsionis", "Zona
  Workstation"), dan `stats`.
- Karena satu proyek menyumbang 2–3 foto, judul di galeri harus **dikarang
  berbeda-beda untuk tempat yang sama**. Itu variasi karangan, bukan informasi.
- Galeri bahkan punya taksonomi kategorinya sendiri (`'Office Fit-Out'`,
  `'Residential'`) yang berjalan paralel dengan milik proyek (`'fitout'`,
  `'residential'`) — dua daftar untuk satu kumpulan pekerjaan.

**Perbaikannya menghapus sumber keduanya**, bukan menulis ulang copynya.
`gallery.ts` dan `GalleryGrid.tsx` dihapus; galeri diturunkan dari `projects`.
Akibatnya: 42 judul dan 42 deskripsi karangan hilang, satu taksonomi hilang,
dan **42 foto jadi 60** karena galeri lama cuma memakai sebagian.

**Bentuknya: lembar kontak, dikelompokkan per proyek.** Nama proyek disebut
SEKALI per kelompok, bukan sekali per foto — jadi pengulangannya hilang secara
struktural, bukan karena teksnya dihapus. Bingkainya berhimpit dipisah garis
rambut (bukan kartu berjarak), dianotasi sekali di margin kiri dengan nomor
gulungan, nama proyek, lokasi, dan kategori.

Label per foto tetap ada tapi muncul hanya saat hover, dan isinya
`subProjects[].location` — data asli, bukan judul karangan. Di layar sentuh
label ditampilkan permanen karena tidak ada hover.

Ide yang dibuang:

| ide | alasan gugur |
|---|---|
| masonry / justified gallery | mainstream, dan tetap butuh caption per foto |
| grid polos + lightbox | menyembunyikan konteks di balik klik; klien tidak tahu sedang melihat apa |
| murni gambar tanpa teks sama sekali | menghapus repetisi sekaligus menghapus bukti — galeri kontraktor harus bisa menjawab "proyek siapa, di mana" |

**Aturan yang lahir: kalau teks terasa berulang, periksa dulu apakah datanya
yang dobel.** Menulis ulang copy hanya menyamarkan gejalanya; selama dua sumber
masih ada, variasi karangan akan tumbuh lagi setiap kali ada foto baru.

---

## 18. FAQ: akordeon cuma sepertiga masalahnya

Tiga hal yang salah, dan bentuk UI-nya hanya salah satu:

1. **Pembagian "Umum" vs "Detail" tidak berarti apa-apa.** Lingkup sipil,
   elektrikal, MEP, dan plumbing masuk "Detail", sementara "apa saja layanan
   MUJ" masuk "Umum". Visi, misi, dan nilai juga terdampar di "Detail".
2. **Dua akordeon berdampingan, 8 lawan 16 item.** Mata tidak bisa memindai dua
   daftar yang buka-tutup sendiri-sendiri, dan kolomnya timpang jauh.
3. **Dua puluh empat pertanyaan tanpa satu pun cara mencari.**

**Empat bab yang benar-benar membedakan isi** menggantikan pembagian palsu itu:
Tentang perusahaan (7), Lingkup pekerjaan (6), Cara kerja (5), Prinsip & bukti
(6). Bab dirujuk lewat id di `faq.ts`, bukan dengan memindahkan objeknya — teks
tanya jawabnya tidak tersentuh sama sekali, karena teks itu juga yang dipakai
`faqJsonLd`. Ada penjaga di modulnya: kalau jumlah pertanyaan di bab tidak sama
dengan `faqItems`, build gagal, bukan pengunjung yang menemukan.

**Jawabannya sengaja tidak disembunyikan di balik klik.** Akordeon dipakai untuk
menghemat ruang, tapi jawaban di sini pendek-pendek: menampilkannya semua
membuat halaman bisa dipindai sekali lihat, menghapus satu klik, dan tidak
mengandalkan JavaScript untuk dibaca. Untuk sebuah FAQ ini justru pilihan yang
jarang diambil — dan itu yang membuatnya tidak terbaca seperti template.

**Yang menggantikan akordeon sebagai alat temu: pencarian yang menyaring
seketika.** Itu yang sebenarnya dibutuhkan pada 24 pertanyaan — bukan melipatnya,
tapi mempersempitnya. Satu-satunya penyaringan berbasis teks di situs ini;
galeri memakai tombol kategori, bukan ketikan.

**Bab yang memang urutan digambar sebagai urutan.** Lima pertanyaan alur kerja
(alur → survei → 3D → pelaksanaan → instalasi) bukan kumpulan pertanyaan lepas,
jadi klausanya disambung satu garis lewat titik bernomor. Bab lain tidak.

Aturan yang lahir: **sebelum mengganti bentuk UI-nya, periksa dulu apakah
pengelompokan datanya masuk akal.** Akordeon yang cantik di atas taksonomi yang
ngawur tetap tidak bisa ditemukan isinya.

---

## 19. "Ukur Dulu, Baru Hitung": klaim yang dilumpuhkan sendiri

Section ini punya tulisan terbaik di seluruh situs — spesifik, bisa diuji, dan
betul-betul membedakan:

> Setiap penawaran kami berangkat dari survei lapangan, bukan dari daftar harga
> umum. Kondisi bangunan lama, akses masuk, dan titik utilitas menentukan biaya
> jauh lebih besar daripada luas ruangannya.

Lalu tepat di bawahnya: empat lencana — **Mutu, Keselamatan, Tepat Waktu,
Transparan**. Semuanya bisa diklaim kontraktor mana pun di dunia, dan dua di
antaranya sudah tampil di papan nilai halaman Profil. Jadi section ini membuat
klaim tajam, lalu membuktikannya dengan janji yang tidak membuktikan apa-apa.

**Perbaikannya bukan mempercantik lencananya, tapi membuang sama sekali.**
Argumennya sudah lengkap di kalimat itu sendiri, jadi argumennya yang
digambarkan: dua kolom yang sengaja timpang.

| | melihat |
|---|---|
| Daftar harga umum | 1 faktor |
| Survei lapangan MUJ | 6 faktor |

Kolom kiri nyaris kosong, dan sisanya diarsir miring — penanda baku di gambar
kerja untuk area di luar lingkup. **Ketimpangan itulah isi pesannya**; tidak ada
satu kata pun yang perlu menyuruh pembaca menyimpulkan. Tidak ada section lain
di situs ini yang memakai perbandingan, dan tidak ada yang sengaja menyisakan
ruang kosong sebagai argumen.

Arsirnya penting: tanpa itu, kekosongan kolom kiri terbaca seperti tata letak
yang rusak, bukan seperti maksud.

Seluruh isi kolom kanan berasal dari teks MUJ yang sudah ada — tiga dari kalimat
pembuka section ini, dua dari jawaban FAQ soal tahap survei, satu (luas ruangan)
justru dipertahankan di kedua kolom supaya jelas survei tidak mengabaikannya,
hanya tidak berhenti di situ. Angkanya diturunkan dari panjang daftar.

Aturan yang lahir: **kalau sebuah section sudah menyatakan klaim yang spesifik,
jangan menambahi janji generik di bawahnya.** Yang generik tidak menambah bobot,
ia menurunkan klaim spesifiknya ke level yang sama.

---

## 20. "Sektor yang Kami Tangani": dua duplikasi sekaligus, plus foto fiktif

Tiga temuan, dan bentuk kartunya yang paling ringan:

**1. Data yang sama dirender tiga kali.** `sectors` tampil di home (kisi hairline
+ gambar potongan bangunan), di section ini, dan di kolom footer. Ini kejadian
ketiga dari pola yang sama setelah milestones (§14) dan galeri (§17).

**2. Dua section di halaman yang sama menceritakan hierarki yang sama.**
"Sektor yang Kami Tangani" memakai chip singkat, "Sepuluh Lingkup yang Kami
Kerjakan" memakai bentuk lengkap — dan chip-nya memang ringkasan lingkupnya:
`highlights` Sipil persis judul tiga `serviceDetails` pertama.

**3. Keempat fotonya hasil generate AI.** Pose empat pekerja bersedekap, logo
derek yang tergaruk, ekskavator cacat — dan orang-orang di dalamnya bukan tim
MUJ. Empat berkas, 4,6 MB, dipajang sebagai dokumentasi kerja sendiri padahal
MUJ punya 60 foto proyek asli di disk.

**Perbaikannya menggabungkan kedua section**, bukan mempercantik salah satunya.
Satu section berisi empat divisi, tiap divisi memuat lingkup pekerjaannya yang
sebenarnya. Hierarkinya jadi terlihat — mana pekerjaan yang masuk divisi mana —
dan itu informasi yang tadinya hilang karena sepuluh lingkupnya disajikan
sebagai daftar datar.

Pemetaan divisi ditulis lewat JUDUL lingkupnya, bukan indeks, jadi menyisipkan
atau mengurutkan ulang `serviceDetails` tidak diam-diam memindahkan pekerjaan ke
divisi yang salah. Ada penjaga: kalau jumlah lingkup di divisi tidak sama dengan
`serviceDetails`, build gagal.

**Tanpa kartu sama sekali.** Nama divisi diset besar, angkanya digambar sebagai
garis luar di margin, dan lingkupnya menggantung di bawahnya sebagai baris
berpemisah garis rambut. Ritmenya dari skala huruf, bukan dari kotak yang
diulang empat kali. Tag antar lingkup dipisah titik, bukan chip berbingkai —
tiga chip dikali sepuluh lingkup itu tiga puluh kotak yang tidak menambah apa
pun selain kebisingan.

Aturan yang lahir: **kalau satu halaman punya dua section yang menjelaskan hal
yang sama pada dua tingkat kedalaman, itu satu section yang belum selesai
dirancang** — gabungkan, jangan seragamkan gayanya.

---

## 21. Alur kerja: dua kali revisi, dua pelajaran berbeda

**Versi pertama** tiga kartu sejajar dengan angka hantu 01/02/03 — pola "proses"
paling umum di web, dan justru membuang satu-satunya sifat yang membuat proses
jadi proses: **arah**. Tiga kotak bersebelahan mengatakan "tiga hal", bukan
"dulu, lalu, lalu".

Dan yang hilang lebih besar dari itu. Ketiga deskripsinya sebenarnya bicara soal
**syarat**, bukan kegiatan — "…sebelum apa pun digambar", "…sebelum pekerjaan
fisik dimulai", "…sesuai desain yang sudah disetujui". Itu janji paling tajam di
halaman ini, terkubur di kalimat ketiga masing-masing kartu.

**Versi kedua memperbaiki itu tapi menambah masalahnya sendiri.** Tiap pemisah
diberi label "GERBANG" dan simbol katup P&ID. Keduanya terasa cerdas saat
dirancang, dan keduanya salah:

- Pengunjung tidak tahu apa itu "gerbang" di tengah alur kerja. Itu kosakata
  perancang, bukan kosakata pembaca — sebuah kategori yang ada demi melayani
  konsep, bukan demi yang membaca.
- Tidak ada yang membaca dua segitiga bertemu ujung sebagai katup. Simbol
  P&ID memang dipakai MUJ di pekerjaan plumbing, tapi keautentikannya cuma bisa
  dinikmati orang yang sudah tahu — dan mereka bukan audiens halaman ini.

Keduanya dibuang. **Yang tersisa hanya kalimatnya**, dan kalimat itu memang
sudah lengkap sendiri:

> Tidak ada yang digambar sebelum survei selesai.
> Tidak ada pekerjaan fisik sebelum desain disetujui klien.

Ditulis utuh tanpa kata ganti "ini", supaya bisa dibaca tanpa bergantung pada
posisinya di layar. Satu palang merah memotong alur sudah cukup menandai bahwa
ada yang berhenti di titik itu — tanpa satu pun kata yang perlu dijelaskan.

Satu keputusan teknis yang bertahan dari versi kedua: **`display: contents` pada
pembungkus `<li>`**. Tahap dan pemisahnya jadi anak langsung grid sehingga bisa
berselang-seling mendatar, tapi strukturnya tetap `<ol><li>` yang benar secara
semantik — tanpa kotak pembungkus tambahan yang justru mengembalikan kesan
kartu.

**Dua aturan dari section ini:**

1. **Kalau isi sebuah section berulang kali menyebut kata "sebelum", yang
   sedang dijelaskan bukan daftar langkah — melainkan syarat.** Gambar
   syaratnya.
2. **Label yang butuh dijelaskan adalah label yang harus dibuang.** Kalau sebuah
   kata atau simbol hanya bisa dibaca oleh yang sudah paham konsepnya, ia
   melayani perancangnya, bukan pembacanya — dan itu terbaca sebagai slop
   berapa pun otentiknya asal-usulnya.

---

## 22. Galeri vs Proyek: isinya sama, sumbunya harus beda

Dua halaman memakai dua puluh proyek yang sama. Menyeragamkan gayanya tidak
menyelesaikan apa pun — yang harus dibedakan **sumbu pengelompokan dan apa yang
diutamakan**, karena itu yang menentukan pertanyaan mana yang bisa dijawab.

| | Galeri | Proyek |
|---|---|---|
| Dikelompokkan per | proyek | pulau → kota |
| Yang utama | foto (60 bingkai) | fakta (kota, kategori, lingkup) |
| Menjawab | "seperti apa hasil kerjanya" | "pernah kerja di tempat & sektor saya" |
| Bentuk | lembar kontak | daftar berbaris rapat |

**Versi lama halaman Proyek penampil satu-proyek-sekali**: hero setinggi layar,
tiga kartu sub-proyek, lalu daftar dua puluh tombol untuk berganti. Untuk
menilai proyek ke-15 pengunjung harus menggulir ke bawah, mengklik, lalu
menggulir naik lagi. Sebuah portofolio justru harus bisa dipindai sekaligus —
dan halaman itu juga nyaris kembar dengan Galeri.

**Sumbu geografis dipilih karena itu satu-satunya klaim yang diulang di situs
ini tapi tidak pernah bisa diperiksa.** Badge "9 KOTA" di hero dulu **diketik
tangan**: string `location` sengaja ditulis bebas untuk dibaca manusia
("Jakarta", "TMT Building, Jakarta", "Cibubur, Jawa Barat" — dan Cibubur bahkan
ditulis dua versi), jadi mustahil dihitung. Ditambahkan field `city` dan
`island` yang sudah dinormalkan; sekarang **20 proyek / 9 kota / 3 pulau**
diturunkan dan ikut berubah kalau proyek bertambah. Angka hasil hitung itu
kebetulan sama dengan yang dulu diketik — tapi sekarang ia terbukti, bukan
dipercaya.

Efek sampingnya bagus: menyaring ke "MEP & Elektrikal" menyisakan tiga proyek
**di ketiga pulau sekaligus** — jangkauan yang tidak pernah terlihat waktu
proyeknya ditampilkan satu per satu.

Tiap baris memuat fakta lingkupnya langsung dari `subProjects[].stats`, jadi
tidak ada yang perlu diklik untuk tahu isi sebuah proyek. Halaman turun dari
dua puluh layar penuh menjadi **3838px**.

Aturan yang lahir: **kalau dua halaman memakai data yang sama, bedakan sumbunya,
bukan gayanya.** Gaya yang berbeda di atas sumbu yang sama tetap menghasilkan
dua halaman yang menjawab pertanyaan yang sama.

---

## 23. Form kontak: isian yang tidak menentukan jawaban harus dibuang

Form lama meminta sembilan isian. Empat di antaranya tidak pernah dibutuhkan
untuk membalas:

- **Telepon dan email** — pesannya tiba lewat akun WhatsApp pengirimnya
  sendiri, jadi MUJ sudah memegang kontaknya begitu chat masuk. Meminta ulang
  menambah dua isian tanpa menambah satu pun informasi.
- **Luas area dan target waktu** — keduanya justru ditentukan saat survei.
  Menanyakannya di depan memaksa pengunjung menebak, dan tebakan itu tidak
  dipakai siapa pun. Ironisnya section "Ukur Dulu, Baru Hitung" di halaman
  Layanan (§19) mengatakan persis itu.

Sisa empat, dan tiap isian masih menentukan jawaban: siapa, pekerjaan apa, di
mana, apa yang ingin dikerjakan.

**Kontras isian.** Versi lama menaruh isian `brand-navy/60` di atas kartu
`brand-navy-deep`. Setelah kedua token itu diselaraskan ke tangga permukaan
(§12), keduanya jadi nyaris senilai — kotak isian berhenti terbaca sebagai
kotak isian. Aturannya sederhana: **isian harus terlihat cekung**. Kartu satu
langkah lebih terang dari tanjakan halaman, isian satu langkah lebih gelap dari
kartunya, plus garis 18% dan cincin fokus (bukan sekadar ganti warna garis —
pada garis 1px perubahan warna mudah terlewat).

**Salam menurut waktu.** Pesan WhatsApp dibuka salam sesuai jam pengirim:

| jam | ID | EN |
|---|---|---|
| 04–10 | Selamat pagi | Good morning |
| 11–14 | Selamat siang | Good afternoon |
| 15–17 | Selamat sore | Good afternoon |
| 18–03 | Selamat malam | Good evening |

Batasnya mengikuti kebiasaan sehari-hari, bukan pembagian enam jam yang rapi:
"siang" mulai pukul 11, dan "malam" membentang melewati tengah malam. Bahasa
Inggris hanya mengenal tiga bagian, jadi "sore" ikut ke afternoon.

**Jamnya dioper masuk, tidak dipanggil di dalam fungsi.** Dua alasan, dan
keduanya penting:

1. Fungsinya jadi murni dan bisa diuji tanpa memalsukan waktu sistem —
   `check.mjs` menguji seluruh 24 jam dan semua batasnya.
2. Halaman ini dirender di server lebih dulu. Jam server hampir pasti bukan jam
   pengunjung, jadi salam harus dihitung di klien, **saat tombol ditekan** —
   bukan saat render, yang juga akan membuat markup server dan klien berbeda.

---

## 24. Persiapan deploy review: yang dibersihkan dan kenapa

Deploy pertama ke Vercel bukan untuk publik, tapi untuk penyunting copy yang
tidak punya akses kode. Itu mengubah apa yang dianggap wajib.

**1. Tidak diindeks secara bawaan.** `robots.ts` lama mengizinkan semuanya, jadi
deploy produksi di `*.vercel.app` akan terindeks Google — lengkap dengan copy
yang masih akan diubah, di domain yang bukan domain resmi. Sekarang
`NEXT_PUBLIC_ALLOW_INDEXING` bawaannya mati dan tiap halaman membawa meta
`noindex`.

Satu jebakan yang sengaja dihindari: **`robots.txt` tetap mengizinkan perayapan.**
Larangan indeks dipasang sebagai meta `noindex`, dan Google hanya bisa membaca
meta itu kalau boleh merayap. `Disallow: /` justru membuat `noindex`-nya tidak
pernah terbaca. Yang ditahan hanya baris sitemap-nya.

**Revisi setelah tahu Vercel hanya sementara.** Versi pertama bawaannya noindex
di mana pun, dengan saklar yang harus dinyalakan saat launch. Begitu jelas
production akhirnya di server kantor, risikonya terbalik: lupa satu variabel saat
build di sana berarti situs resmi tidak pernah muncul di Google, diam-diam.
Saklarnya sekarang ikut tempat deploy — Vercel menyetel `VERCEL=1` sendiri saat
build, jadi Vercel otomatis noindex dan server lain otomatis diindeks. **Lebih
baik keputusan yang diturunkan dari keadaan daripada keputusan yang harus
diingat seseorang.**

**2. `SITE_URL` jatuh ke domain Vercel, bukan domain resmi.** OG image, canonical,
hreflang, sitemap, dan JSON-LD semuanya dibangun dari sini. Versi lama langsung
jatuh ke `multitechutamajaya.com`, jadi pratinjau tautan yang dibagikan lewat
WhatsApp akan mencari gambarnya di domain yang belum hidup. Sekarang urutannya:
variabel eksplisit → domain produksi Vercel → URL deploy → domain resmi.
Aman karena `SITE_URL` tidak pernah dirender komponen klien.

**3. Angka yang diketik tangan diganti placeholder.** "20 proyek" dan "9 kota"
ada di empat tempat per bahasa — dua badge hero, kalimat hero, dan judul halaman
Proyek (bahkan dieja dengan kata). Untuk penyunting copy ini bahaya nyata:
mengubah angka di satu tempat membuat situsnya membantah dirinya sendiri.
`withReach()` mengisi `{projects}`, `{cities}`, `{islands}` dari data.

**4. Salinan JS dari token CSS dihapus, bukan disinkronkan.** Objek `brand` di
`site.config` menyimpan hex warna untuk SVG chevron footer. Waktu token CSS
dipindah ke tangga permukaan (§12), salinan ini tertinggal — chevron mengisi
`#050404` (hitam netral lama) di atas footer `#030710`. Menyinkronkannya hanya
menunda kejadian yang sama; SVG-nya sekarang memakai kelas token langsung.

**5. Copy yang tidak lewat kamus.** Tagline hero dan motto footer berbahasa
Inggris di `site.config`/JSX, jadi tidak bisa disunting lewat kamus dan tidak
bisa dibedakan per bahasa. Alt foto di halaman Layanan berbahasa Indonesia dan
ikut tampil di versi Inggris. Ketiganya dipindah ke kamus atau ke data.

**6. Sisa yatim.** `Reveal.tsx` (tak diimpor siapa pun), empat kunci kamus per
bahasa, dan lima field `site.config` yang tidak dibaca — dua di antaranya
bahkan salah nilai (`locale: 'en_ID'`, jam kerja dalam format AM/PM Inggris).

Aturan yang lahir: **sebelum memberi akses ke orang yang tidak membaca kode,
pastikan setiap teks yang ia lihat bisa ia ubah di satu tempat, dan setiap angka
yang ia lihat tidak bisa ia ubah di satu tempat saja.**

