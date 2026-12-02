'use client';

import { CtaActions } from '@/components/ui/CtaActions';
import { InteractiveHeading } from '@/components/InteractiveHeading';
import type { Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/dictionary';

export function CallToAction({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.home;

  return (
    <section className="relative z-10 overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_50%,rgba(1,86,197,0.06),transparent_70%)]" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <p className="mb-4 font-mono text-[10px] font-bold tracking-[0.3em] text-brand-red uppercase md:text-xs">
          {h.ctaEyebrow}
        </p>

        <InteractiveHeading
          text={h.ctaHeading}
          parallaxDirection="right"
          parallaxStrength={20}
          className="mb-6 font-display text-3xl leading-tight font-semibold tracking-tight text-white uppercase sm:text-4xl md:text-5xl"
        />

        <p className="mb-10 max-w-xl font-sans text-xs leading-relaxed font-medium text-neutral-400 sm:text-sm">
          {h.ctaBody}
        </p>

        <CtaActions locale={locale} dict={dict} />
      </div>
    </section>
  );
}
