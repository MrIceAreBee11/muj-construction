'use client';

import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { faqChapters, faqItems } from '@/lib/data/faq';
import type { Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/dictionary';
import { t } from '@/lib/i18n/localized';

/**
 * FAQ sebagai manual teknis berklausa, bukan akordeon.
 *
 * Tiga hal yang salah di versi lama, dan akordeon cuma salah satunya:
 *
 * 1. Pembagian "umum" vs "detail" tidak berarti apa-apa — lihat catatan di
 *    lib/data/faq.ts. Sekarang empat bab yang benar-benar membedakan isi.
 * 2. Dua akordeon berdampingan, 8 lawan 16 item. Mata tidak bisa memindai dua
 *    daftar yang buka-tutup sendiri-sendiri, dan kolomnya timpang jauh.
 * 3. Dua puluh empat pertanyaan tanpa satu pun cara mencari.
 *
 * Jawabannya sengaja TIDAK disembunyikan di balik klik. Akordeon dipakai untuk
 * menghemat ruang, tapi jawaban di sini pendek-pendek: menampilkannya semua
 * membuat halaman bisa dipindai sekali lihat, menghapus satu klik, dan
 * membiarkan mesin telusur membacanya tanpa harus mengeksekusi apa pun. Untuk
 * sebuah FAQ, justru ini pilihan yang jarang diambil.
 *
 * Yang menggantikan akordeon sebagai alat temu: pencarian yang menyaring
 * seketika. Itu yang benar-benar dibutuhkan pada 24 pertanyaan — bukan
 * melipatnya, tapi mempersempitnya.
 */
export function FaqManual({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const f = dict.faq;
  const [query, setQuery] = useState('');

  const needle = query.trim().toLowerCase();

  const chapters = useMemo(() => {
    if (!needle) return faqChapters;
    return faqChapters
      .map((chapter) => ({
        ...chapter,
        items: chapter.items.filter((item) =>
          `${t(item.q, locale)} ${t(item.a, locale)}`.toLowerCase().includes(needle),
        ),
      }))
      .filter((chapter) => chapter.items.length > 0);
  }, [needle, locale]);

  const shown = chapters.reduce((sum, chapter) => sum + chapter.items.length, 0);

  return (
    <div className="manual">
      <div className="manual__search">
        <Search size={15} className="manual__icon" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={f.searchPlaceholder}
          aria-label={f.searchPlaceholder}
          className="manual__input"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label={f.searchClear}
            className="manual__clear"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Hitungan diturunkan, tidak diketik. */}
      <p className="manual__count" aria-live="polite">
        {f.searchCount.replace('{shown}', String(shown)).replace('{total}', String(faqItems.length))}
      </p>

      {shown === 0 ? (
        <p className="manual__empty">{f.searchEmpty.replace('{query}', query.trim())}</p>
      ) : (
        chapters.map((chapter, chapterIndex) => (
          <section key={chapter.key} className="manual__chapter">
            <header className="manual__head">
              <span className="manual__no">{String(chapterIndex + 1).padStart(2, '0')}</span>
              <h2 className="manual__title">{f.chapters[chapter.key]}</h2>
            </header>

            <ol className={`manual__list${chapter.sequential ? ' manual__list--steps' : ''}`}>
              {chapter.items.map((item, index) => (
                <li key={item.id} className="manual__clause">
                  <span className="manual__ref" aria-hidden="true">
                    {chapterIndex + 1}.{index + 1}
                  </span>
                  <h3 className="manual__q">{t(item.q, locale)}</h3>
                  <p className="manual__a">{t(item.a, locale)}</p>
                </li>
              ))}
            </ol>
          </section>
        ))
      )}
    </div>
  );
}
