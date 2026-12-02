import { coreValues, mission, vision } from '@/lib/data/company';
import type { Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/dictionary';
import { t } from '@/lib/i18n/localized';

/**
 * Visi, misi, dan nilai — dua register dalam satu section.
 *
 * Sebelumnya sembilan kotak dengan bentuk yang sama persis, dan dua di
 * antaranya rusak: kartu Visi dan Misi hanya selebar 132px di layar 1500px,
 * jadi kalimatnya patah tiap 15 karakter. Rentang yang terbaca 45-75. Itu bug
 * keterbacaan, bukan soal selera.
 *
 * Perbaikannya bukan melebarkan kartunya, tapi menyadari keduanya bukan kartu:
 * visi dan misi itu PERNYATAAN, dan pernyataan tidak butuh bingkai — ia butuh
 * lebar baris yang benar. Jadi keduanya dilepas dari kotak, dipisah satu garis
 * rambut vertikal saja.
 *
 * Nilai justru kebalikannya: ia kewajiban, dan kewajiban memang dipasang di
 * papan. Bentuknya diambil dari rambu wajib K3 — lingkaran biru pekat dengan
 * piktogram putih, yang di ISO 7010 artinya harfiah "ini harus dilakukan".
 * Papannya satu, dibagi garis rambut jadi enam sel, bukan enam kartu terpisah:
 * papan memberi alasan kenapa keenamnya berdiri bersama.
 *
 * Section ini sengaja diam. Tetangganya di atas (blok revisi) punya angka yang
 * berubah saat digulir, dan aturan di docs/STYLE.md melarang dua section
 * kinetik berdampingan. Di sini geraknya hanya hover.
 */
export function Principles({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const p = dict.profile;

  return (
    <div className="principles">
      <div className="principles__statements">
        <Statement label={p.visionLabel} text={t(vision, locale)} />
        <Statement label={p.missionLabel} text={t(mission, locale)} />
      </div>

      <section className="board" aria-labelledby="board-title">
        <span className="board__stripe" aria-hidden="true" />

        <header className="board__head">
          <h2 id="board-title" className="board__title">
            {p.valuesLabel}
          </h2>
          <span className="board__mandate">{p.valuesMandate}</span>
        </header>

        <ul className="board__grid">
          {coreValues.map((value) => (
            <li key={value.title.en} className="board__item">
              <span className="board__sign" aria-hidden="true">
                <value.icon size={22} strokeWidth={2.2} />
              </span>
              <h3 className="board__name">{t(value.title, locale)}</h3>
              <p className="board__note">{t(value.description, locale)}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Statement({ label, text }: { label: string; text: string }) {
  return (
    <article className="statement">
      <h2 className="statement__label">{label}</h2>
      <p className="statement__text">{text}</p>
    </article>
  );
}
