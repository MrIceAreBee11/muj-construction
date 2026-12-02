/* Modul murni: hanya menyusun teks pesan, tanpa impor dan tanpa sentuhan DOM.
   Membuka tab WhatsApp adalah urusan komponen form. */

import type { Locale } from './i18n/config';

export interface Enquiry {
  name: string;
  work: string;
  location: string;
  message: string;
}

export type Daypart = 'pagi' | 'siang' | 'sore' | 'malam';

/**
 * Bagian hari menurut kebiasaan Indonesia.
 *
 * Jamnya dioper masuk, tidak dipanggil dari `new Date()` di dalam fungsi ini.
 * Dua alasan: fungsinya jadi bisa diuji tanpa memalsukan waktu sistem, dan
 * halaman ini dirender di server lebih dulu — jam server hampir pasti bukan jam
 * pengunjung, jadi salam harus dihitung di klien, saat tombol ditekan.
 *
 * Batasnya mengikuti pemakaian sehari-hari, bukan pembagian 6 jam yang rapi:
 * "siang" mulai pukul 11, dan "malam" membentang melewati tengah malam.
 */
export function daypartFor(hour: number): Daypart {
  if (hour >= 4 && hour < 11) return 'pagi';
  if (hour >= 11 && hour < 15) return 'siang';
  if (hour >= 15 && hour < 18) return 'sore';
  return 'malam';
}

const GREETING: Record<Locale, Record<Daypart, string>> = {
  id: {
    pagi: 'Selamat pagi',
    siang: 'Selamat siang',
    sore: 'Selamat sore',
    malam: 'Selamat malam',
  },
  /* Bahasa Inggris hanya mengenal tiga bagian; "sore" ikut ke afternoon. */
  en: {
    pagi: 'Good morning',
    siang: 'Good afternoon',
    sore: 'Good afternoon',
    malam: 'Good evening',
  },
};

export function greetingFor(hour: number, locale: Locale): string {
  return GREETING[locale][daypartFor(hour)];
}

/**
 * Pesan yang dikirim ke WhatsApp tim MUJ.
 *
 * Nomor telepon dan email TIDAK diminta di form. Pesannya tiba lewat akun
 * WhatsApp pengirimnya sendiri, jadi MUJ sudah memegang nomornya begitu chat
 * masuk — meminta ulang cuma menambah dua isian tanpa menambah satu pun
 * informasi baru.
 */
export function buildEnquiryMessage(enquiry: Enquiry, hour: number, locale: Locale): string {
  const copy = TEMPLATE[locale];

  return [
    `${greetingFor(hour, locale)}, ${copy.recipient}.`,
    '',
    copy.intro.replace('{name}', enquiry.name),
    '',
    copy.detailsHeading,
    `${copy.workLabel}: ${enquiry.work}`,
    `${copy.locationLabel}: ${enquiry.location}`,
    '',
    copy.messageHeading,
    enquiry.message.trim() || copy.noMessage,
    '',
    copy.closing,
  ].join('\n');
}

const TEMPLATE: Record<Locale, Record<string, string>> = {
  id: {
    recipient: 'tim MUJ Construction',
    intro: 'Saya {name}, menghubungi lewat website MUJ Construction.',
    detailsHeading: '--- DETAIL KEBUTUHAN ---',
    workLabel: 'Jenis pekerjaan',
    locationLabel: 'Lokasi proyek',
    messageHeading: '--- YANG INGIN SAYA KERJAKAN ---',
    noMessage: '(belum diisi)',
    closing: 'Mohon dibantu untuk jadwal survei dan penawarannya. Terima kasih.',
  },
  en: {
    recipient: 'MUJ Construction team',
    intro: 'My name is {name}, reaching out through the MUJ Construction website.',
    detailsHeading: '--- ENQUIRY DETAILS ---',
    workLabel: 'Type of work',
    locationLabel: 'Project location',
    messageHeading: '--- WHAT I NEED DONE ---',
    noMessage: '(not filled in)',
    closing: 'Please help with a survey date and a quotation. Thank you.',
  },
};
