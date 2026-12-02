import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/layout/PageHero';
import { VideoGrid } from '@/components/video/VideoGrid';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionary';
import { alternatesFor } from '@/lib/i18n/routes';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    title: dict.video.metaTitle,
    description: dict.video.metaDescription,
    alternates: alternatesFor(locale, 'video'),
  };
}

export default async function VideoGalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const activeLocale = locale as Locale;
  const dict = getDictionary(activeLocale);
  const v = dict.video;

  return (
    <main id="main-content" className="page-ramp min-h-screen pt-20 pb-20 md:pt-24">
      <PageHero
        eyebrow={v.heroEyebrow}
        title={v.heroTitle}
        description={v.heroDescription}
        image="https://res.cloudinary.com/dmk3615za/image/upload/v1782976625/videogallery_hero_vthwnr.jpg"
      />

      <div className="mx-auto max-w-7xl px-6 md:px-16">
        <VideoGrid locale={activeLocale} dict={dict} />
      </div>
    </main>
  );
}
