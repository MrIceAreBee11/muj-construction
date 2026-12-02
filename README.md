# MUJ Construction — Company Website

![status](https://img.shields.io/badge/status-review%20copy-0057A5) ![build](https://img.shields.io/badge/build-next.js-black) ![license](https://img.shields.io/badge/license-proprietary-lightgrey)

Situs resmi **PT. Multitech Utama Jaya (MUJ Construction)** — kontraktor sipil, elektrikal, mekanikal elektrikal, dan plumbing yang berbasis di Bekasi.

## Tentang

Dibangun dengan **Next.js App Router** (Static Site Generation) + **Tailwind CSS v4**, dwibahasa (`/id` dan `/en`). Hasil migrasi dari SPA Vite hasil scaffold Google AI Studio, yang seluruh navigasinya berupa `useState` sehingga tidak punya URL, tidak bisa di-deep-link, dan tidak terbaca mesin pencari. Kedelapan halaman kini diprerender sebagai HTML statis penuh, di kedua bahasa.

## Di mana copy-nya

**Semua teks yang terlihat pengunjung ada di dua berkas:**

| Berkas | Isi |
|---|---|
| `lib/i18n/id.ts` | seluruh copy bahasa Indonesia |
| `lib/i18n/en.ts` | seluruh copy bahasa Inggris |

Keduanya berstruktur sama, dikelompokkan per halaman (`home`, `profile`, `services`, `projects`, `gallery`, `faq`, `contact`, `footer`). Bahasa Inggris dikunci ke tipe bahasa Indonesia, jadi kunci yang terlupa di salah satunya gagal saat build.

Data yang bukan kalimat lepas — nama proyek, lokasi, isi FAQ, lingkup layanan — ada di `lib/data/*`, juga dalam dua bahasa per entri.

**Angka otomatis.** Teks yang memuat `{projects}`, `{cities}`, atau `{islands}` diisi dari data proyek saat build. Kata-kata di sekitarnya boleh diubah bebas, tapi **jangan ganti placeholder-nya dengan angka** — angka itu muncul di beberapa tempat dan harus sama di semuanya.

**Menerima revisi dari penyunting copy.** Paling mudah dikerjakan kalau tiap revisi berisi: URL halaman, tangkapan layar bagian yang dimaksud, teks lama, dan teks baru. Dari situ teksnya tinggal dicari di `id.ts` atau `en.ts`.

## Struktur

```
app/              rute + metadata per halaman, robots.ts, sitemap.ts
components/
  layout/         Navbar, Footer, PageHero, FooterCta
  home/           seksi-seksi halaman depan
  profile/        RevisionLog, Principles
  services/       FactorCompare, ScopeDivisions, ProcessGates
  projects/       WorkRegister
  gallery/        ContactSheet
  faq/            FaqManual
  contact/        EnquiryForm
  ui/             CtaActions, LogoCarousel, LogoMarquee
lib/
  i18n/           kamus copy (id, en), konfigurasi bahasa, rute
  data/           projects, services, faq, partners, company, videos
  site.config.ts  data perusahaan, URL situs, saklar indeksasi
  whatsapp.ts     penyusun pesan WhatsApp (modul murni)
public/           foto proyek, logo partner (PNG), company profile PDF
docs/STYLE.md     keputusan desain per section dan alasannya
```

## Menjalankan

```bash
npm install
npm run dev
```

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Build produksi |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` (strict) |
| `npm run check` | Assert jalur lead: susunan pesan WhatsApp, salam per jam, URL wa.me, matematika gerak |

## Konfigurasi

| Variabel | Default | Keterangan |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | domain Vercel (saat di Vercel), selain itu `https://multitechutamajaya.com` | Basis URL untuk canonical, Open Graph, sitemap, dan JSON-LD |
| `NEXT_PUBLIC_ALLOW_INDEXING` | otomatis: mati di Vercel, hidup di tempat lain | Paksa dengan `true`/`false` kalau perlu |
| `NEXT_PUBLIC_WA_NUMBER` | `6281387135358` | Nomor tujuan form, digit tanpa tanda baca |

## Deploy

**Vercel hanya sementara** — untuk review copy, lalu dihapus. Production akhirnya di server kantor MUJ.

### Review di Vercel

Tidak ada variabel yang perlu diisi.

1. Push branch ini ke GitHub.
2. Di [vercel.com](https://vercel.com) → **Add New → Project** → impor repo ini. Framework terdeteksi otomatis sebagai Next.js.
3. Deploy, bagikan URL `*.vercel.app`-nya ke penyunting.

Selama di Vercel situs **otomatis tidak diindeks Google** (meta `noindex`), dan pratinjau tautannya memakai domain Vercel sendiri. Setelah review selesai, hapus proyeknya di Vercel → Settings → Delete Project.

### Production di server kantor

Indeksasi menyala otomatis dan `SITE_URL` jatuh ke `https://multitechutamajaya.com` — tidak ada saklar yang harus diingat. Yang perlu diperhatikan:

- Jalankan sebagai server Node (`npm run build` lalu `npm run start`), bukan ekspor statis: `next/image` butuh server untuk mengoptimasi foto.
- Variabel `NEXT_PUBLIC_*` dibaca **saat build**, bukan saat jalan. Mengubahnya berarti build ulang.
- Kalau domain resminya berbeda, set `NEXT_PUBLIC_SITE_URL` sebelum build.

## Yang masih menunggu data dari MUJ

Bagian berikut sengaja dibiarkan kosong dan otomatis tidak dirender sampai datanya ada:

- `lib/data/company.ts` → `leadership` — susunan pengurus asli.
- `lib/site.config.ts` → `socials` — URL akun media sosial resmi.
- `lib/data/videos.ts` — rekaman lapangan asli. Satu klip yang ada sekarang
  ditandai `isConceptVisual` dan tampil dengan label "Concept visual".
