'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { groupByGeography, projects, withReach, type ProjectCategory } from '@/lib/data/projects';
import type { Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/dictionary';
import { t } from '@/lib/i18n/localized';
import { href } from '@/lib/i18n/routes';
import { cn } from '@/lib/utils';

type Filter = ProjectCategory | 'all';

const CATEGORIES = [...new Set(projects.map((project) => project.category))];

/**
 * Daftar kerja — 20 proyek, dikelompokkan per pulau lalu kota.
 *
 * Versi lama sebuah penampil satu-proyek-sekali: hero setinggi layar, tiga
 * kartu sub-proyek, lalu daftar 20 tombol untuk berganti. Untuk menilai proyek
 * ke-15 pengunjung harus menggulir ke bawah, mengklik, lalu menggulir naik
 * lagi. Sebuah portofolio justru harus bisa dipindai sekaligus.
 *
 * Halaman ini juga nyaris kembar dengan Galeri, yang sudah menampilkan 20
 * proyek yang sama beserta 60 fotonya. Jadi sumbunya dibedakan, bukan
 * tampilannya saja:
 *
 *   Galeri  — dikelompokkan per proyek, foto yang utama.
 *             Menjawab "seperti apa hasil kerjanya".
 *   Proyek  — dikelompokkan per geografi, fakta yang utama.
 *             Menjawab "pernah kerja di tempat saya, di sektor saya".
 *
 * Sebaran geografis dipilih karena itu satu-satunya hal yang diklaim berulang
 * kali di situs ini tapi tidak pernah bisa diperiksa: badge "9 kota" di hero
 * dulu diketik tangan, dan string `location` terlalu bebas untuk dihitung
 * ("Jakarta" vs "TMT Building, Jakarta"). Sekarang angkanya diturunkan.
 *
 * Tiap baris memuat fakta lingkupnya langsung dari `subProjects[].stats`,
 * jadi tidak ada yang perlu diklik untuk tahu isi sebuah proyek.
 */
export function WorkRegister({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const p = dict.projects;
  const [filter, setFilter] = useState<Filter>('all');

  const groups = useMemo(() => {
    const list = filter === 'all' ? projects : projects.filter((item) => item.category === filter);
    return groupByGeography(list);
  }, [filter]);

  const shown = groups.reduce((sum, group) => sum + group.total, 0);

  return (
    <>
      <header className="reg__top">
        <p className="reg__eyebrow">{p.registerEyebrow}</p>
        <h1 className="reg__title">{withReach(p.registerHeading)}</h1>

        {/* Ketiganya dihitung dari data, tidak diketik. */}
        <p className="reg__reach">{withReach(p.reachSummary)}</p>

        <div className="reg__filters">
          {(['all', ...CATEGORIES] as Filter[]).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              aria-pressed={filter === option}
              className={cn('reg__filter', filter === option && 'is-on')}
            >
              {option === 'all' ? p.filterAll : p.categories[option]}
            </button>
          ))}
        </div>

        <p className="reg__count" aria-live="polite">
          {p.registerCount
            .replace('{shown}', String(shown))
            .replace('{total}', String(projects.length))}
        </p>
      </header>

      {groups.map((group) => (
        <section key={group.island} className="reg__island">
          <header className="reg__islandHead">
            <h2 className="reg__islandName">{p.islands[group.island]}</h2>
            <span className="reg__islandCount">
              {p.islandCount.replace('{n}', String(group.total))}
            </span>
          </header>

          {group.cities.map(({ city, projects: inCity }) => (
            <div key={city} className="reg__city">
              <h3 className="reg__cityName">
                {city}
                <span className="reg__cityCount">{inCity.length}</span>
              </h3>

              <ul className="reg__rows">
                {inCity.map((project) => (
                  <li key={project.key}>
                    <Link href={href(locale, 'gallery')} className="reg__row">
                      <span className="reg__plate">
                        <Image
                          src={project.bgImage}
                          alt=""
                          fill
                          sizes="96px"
                          className="reg__img"
                        />
                      </span>

                      <span className="reg__body">
                        <span className="reg__name">{t(project.headline, locale)}</span>
                        {/* Fakta lingkup, bukan deskripsi — tiga hal konkret yang
                            memang dikerjakan di proyek itu. */}
                        <span className="reg__specs">
                          {project.subProjects.map((shot) => (
                            <span key={shot.imageUrl} className="reg__spec">
                              {t(shot.stats, locale)}
                            </span>
                          ))}
                        </span>
                      </span>

                      <span className="reg__cat">{p.categories[project.category]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </>
  );
}
