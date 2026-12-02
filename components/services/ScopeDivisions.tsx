import { divisions } from '@/lib/data/services';
import type { Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/dictionary';
import { t } from '@/lib/i18n/localized';

/**
 * Empat divisi pekerjaan beserta lingkupnya.
 *
 * Menggantikan DUA section sekaligus: "Sektor yang Kami Tangani" (empat kartu
 * berfoto dengan chip singkat) dan "Sepuluh Lingkup yang Kami Kerjakan"
 * (sepuluh kartu). Keduanya menceritakan hierarki yang sama — chip di kartu
 * sektor memang ringkasan judul lingkupnya. Digabung, hierarkinya justru
 * terlihat: mana pekerjaan yang masuk divisi mana.
 *
 * Empat foto di kartu lama dibuang. Foto-foto itu hasil generate AI — pose
 * empat pekerja bersedekap, logo derek yang tergaruk, ekskavator cacat — dan
 * orang-orang di dalamnya bukan tim MUJ. Halaman ini tidak butuh foto untuk
 * menjelaskan lingkup kerja; yang dibutuhkan justru daftar lingkupnya.
 *
 * Tanpa kartu sama sekali. Nama divisi diset besar dan lingkupnya menggantung
 * di bawahnya sebagai baris berpemisah garis rambut — ritmenya dari skala
 * huruf, bukan dari kotak yang diulang empat kali. Home sudah memakai kisi
 * hairline + gambar potongan untuk sektor yang sama; di sini tugasnya berbeda,
 * jadi bentuknya juga harus berbeda.
 */
export function ScopeDivisions({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const s = dict.services;

  return (
    <div className="divs">
      {divisions.map(({ sector, scope }) => (
        <section key={sector.num} className="divs__block">
          <header className="divs__head">
            <div className="divs__mark">
              <span className="divs__num">{sector.num}</span>
              <sector.icon size={20} className="divs__icon" aria-hidden="true" />
            </div>

            <div className="divs__intro">
              <h3 className="divs__name">{t(sector.title, locale)}</h3>
              <p className="divs__desc">{t(sector.description, locale)}</p>
              {/* Diturunkan dari panjang daftar, tidak diketik. */}
              <p className="divs__count">
                {(scope.length === 1 ? s.scopeCountOne : s.scopeCount).replace(
                  '{n}',
                  String(scope.length),
                )}
              </p>
            </div>
          </header>

          <ol className="divs__scope">
            {scope.map((item) => (
              <li key={item.title.en} className="divs__item">
                <div className="divs__itemHead">
                  <h4 className="divs__itemName">{t(item.title, locale)}</h4>
                  <ul className="divs__tags">
                    {item.tags[locale].map((tag) => (
                      <li key={tag} className="divs__tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="divs__itemDesc">{t(item.description, locale)}</p>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
