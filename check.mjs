/**
 * Satu check runnable tanpa framework untuk jalur lead.
 * Jalankan dengan: npm run check   (Node melepas anotasi TS sendiri)
 *
 * Yang diperiksa hanya bagian murni: penyusunan pesan dan pembentukan URL
 * wa.me. Form dan pembukaan tab diverifikasi lewat browser.
 */
import assert from 'node:assert/strict';
import { buildEnquiryMessage, daypartFor, greetingFor } from './lib/whatsapp.ts';
import { WA_NUMBER, waLink } from './lib/site.config.ts';
import {
  clamp01,
  parallaxOffset,
  sectionProgress,
  SHOWREEL_RATIO_ROW_1,
  SHOWREEL_RATIO_ROW_2,
} from './lib/motion.ts';

const enquiry = {
  name: 'Budi Santoso',
  work: 'Fit out kantor',
  location: 'Bekasi, Jawa Barat',
  message: 'Butuh renovasi kantor lama, target mulai bulan depan.',
};

// Batas bagian hari mengikuti kebiasaan Indonesia, bukan pembagian 6 jam rapi.
assert.equal(daypartFor(4), 'pagi');
assert.equal(daypartFor(10), 'pagi');
assert.equal(daypartFor(11), 'siang');
assert.equal(daypartFor(14), 'siang');
assert.equal(daypartFor(15), 'sore');
assert.equal(daypartFor(17), 'sore');
assert.equal(daypartFor(18), 'malam');

// Malam membentang melewati tengah malam sampai sebelum pukul 4.
assert.equal(daypartFor(23), 'malam');
assert.equal(daypartFor(0), 'malam');
assert.equal(daypartFor(3), 'malam');

// Tiap jam dalam sehari harus punya satu bagian; tidak boleh ada yang kosong.
for (let hour = 0; hour < 24; hour += 1) {
  assert.ok(
    ['pagi', 'siang', 'sore', 'malam'].includes(daypartFor(hour)),
    `jam ${hour} tidak punya bagian hari`,
  );
}

assert.equal(greetingFor(20, 'id'), 'Selamat malam');
assert.equal(greetingFor(8, 'id'), 'Selamat pagi');
// Bahasa Inggris hanya punya tiga bagian: sore ikut ke afternoon.
assert.equal(greetingFor(16, 'en'), 'Good afternoon');
assert.equal(greetingFor(13, 'en'), 'Good afternoon');
assert.equal(greetingFor(20, 'en'), 'Good evening');

const malam = buildEnquiryMessage(enquiry, 21, 'id');
assert.ok(malam.startsWith('Selamat malam,'), 'pesan harus dibuka salam sesuai jam');

const pagi = buildEnquiryMessage(enquiry, 7, 'id');
assert.ok(pagi.startsWith('Selamat pagi,'), 'salam harus berubah mengikuti jam');

// Semua yang diisi pemohon harus sampai ke tim MUJ, bukan hilang di form.
for (const value of [enquiry.name, enquiry.work, enquiry.location, enquiry.message]) {
  assert.ok(malam.includes(value), `pesan kehilangan nilai: ${value}`);
}

// Pesan kosong tidak boleh meninggalkan baris menggantung tanpa isi.
const tanpaPesan = buildEnquiryMessage({ ...enquiry, message: '   ' }, 9, 'id');
assert.ok(tanpaPesan.includes('(belum diisi)'), 'pesan kosong harus diganti teks pengganti');

// Versi Inggris harus memakai label Inggris, bukan campur.
const english = buildEnquiryMessage(enquiry, 9, 'en');
assert.ok(english.includes('Type of work'), 'label EN tidak terpakai');
assert.ok(!english.includes('Jenis pekerjaan'), 'label ID bocor ke pesan EN');

// Nomor WhatsApp harus polos: wa.me menolak spasi dan tanda hubung.
assert.match(WA_NUMBER, /^\d+$/, 'WA_NUMBER harus berupa digit saja');

// Newline dan karakter non-ASCII harus ter-encode, bukan mematahkan URL.
const link = waLink(malam);
assert.ok(link.startsWith(`https://wa.me/${WA_NUMBER}?text=`), 'format tautan wa.me salah');
assert.ok(!/[\s\n]/.test(link), 'tautan tidak boleh mengandung whitespace mentah');
assert.equal(decodeURIComponent(link.split('?text=')[1]), malam, 'pesan rusak saat encode');

// ---- Matematika gerak showreel ----

assert.equal(clamp01(-3), 0);
assert.equal(clamp01(2), 1);

// Section persis memenuhi viewport: tepi atas di dasar layar = belum mulai.
assert.equal(sectionProgress(800, 800, 800), 0);
// Tepi bawah meninggalkan puncak layar = selesai.
assert.equal(sectionProgress(-800, 800, 800), 1);
// Tinggi nol tidak boleh menghasilkan NaN.
assert.equal(sectionProgress(0, 0, 0), 0);

// Dipusatkan: di tengah lintasan pergeserannya nol, ujungnya simetris.
assert.equal(parallaxOffset(0.5, 1000, 0.3), 0);
assert.equal(parallaxOffset(0, 1000, 0.3), -150);
assert.equal(parallaxOffset(1, 1000, 0.3), 150);

// Dua baris harus berlawanan arah DAN berbeda besaran — kalau sama, keduanya
// terbaca sebagai satu blok yang digeser, bukan dua baris yang berpapasan.
assert.ok(
  SHOWREEL_RATIO_ROW_1 * SHOWREEL_RATIO_ROW_2 < 0,
  'rasio kedua baris harus berlawanan tanda',
);
assert.notEqual(
  Math.abs(SHOWREEL_RATIO_ROW_1),
  Math.abs(SHOWREEL_RATIO_ROW_2),
  'besaran kedua baris tidak boleh sama',
);

console.log('check.mjs: semua assert lolos');
