'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { projects, type ProjectCategory } from '@/lib/data/projects';
import type { Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/dictionary';
import { t } from '@/lib/i18n/localized';
import { cn } from '@/lib/utils';

type Filter = ProjectCategory | 'all';

/* Kategori diambil dari data proyek, tidak diketik ulang. Sebelumnya galeri
   punya taksonomi sendiri ('Office Fit-Out', 'Residential', ...) yang berjalan
   paralel dengan milik proyek ('fitout', 'residential', ...) — dua daftar untuk
   satu kumpulan pekerjaan yang sama, dan keduanya harus dijaga selaras manual. */
const CATEGORIES = [...new Set(projects.map((project) => project.category))];

/* Enam belas foto pertama menutupi layar awal; sisanya dimuat malas. */
const EAGER_COUNT = 6;

/**
 * Galeri sebagai lembar kontak, dikelompokkan per proyek.
 *
 * Versi lama memberi SETIAP foto judul dan deskripsinya sendiri. Karena satu
 * proyek menyumbang dua sampai tiga foto, judulnya harus dikarang berbeda-beda
 * untuk tempat yang sama — "Kantor Customer Service — Yogyakarta" lalu
 * "CS Yogyakarta — Interior". Itu variasi karangan, bukan informasi, dan
 * pengulangannya justru jadi makin terasa.
 *
 * Perbaikannya struktural, bukan kosmetik: foto dikelompokkan di bawah
 * proyeknya, jadi nama proyek disebut SEKALI per kelompok, bukan sekali per
 * foto. Pengulangannya hilang karena tidak ada lagi yang perlu diulang.
 *
 * Label per foto tetap ada, tapi diambil dari `subProjects[].location` yang
 * memang sudah menyimpan nama area sebenarnya — "Resepsionis", "Zona
 * Workstation" — dan hanya muncul saat kursor di atas bingkainya. Tidak ada
 * satu pun teks di sini yang dikarang.
 *
 * Bentuknya meniru lembar kontak fotografi: bingkai rapat berhimpit dipisah
 * garis rambut, dianotasi sekali di margin. Tetangganya di situs ini memakai
 * grid kartu; lembar kontak tidak bisa tertukar dengan itu.
 */
export function ContactSheet({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const g = dict.gallery;
  const [filter, setFilter] = useState<Filter>('all');

  const shown = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  );

  const photoCount = shown.reduce((sum, project) => sum + project.subProjects.length, 0);

  return (
    <>
      <div className="sheet__filters">
        {(['all', ...CATEGORIES] as Filter[]).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setFilter(option)}
            aria-pressed={filter === option}
            className={cn('sheet__filter', filter === option && 'is-on')}
          >
            {option === 'all' ? g.filterAll : dict.projects.categories[option]}
          </button>
        ))}
      </div>

      {/* Hitungannya diturunkan, tidak diketik — pelajaran yang sama dari
          section Featured Projects di home. */}
      <p className="sheet__count" aria-live="polite">
        {g.countSummary
          .replace('{photos}', String(photoCount))
          .replace('{projects}', String(shown.length))}
      </p>

      <div className="sheet">
        {shown.map((project, index) => (
          <section key={project.key} className="sheet__roll">
            <header className="sheet__margin">
              <span className="sheet__index">{String(index + 1).padStart(2, '0')}</span>
              <h2 className="sheet__project">{t(project.headline, locale)}</h2>
              <p className="sheet__place">{t(project.location, locale)}</p>
              <span className="sheet__cat">{dict.projects.categories[project.category]}</span>
            </header>

            <div className="sheet__frames">
              {project.subProjects.map((shot, shotIndex) => (
                <figure key={shot.imageUrl} className="sheet__frame">
                  <Image
                    src={shot.imageUrl}
                    alt={`${t(project.headline, locale)} — ${t(shot.location, locale)}`}
                    fill
                    loading={index * 3 + shotIndex < EAGER_COUNT ? 'eager' : 'lazy'}
                    sizes="(max-width: 767px) 50vw, (max-width: 1279px) 30vw, 22vw"
                    className="sheet__img"
                  />
                  <figcaption className="sheet__tag">
                    <span className="sheet__shot">{String(shotIndex + 1).padStart(2, '0')}</span>
                    {t(shot.location, locale)}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
