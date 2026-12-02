'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { Building2, ChevronRight, HardHat, ShieldCheck } from 'lucide-react';
import { InteractiveHeading } from '@/components/InteractiveHeading';
import type { Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/dictionary';
import { href } from '@/lib/i18n/routes';
import { withReach } from '@/lib/data/projects';
import { siteConfig } from '@/lib/site.config';

const VIDEO_SRC =
  'https://res.cloudinary.com/dmk3615za/video/upload/v1782359756/kling_20260625_Image_to_Video_Ciptakan_a_2905_0_i4d4c7.mp4';

/* so_0 = frame pada detik 0 dari video yang sama, jadi poster dan frame
   pertama video benar-benar identik dan pergantiannya tidak terlihat. */
const POSTER_SRC =
  'https://res.cloudinary.com/dmk3615za/video/upload/so_0/v1782359756/kling_20260625_Image_to_Video_Ciptakan_a_2905_0_i4d4c7.jpg';

/* Ikon untuk tiga badge kredensial; teksnya datang dari kamus. Badge ini
   dipindahkan dari splash screen lama yang menutup layar 5 detik sebelum
   konten home boleh tampil. */
const CREDENTIAL_ICONS = [Building2, ShieldCheck, HardHat];

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.home;
  const prefersReducedMotion = useReducedMotion();
  const [isVideoReady, setIsVideoReady] = useState(false);

  return (
    <section className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden">
      <div className="hero__media pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* Poster dirender sebagai gambar yang dioptimasi dan diprioritaskan,
            supaya LCP tidak menunggu video Cloudinary selesai dibuffer. */}
        <Image src={POSTER_SRC} alt="" fill priority sizes="100vw" className="object-cover opacity-90" />

        {!prefersReducedMotion && (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
            onCanPlay={() => setIsVideoReady(true)}
            src={VIDEO_SRC}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              isVideoReady ? 'opacity-90' : 'opacity-0'
            }`}
          />
        )}

        {/* Peneduh kiri, untuk keterbacaan teks di atas media. */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/45 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-center px-6 pt-32 pb-24 md:px-16 md:pt-40">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } }}
          className="flex w-full max-w-[640px] flex-col items-start text-left lg:max-w-[52%]"
        >
          <motion.p
            variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
            className="mb-4 flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.25em] text-gray-400 uppercase sm:text-xs"
          >
            <span>{siteConfig.legalName}</span>
            <span className="text-brand-red">/</span>
            <span className="text-gray-500">{h.heroEyebrow}</span>
          </motion.p>

          <InteractiveHeading
            as="h1"
            text={h.heroHeading}
            parallaxDirection="left"
            parallaxStrength={40}
            className="font-display text-[1.85rem] leading-[1.1] font-semibold tracking-tighter text-white uppercase sm:text-[2.6rem] md:text-[46px] lg:text-[52px]"
          />

          <motion.p
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.6, delay: 0.3 } } }}
            className="mt-5 max-w-[540px] text-base leading-relaxed text-neutral-300 md:text-lg"
          >
            {withReach(h.heroLead)}
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.95 },
              visible: {
                opacity: 1,
                scale: 1,
                transition: { type: 'spring', stiffness: 100, damping: 12, delay: 0.45 },
              },
            }}
            className="mt-8 flex flex-row flex-wrap items-center gap-4"
          >
            <Link
              href={href(locale, 'projects')}
              className="clip-chamfer flex items-center gap-2.5 bg-brand-blue px-8 py-4 text-xs font-bold tracking-wider text-white uppercase shadow-xl transition-colors hover:bg-brand-blue-bright sm:text-sm"
            >
              <span>{h.heroPrimaryCta}</span>
              <ChevronRight size={16} className="stroke-[3px]" />
            </Link>

            <Link
              href={href(locale, 'services')}
              className="group flex items-center py-1 font-display text-xs font-bold tracking-wider text-white uppercase transition-colors hover:text-gray-300 sm:text-sm"
            >
              <span className="border-b border-neutral-400 pb-0.5 transition-colors group-hover:border-white">
                {h.heroSecondaryCta}
              </span>
              <span className="ml-2 font-mono font-black text-brand-red transition-transform duration-300 group-hover:translate-x-1.5">
                &gt;
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-10 md:px-16">
        <div className="flex items-end justify-between gap-6">
          <ul className="-mx-6 flex items-center overflow-x-auto px-6 md:mx-0 md:px-0">
            {h.credentials.map((credential, index) => {
              const Icon = CREDENTIAL_ICONS[index] ?? Building2;
              return (
                <li
                  key={credential.top}
                  className={`flex shrink-0 items-center gap-2.5 md:gap-3 ${
                    index > 0 ? 'ml-4 border-l border-white/15 pl-4 md:ml-10 md:pl-10' : ''
                  }`}
                >
                  <Icon size={20} strokeWidth={1.5} className="shrink-0 text-[#2E7BFF]" />
                  <span className="flex flex-col leading-tight">
                    <span className="font-sans text-[9px] font-semibold tracking-[0.14em] text-white uppercase md:text-[11px]">
                      {withReach(credential.top)}
                    </span>
                    <span className="font-sans text-[9px] font-semibold tracking-[0.14em] text-white/60 uppercase md:text-[11px]">
                      {credential.bottom}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>

          <p className="hidden text-right font-sans text-[10px] tracking-[0.25em] whitespace-nowrap text-white/55 uppercase md:block">
            {h.heroTagline}
          </p>
        </div>
      </div>
    </section>
  );
}
