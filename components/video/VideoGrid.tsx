'use client';

import { useState } from 'react';
import { Play, X } from 'lucide-react';
import { videoClips, type VideoClip } from '@/lib/data/videos';
import type { Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/dictionary';
import { t } from '@/lib/i18n/localized';

export function VideoGrid({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const v = dict.video;
  const [activeClip, setActiveClip] = useState<VideoClip | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {videoClips.map((clip) => (
          <article
            key={clip.id}
            className="group overflow-hidden rounded-xl border border-white/10 bg-brand-navy-deep"
          >
            <button
              type="button"
              onClick={() => setActiveClip(clip)}
              className="relative block aspect-video w-full cursor-pointer overflow-hidden"
              aria-label={`${v.play}: ${t(clip.title, locale)}`}
            >
              <video
                src={clip.videoUrl}
                muted
                playsInline
                preload="metadata"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/40 transition-colors group-hover:bg-black/20">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-blue/90 text-white shadow-lg">
                  <Play size={22} className="ml-0.5 fill-current" />
                </span>
              </span>
              {clip.isConceptVisual && (
                <span className="absolute top-3 left-3 rounded-sm bg-black/75 px-2.5 py-1 font-mono text-[9px] font-bold tracking-wider text-amber-400 uppercase backdrop-blur-sm">
                  {v.conceptBadge}
                </span>
              )}
            </button>

            <div className="p-5">
              <p className="font-mono text-[10px] tracking-wider text-[#4FA3E3] uppercase">
                {t(clip.category, locale)}
              </p>
              <h2 className="mt-1 font-display text-sm font-bold tracking-tight text-white">
                {t(clip.title, locale)}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                {t(clip.description, locale)}
              </p>
            </div>
          </article>
        ))}
      </div>

      {activeClip && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(activeClip.title, locale)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
          onClick={() => setActiveClip(null)}
        >
          <button
            type="button"
            onClick={() => setActiveClip(null)}
            aria-label={v.close}
            className="absolute top-6 right-6 cursor-pointer rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
          >
            <X size={20} />
          </button>
          <video
            src={activeClip.videoUrl}
            controls
            autoPlay
            playsInline
            onClick={(event) => event.stopPropagation()}
            className="max-h-[80vh] w-full max-w-4xl rounded-lg"
          />
        </div>
      )}
    </>
  );
}
