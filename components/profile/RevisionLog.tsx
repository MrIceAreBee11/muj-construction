'use client';

import { useEffect, useRef, useState } from 'react';
import { milestones } from '@/lib/data/company';
import type { Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/dictionary';
import { t } from '@/lib/i18n/localized';

/**
 * Riwayat MUJ sebagai blok revisi gambar kerja.
 *
 * Empat milestone yang sama juga tampil di home, di sana sebagai spine
 * vertikal. Merender ulang dengan bentuk yang mirip berarti menceritakan satu
 * hal dua kali dengan cara yang sama; jadi di sini bentuknya sengaja diambil
 * dari dokumen yang memang diterbitkan kontraktor tiap hari — blok revisi:
 * kolom REV, tahun, uraian, plus segitiga revisi yang di gambar kerja dipakai
 * menandai bagian yang berubah.
 *
 * Satu-satunya tabel di situs ini, dan itu disengaja. Tetangganya memakai
 * grid kartu dan kisi foto; sebuah tabel teknis tidak bisa tertukar dengan
 * keduanya.
 *
 * Jarak antar revisi dihitung dari datanya, tidak diketik. Jeda 2021 -> 2026
 * memang lima tahun, dan menampilkannya apa adanya lebih jujur daripada
 * menyusun empat kartu berjarak sama yang menyiratkan ritme yang tidak pernah
 * terjadi.
 */
const rows = milestones.map((milestone, index) => {
  const previous = index > 0 ? Number(milestones[index - 1].year) : null;
  return {
    milestone,
    rev: String(index + 1).padStart(2, '0'),
    gapYears: previous === null ? null : Number(milestone.year) - previous,
  };
});

export function RevisionLog({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const p = dict.profile;
  const bodyRef = useRef<HTMLDivElement>(null);
  const [issued, setIssued] = useState(0);

  /* Angka "REV TERAKHIR" di kop naik seiring baris yang sudah terlewati.
     Ini satu-satunya nilai di situs ini yang berubah saat digulir — showreel
     menggeser posisi, bukan menampilkan angka. */
  useEffect(() => {
    const element = bodyRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-issued');
          observer.unobserve(entry.target);
          const index = Number((entry.target as HTMLElement).dataset.index);
          /* Baris bisa masuk viewport tidak berurutan saat pengguna melompat;
             ambil yang terjauh, jangan menambah satu per satu. */
          setIssued((current) => Math.max(current, index + 1));
        }
      },
      { rootMargin: '0px 0px -20% 0px' },
    );

    element.querySelectorAll('.revlog__row').forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="revlog">
      <div className="revlog__sheet">
        <div className="revlog__head" aria-hidden="true">
          <span className="revlog__col revlog__col--rev">{p.revColRev}</span>
          <span className="revlog__col revlog__col--year">{p.revColYear}</span>
          <span className="revlog__col">{p.revColDesc}</span>
        </div>

        <div ref={bodyRef}>
          {rows.map(({ milestone, rev, gapYears }, index) => (
            <article
              key={milestone.year}
              data-index={index}
              className="revlog__row"
              style={{ '--d': `${index * 110}ms` } as React.CSSProperties}
            >
              {gapYears !== null && (
                <span className="revlog__gap" aria-hidden="true">
                  {(gapYears === 1 ? p.revGapOne : p.revGap).replace('{years}', String(gapYears))}
                </span>
              )}

              <span className="revlog__col revlog__col--rev">
                <RevisionTriangle rev={rev} />
              </span>

              <span className="revlog__col revlog__col--year">{milestone.year}</span>

              <span className="revlog__col">
                <h3 className="revlog__title">{t(milestone.title, locale)}</h3>
                <p className="revlog__desc">{t(milestone.description, locale)}</p>
              </span>
            </article>
          ))}
        </div>

        {/* Kop gambar: di lembar asli ia memuat nama proyek dan revisi
            terakhir. Di sini nama proyeknya adalah perusahaannya sendiri. */}
        <footer className="revlog__block">
          <span className="revlog__field">
            <span className="revlog__label">{p.revSheetLabel}</span>
            <span className="revlog__value">{p.revSheetValue}</span>
          </span>
          <span className="revlog__field revlog__field--last">
            <span className="revlog__label">{p.revLatestLabel}</span>
            <span className="revlog__value revlog__value--count">
              {String(issued).padStart(2, '0')}
              <span className="revlog__of">/{String(rows.length).padStart(2, '0')}</span>
            </span>
          </span>
        </footer>
      </div>
    </div>
  );
}

/**
 * Segitiga revisi — simbol baku di gambar kerja untuk menandai bagian yang
 * direvisi, dengan nomor revisi di dalamnya. Digambar SVG supaya nomornya
 * tetap di tengah pada ukuran berapa pun.
 */
function RevisionTriangle({ rev }: { rev: string }) {
  return (
    <svg className="revlog__tri" viewBox="0 0 40 36" aria-hidden="true">
      <path d="M20 3 L37 33 L3 33 Z" fill="none" strokeWidth="2" strokeLinejoin="round" />
      <text x="20" y="28" textAnchor="middle" fontSize="14" fontWeight="700">
        {rev}
      </text>
    </svg>
  );
}
