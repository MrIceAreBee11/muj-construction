import { Check, Minus } from 'lucide-react';
import type { Dictionary } from '@/lib/i18n/dictionary';

/**
 * Apa yang dilihat daftar harga, dan apa yang dilihat survei.
 *
 * Di posisi ini dulu ada empat lencana — Mutu, Keselamatan, Tepat Waktu,
 * Transparan — yang bisa diklaim kontraktor mana pun, dan dua di antaranya
 * sudah tampil di papan nilai halaman Profil. Jadi section ini membuat klaim
 * tajam di kalimat pembukanya, lalu membuktikannya dengan janji yang tidak
 * membuktikan apa-apa.
 *
 * Padahal argumennya sudah lengkap di kalimat itu sendiri: survei melihat
 * hal-hal yang tidak muncul di daftar harga. Jadi di sini argumennya
 * DIGAMBARKAN, bukan diulang — dua kolom yang sengaja timpang. Kolom kiri nyaris
 * kosong dan sisanya diarsir miring, cara gambar kerja menandai "tidak ada apa
 * pun di sini". Ketimpangan itulah isi pesannya; tidak ada satu kata pun yang
 * perlu menyuruh pembaca menyimpulkan.
 *
 * Semua faktor di kolom kanan berasal dari teks MUJ yang sudah ada — tiga dari
 * kalimat pembuka section ini, sisanya dari jawaban FAQ soal tahap survei.
 * Tidak ada yang dikarang.
 *
 * Angkanya diturunkan dari panjang daftar, tidak diketik.
 */
export function FactorCompare({ dict }: { dict: Dictionary }) {
  const c = dict.services.compare;

  return (
    <div className="compare">
      <section className="compare__side compare__side--thin">
        <header className="compare__head">
          <h3 className="compare__label">{c.listLabel}</h3>
          <p className="compare__sub">{c.sees}</p>
        </header>

        <ul className="compare__items">
          {c.listFactors.map((factor) => (
            <li key={factor} className="compare__item">
              <Minus size={13} className="compare__mark compare__mark--off" aria-hidden="true" />
              {factor}
            </li>
          ))}
        </ul>

        {/* Arsir miring mengisi ruang yang tidak terpakai — penanda baku di
            gambar kerja untuk area di luar lingkup. Tanpa ini, kekosongannya
            terbaca seperti tata letak yang rusak, bukan seperti maksud. */}
        <span className="compare__void" aria-hidden="true" />

        <p className="compare__count">
          {count(c, c.listFactors.length)}
        </p>
      </section>

      <section className="compare__side compare__side--full">
        <header className="compare__head">
          <h3 className="compare__label compare__label--on">{c.surveyLabel}</h3>
          <p className="compare__sub">{c.sees}</p>
        </header>

        <ul className="compare__items">
          {c.surveyFactors.map((factor) => (
            <li key={factor} className="compare__item compare__item--on">
              <Check size={13} className="compare__mark compare__mark--on" aria-hidden="true" />
              {factor}
            </li>
          ))}
        </ul>

        <p className="compare__count compare__count--on">
          {count(c, c.surveyFactors.length)}
        </p>
      </section>
    </div>
  );
}

/* Bahasa Inggris menjamakkan, bahasa Indonesia tidak — jadi kedua bentuknya
   disimpan di kamus, bukan ditebak dari angkanya di sini. */
function count(c: Dictionary['services']['compare'], n: number): string {
  return (n === 1 ? c.factorCountOne : c.factorCount).replace('{n}', String(n));
}
