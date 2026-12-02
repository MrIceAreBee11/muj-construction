import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/layout/PageHero';
import { InteractiveHeading } from '@/components/InteractiveHeading';
import { FactorCompare } from '@/components/services/FactorCompare';
import { ProcessGates } from '@/components/services/ProcessGates';
import { ScopeDivisions } from '@/components/services/ScopeDivisions';
import { CtaActions } from '@/components/ui/CtaActions';
import { LogoMarquee } from '@/components/ui/LogoMarquee';
import { partners } from '@/lib/data/partners';
import { projects } from '@/lib/data/projects';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionary';
import { t } from '@/lib/i18n/localized';
import { alternatesFor } from '@/lib/i18n/routes';
import { servicesJsonLd } from '@/lib/schema';


export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    title: dict.services.metaTitle,
    description: dict.services.metaDescription,
    alternates: alternatesFor(locale, 'services'),
  };
}

/* Foto di samping "Ukur Dulu, Baru Hitung". Sumber dan alt-nya diambil dari data
   proyek, bukan diketik di sini: alt lama berbahasa Indonesia dan ikut tampil
   di halaman versi Inggris. */
const approachProject = (() => {
  const project = projects.find((candidate) => candidate.key === 'epiroc-jakarta');
  if (!project) throw new Error('Proyek untuk foto section approach tidak ditemukan');
  return project;
})();

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const activeLocale = locale as Locale;
  const dict = getDictionary(activeLocale);
  const s = dict.services;

  return (
    <main id="main-content" className="page-ramp min-h-screen pt-20 md:pt-24">
      <JsonLd data={servicesJsonLd(activeLocale)} />

      <PageHero
        eyebrow={s.heroEyebrow}
        title={s.heroTitle}
        description={s.heroDescription}
        image="https://res.cloudinary.com/dmk3615za/image/upload/v1784603675/hero_services_wo8plk.jpg"
      />

      <section className="relative overflow-hidden py-20">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-stretch gap-12 px-6 md:px-16 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-center space-y-10 py-4 text-left lg:col-span-7">
            <div className="space-y-4">
              <p className="font-mono text-xs font-extrabold tracking-[0.25em] text-blue-400 uppercase">
                {s.approachEyebrow}
              </p>
              <InteractiveHeading
                text={s.approachHeading}
                parallaxDirection="left"
                parallaxStrength={30}
                className="font-display text-3xl leading-tight font-semibold tracking-tight text-white uppercase sm:text-4xl lg:text-5xl"
              />
              <p className="max-w-xl text-sm leading-relaxed text-neutral-300 md:text-base">
                {s.approachBody}
              </p>
            </div>


          </div>

          {/* Foto proyek MUJ sendiri, menggantikan stok Unsplash yang dipakai
              versi lama di posisi ini. */}
          <div className="relative min-h-[300px] overflow-hidden lg:col-span-5 lg:min-h-full">
            <Image
              src={approachProject.bgImage}
              alt={t(approachProject.headline, activeLocale)}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover brightness-[0.85] contrast-[1.1]"
            />
          </div>
        </div>

        <div className="mx-auto mt-14 w-full max-w-7xl px-6 md:px-16">
          <FactorCompare dict={dict} />
        </div>
      </section>

      <section className="border-b border-white/5 py-24">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-16">
          <div className="mb-14 max-w-3xl space-y-3">
            <p className="font-mono text-xs font-extrabold tracking-[0.25em] text-[#4FA3E3] uppercase">
              {s.categoriesEyebrow}
            </p>
            <InteractiveHeading
              text={s.categoriesHeading}
              parallaxDirection="left"
              parallaxStrength={20}
              className="font-display text-3xl font-semibold tracking-tight text-white uppercase md:text-4xl"
            />
            <span className="block h-1 w-12 bg-brand-red" />
          </div>

          <ScopeDivisions locale={activeLocale} dict={dict} />
        </div>
      </section>

      <section className="border-b border-white/5 py-24">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-16">
          <div className="mb-12 space-y-3">
            <p className="font-mono text-xs font-extrabold tracking-[0.25em] text-[#4FA3E3] uppercase">
              {s.processEyebrow}
            </p>
            <InteractiveHeading
              text={s.processHeading}
              parallaxDirection="right"
              parallaxStrength={20}
              className="font-display text-2xl font-semibold tracking-tight text-white uppercase md:text-4xl"
            />
            <span className="block h-1 w-12 bg-brand-red" />
          </div>

          <ProcessGates locale={activeLocale} />
        </div>
      </section>

      <section className="logo-band w-full border-b border-white/5 py-20">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-16">
          <p className="font-mono text-xs font-extrabold tracking-[0.25em] text-[#4FA3E3] uppercase">
            {s.brandsEyebrow}
          </p>
          <h2 className="mt-1 mb-10 font-display text-2xl font-extrabold tracking-tight text-white uppercase md:text-3xl">
            {s.brandsHeading}
          </h2>
        </div>

        <LogoMarquee logos={partners} durationSeconds={55} />
      </section>

      <section className="border-t border-white/5 py-24">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
          <InteractiveHeading
            text={s.ctaHeading}
            parallaxDirection="left"
            parallaxStrength={20}
            className="mb-6 font-display text-3xl font-semibold tracking-tight text-white uppercase md:text-4xl"
          />
          <p className="mb-10 max-w-xl text-sm leading-relaxed text-neutral-300">{s.ctaBody}</p>
          <CtaActions locale={activeLocale} dict={dict} />
        </div>
      </section>
    </main>
  );
}
