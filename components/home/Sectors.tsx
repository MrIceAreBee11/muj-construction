'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BuildingCutaway } from '@/components/home/BuildingCutaway';
import { sectors } from '@/lib/data/services';
import type { Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/dictionary';
import { t } from '@/lib/i18n/localized';
import { href } from '@/lib/i18n/routes';

/* Pita setinggi 10% di tengah viewport. Hanya baris yang melintasinya yang
   dianggap aktif, jadi pergantian terjadi sekali per baris — bukan empat baris
   sekaligus "terlihat" seperti pada observer threshold biasa. */
const CENTRE_BAND = '-45% 0px -45% 0px';

export function Sectors({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.home;
  const rowsRef = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);

  /* Indeks aktif adalah state React, bukan custom property: nilainya diskret
     dan berubah paling banyak empat kali sepanjang section. Custom property
     lewat rAF dipakai untuk nilai kontinu (posisi kursor, progress scroll),
     bukan untuk ini. */
  useEffect(() => {
    const rows = rowsRef.current.filter(Boolean) as HTMLLIElement[];
    if (!rows.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          setActive((current) => (current === index ? current : index));
        }
      },
      { rootMargin: CENTRE_BAND },
    );

    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  const activeSector = sectors[active];

  return (
    <section className="sectors">
      <div className="mx-auto max-w-7xl px-6 md:px-16">
        <div className="sectors__head">
            <p className="mb-3 flex items-center gap-3 font-mono text-[10px] font-bold tracking-[0.25em] text-gray-500 uppercase">
              <span className="text-brand-red">02</span>
              <span className="h-px w-6 bg-brand-red" />
              {h.sectorsEyebrow}
            </p>

            <h2 className="font-display text-2xl leading-tight font-semibold tracking-tight text-white uppercase md:text-4xl">
              {h.sectorsHeading.split('\n').map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>

        </div>

        <div className="sectors__grid">
          {/* Gambar adalah grid item tersendiri, bukan anak kolom kiri. Itu yang
              membuat `position: sticky` punya jangkauan sepanjang grid — kalau
              ia bersarang di dalam kolom kiri, jangkauannya berhenti tepat saat
              daftar dimulai dan sticky-nya tidak pernah terlihat di mobile. */}
          <div className="sectors__figure">
            <BuildingCutaway active={activeSector.layer} caption={t(activeSector.title, locale)} />
          </div>

          {/* Kisi hairline, bukan kartu mengambang. */}
          <ol className="sectors__list">
            {sectors.map((sector, index) => (
              <li
                key={sector.num}
                ref={(node) => {
                  rowsRef.current[index] = node;
                }}
                data-index={index}
                data-state={index === active ? 'active' : 'idle'}
                className="sectors__row"
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
              >
                <span className="sectors__index" aria-hidden="true">
                  {sector.num}
                </span>

                <div className="min-w-0">
                  <h3 className="font-display text-lg font-extrabold tracking-wide text-white uppercase md:text-xl">
                    {t(sector.title, locale)}
                  </h3>
                  <p className="mt-2 max-w-md font-sans text-xs leading-relaxed text-neutral-400 md:text-sm">
                    {t(sector.description, locale)}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                    {sector.highlights[locale].map((highlight) => (
                      <li
                        key={highlight}
                        className="font-mono text-[9px] tracking-wider text-neutral-500 uppercase"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <sector.icon size={18} className="sectors__icon" aria-hidden="true" />
              </li>
            ))}

            <li className="sectors__row sectors__row--link">
              <Link href={href(locale, 'services')} className="group flex items-center gap-3">
                <span className="font-display text-xs font-bold tracking-wider text-white uppercase">
                  {h.sectorsLink}
                </span>
                <ArrowRight
                  size={14}
                  className="text-brand-red transition-transform group-hover:translate-x-1"
                />
              </Link>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
