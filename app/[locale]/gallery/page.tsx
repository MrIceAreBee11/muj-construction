import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/layout/PageHero';
import { ContactSheet } from '@/components/gallery/ContactSheet';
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
    title: dict.gallery.metaTitle,
    description: dict.gallery.metaDescription,
    alternates: alternatesFor(locale, 'gallery'),
  };
}

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const activeLocale = locale as Locale;
  const dict = getDictionary(activeLocale);
  const g = dict.gallery;

  return (
    <main id="main-content" className="page-ramp min-h-screen pt-20 pb-20 md:pt-24">
      <PageHero
        eyebrow={g.heroEyebrow}
        title={g.heroTitle}
        description={g.heroDescription}
        image="https://res.cloudinary.com/dmk3615za/image/upload/v1782967588/hero_gallery_yxpk0i.jpg"
      />

      <div className="mx-auto max-w-7xl px-6 md:px-16">
        <ContactSheet locale={activeLocale} dict={dict} />
      </div>
    </main>
  );
}
