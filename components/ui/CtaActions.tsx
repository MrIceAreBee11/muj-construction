import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import type { Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/dictionary';
import { href } from '@/lib/i18n/routes';
import { waLink } from '@/lib/site.config';

/**
 * Dua tombol penutup, dua jalur yang benar-benar berbeda.
 *
 * Sebelumnya tiap CTA penutup menunjuk ke `/contact`, sama persis dengan
 * tombol navbar — jadi banyaknya tombol bukan menambah pilihan, cuma
 * mengulang satu pilihan. Sekarang jalurnya dipisah menurut kesiapan
 * pengunjung, pola yang sama dipakai di project interior5:
 *
 *   WhatsApp      — sudah mau bicara, ingin jawaban cepat, belum tentu punya
 *                   lingkup kerja tertulis. Nol gesekan, langsung ke orang.
 *   Kirim detail  — sudah punya lingkup dan lokasi, siap mengisi form yang
 *                   menghasilkan ringkasan rapi buat tim.
 *
 * Navbar tetap memegang "Minta Penawaran" ke `/contact`, jadi ketiganya
 * menjanjikan hal yang berlainan.
 */
export function CtaActions({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const c = dict.common;

  return (
    <div className="flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
      <a
        href={waLink(c.waOpener)}
        target="_blank"
        rel="noopener noreferrer"
        className="clip-chamfer flex w-full items-center justify-center gap-2.5 bg-brand-blue px-8 py-4 text-xs font-bold tracking-wider text-white uppercase shadow-xl transition-colors hover:bg-brand-blue-bright sm:w-auto"
      >
        <MessageCircle size={16} className="stroke-[2.5px]" />
        <span>{c.chatWhatsApp}</span>
      </a>

      <Link
        href={href(locale, 'contact')}
        className="group inline-flex w-full items-center justify-center rounded-sm border border-neutral-800 bg-neutral-950/50 px-6 py-4 font-display text-xs font-bold tracking-wider text-white uppercase transition-colors hover:border-brand-red/50 hover:bg-brand-red/5 sm:w-auto"
      >
        <span>{c.sendBrief}</span>
        <ArrowRight size={14} className="ml-2 text-brand-red transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
