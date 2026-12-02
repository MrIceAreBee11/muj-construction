'use client';

import { useEffect, useRef } from 'react';
import { InteractiveHeading } from '@/components/InteractiveHeading';
import { milestones } from '@/lib/data/company';
import type { Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/dictionary';
import { t } from '@/lib/i18n/localized';

/* Jeda antar baris saat muncul. Dikirim sebagai custom property ke elemen
   barisnya sendiri, bukan lewat kelas yang di-generate per indeks. */
const STAGGER_MS = 90;

export function Milestones({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.home;
  const trackRef = useRef<HTMLOListElement>(null);

  /* Reveal sekali jalan lalu observer dilepas. Section ini sengaja tenang —
     tetangganya (Sektor) sudah digerakkan scroll, dan aturan di docs/STYLE.md
     melarang dua section kinetik berdampingan. Di sini gerak satu-satunya
     adalah kemunculan awal; sisanya hover. */
  useEffect(() => {
    const items = trackRef.current?.querySelectorAll<HTMLElement>('.milestones__item');
    if (!items?.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="milestones">
      <div className="mx-auto max-w-7xl px-6 md:px-16">
        <header className="milestones__head">
          <p className="mb-3 flex items-center gap-3 font-mono text-[10px] font-bold tracking-[0.25em] text-gray-500 uppercase">
            <span className="text-brand-red">03</span>
            <span className="h-px w-6 bg-brand-red" />
            {h.milestonesEyebrow}
          </p>
          <InteractiveHeading
            text={h.milestonesHeading}
            parallaxDirection="left"
            parallaxStrength={25}
            className="font-display text-2xl leading-tight font-semibold tracking-tight text-white uppercase md:text-4xl"
          />
        </header>

        <ol ref={trackRef} className="milestones__track">
          {milestones.map((milestone, index) => (
            <li
              key={milestone.year}
              className="milestones__item"
              style={{ '--d': `${index * STAGGER_MS}ms` } as React.CSSProperties}
            >
              <span className="milestones__year">{milestone.year}</span>

              {/* Kolom tengah menggambar spine: garis menerus lewat ::before,
                  penanda belah ketupat lewat ::after yang melubanginya. */}
              <span className="milestones__node" aria-hidden="true" />

              <div className="milestones__body">
                <h3 className="font-display text-sm font-extrabold tracking-widest text-white uppercase md:text-base">
                  {t(milestone.title, locale)}
                </h3>
                <p className="mt-2 max-w-xl font-sans text-xs leading-relaxed text-neutral-400 md:text-sm">
                  {t(milestone.description, locale)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
