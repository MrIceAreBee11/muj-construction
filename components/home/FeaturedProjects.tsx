'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { InteractiveHeading } from '@/components/InteractiveHeading';
import { projects, showreelProjects, type Project } from '@/lib/data/projects';
import type { Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/dictionary';
import { t } from '@/lib/i18n/localized';
import { href } from '@/lib/i18n/routes';
import { sectionProgress } from '@/lib/motion';

const ROW_SIZE = 4;

/**
 * Showreel dua baris yang saling berpapasan saat halaman digulir.
 *
 * Gerakannya diikat ke scroll, bukan ke waktu: berhenti persis saat halaman
 * diam. Section Merek tepat di bawah justru berganti sendiri lewat timer. Dua
 * mekanisme berbeda bersebelahan — memberi keduanya perlakuan yang sama
 * adalah cara termudah membuat bagian ini salah.
 *
 * JS hanya menulis satu custom property `--p` (0..1). Besar pergeserannya
 * hidup sepenuhnya di CSS, jadi amplitudo bisa disetel per breakpoint tanpa
 * menyentuh kode ini.
 */
export function FeaturedProjects({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.home;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const coarseOrCalm =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(max-width: 767px)').matches;
    if (coarseOrCalm) return;

    let frame = 0;
    let inView = false;

    const write = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const p = sectionProgress(rect.top, rect.height, window.innerHeight);
      section.style.setProperty('--p', p.toFixed(4));
    };

    const onScroll = () => {
      if (frame || !inView) return;
      frame = requestAnimationFrame(write);
    };

    /* Tiga gerbang, sesuai kebiasaan project lain: hanya jalan saat terlihat,
       berhenti saat tab disembunyikan, dan tidak pernah dipasang sama sekali
       untuk reduced-motion atau layar kecil. */
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) write();
    });
    observer.observe(section);

    const onVisibility = () => {
      if (document.hidden && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    write();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const rows = [showreelProjects.slice(0, ROW_SIZE), showreelProjects.slice(ROW_SIZE)];

  /* Angka di judul diturunkan, tidak diketik. Sekali diketik, ia melenceng
     begitu jumlah kartunya diubah. */
  const heading = h.projectsHeading
    .replace('{shown}', String(showreelProjects.length))
    .replace('{total}', String(projects.length));

  return (
    <section ref={sectionRef} className="showreel">
      <div className="mx-auto max-w-7xl px-6 md:px-16">
        <div className="showreel__head">
          <div>
            <p className="mb-3 flex items-center gap-3 font-mono text-[10px] font-bold tracking-[0.25em] text-gray-500 uppercase">
              <span className="text-brand-red">04</span>
              <span className="h-px w-6 bg-brand-red" />
              {h.projectsEyebrow}
            </p>
            <InteractiveHeading
              text={heading}
              parallaxDirection="right"
              parallaxStrength={30}
              className="font-display text-2xl leading-tight font-semibold tracking-tight text-white uppercase md:text-4xl"
            />
          </div>

          <Link
            href={href(locale, 'projects')}
            className="group inline-flex shrink-0 items-center font-display text-xs font-bold tracking-wider text-white uppercase transition-colors hover:text-gray-300"
          >
            <span className="border-b border-neutral-600 pb-0.5 transition-colors group-hover:border-white">
              {h.projectsLink}
            </span>
            <ArrowRight size={14} className="ml-2 text-brand-red transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Baris sengaja diletakkan di luar container supaya kartunya memotong
          tepi layar — bagian dari kesan "deretan yang lebih panjang dari
          jendela", bukan grid yang rapi di dalam margin. */}
      <div className="showreel__rows">
        {rows.map((row, rowIndex) => (
          <ul key={rowIndex} className="showreel__row" data-row={rowIndex + 1}>
            {row.map((project) => (
              <ShowreelCard key={project.key} project={project} locale={locale} dict={dict} />
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

function ShowreelCard({
  project,
  locale,
  dict,
}: {
  project: Project;
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <li className="showreel__card">
      <Link href={href(locale, 'projects')} className="group block">
        <div className="showreel__frame">
          <Image
            src={project.bgImage}
            alt={t(project.headline, locale)}
            fill
            sizes="(max-width: 767px) 70vw, 340px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="showreel__tag">{dict.projects.categories[project.category]}</span>
        </div>

        <p className="mt-3 font-mono text-[9px] tracking-[0.18em] text-neutral-500 uppercase">
          {t(project.location, locale)}
        </p>
        <h3 className="mt-1 line-clamp-2 font-display text-xs leading-snug font-bold tracking-wide text-white uppercase transition-colors group-hover:text-brand-blue-ink md:text-sm">
          {t(project.headline, locale)}
        </h3>
      </Link>
    </li>
  );
}
