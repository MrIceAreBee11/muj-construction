import { processGates, processSteps } from '@/lib/data/services';
import type { Locale } from '@/lib/i18n/config';
import { t } from '@/lib/i18n/localized';

/**
 * Alur kerja MUJ, berikut syarat yang memisahkan tiap tahap.
 *
 * Versi pertama tiga kartu sejajar dengan angka hantu 01/02/03 — pola "proses"
 * paling umum di web, dan justru membuang satu-satunya sifat yang membuat
 * proses jadi proses: arah.
 *
 * Versi kedua memperbaiki itu tapi menambah masalahnya sendiri: tiap pemisah
 * diberi label "GERBANG" dan simbol katup P&ID. Keduanya kosakata perancang,
 * bukan kosakata pembaca — pengunjung tidak tahu apa itu "gerbang" di tengah
 * alur kerja, dan tidak ada yang membaca dua segitiga sebagai katup. Label yang
 * ada demi melayani konsep, bukan demi pembaca, persis yang harus dibuang.
 *
 * Yang tersisa hanya kalimatnya, dan kalimat itu memang sudah lengkap sendiri:
 * "Tidak ada yang digambar sebelum survei selesai." Tidak butuh kategori di
 * atasnya, tidak butuh simbol di sampingnya. Satu palang merah memotong alur
 * sudah cukup menandai bahwa ada yang berhenti di situ.
 */
export function ProcessGates({ locale }: { locale: Locale }) {
  return (
    <ol className="run">
      {processSteps.map((step, index) => (
        <li key={step.step} className="run__node">
          {index > 0 && (
            <div className="run__stop">
              <span className="run__bar" aria-hidden="true" />
              <p className="run__rule">{t(processGates[index - 1], locale)}</p>
            </div>
          )}

          <article className="run__stage">
            <span className="run__step">{step.step}</span>
            <h3 className="run__name">{t(step.title, locale)}</h3>
            <p className="run__desc">{t(step.description, locale)}</p>
          </article>
        </li>
      ))}
    </ol>
  );
}
