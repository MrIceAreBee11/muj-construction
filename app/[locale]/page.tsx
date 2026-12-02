import { notFound } from 'next/navigation';
import { Hero } from '@/components/home/Hero';
import { Sectors } from '@/components/home/Sectors';
import { Milestones } from '@/components/home/Milestones';
import { FeaturedProjects } from '@/components/home/FeaturedProjects';
import { Brands } from '@/components/home/Brands';
import { CallToAction } from '@/components/home/CallToAction';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionary';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const activeLocale = locale as Locale;
  const dict = getDictionary(activeLocale);

  return (
    <main id="main-content" className="page-ramp">
      <Hero locale={activeLocale} dict={dict} />

      {/* Pembungkus ini tidak lagi mengecat latarnya sendiri. Dulu ia memasang
          radial-gradient #0b1726 -> #05080f -> #000000, dan ujung hitamnya
          bertabrakan dengan section di bawahnya — warnanya dari `.page-ramp`
          di <main> sekarang, satu tanjakan untuk seluruh halaman. */}
      {/* overflow-x:clip, BUKAN overflow:hidden. `hidden` menjadikan pembungkus
          ini scroll container, dan itu mematikan position:sticky pada seluruh
          turunannya — gambar potongan di Sectors tidak pernah menempel. */}
      <div className="relative [overflow-x:clip]">
        <Sectors locale={activeLocale} dict={dict} />
        <Milestones locale={activeLocale} dict={dict} />
        <FeaturedProjects locale={activeLocale} dict={dict} />
      </div>

      <Brands dict={dict} />

      <CallToAction locale={activeLocale} dict={dict} />
    </main>
  );
}
