import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/layout/PageHero';
import { FaqManual } from '@/components/faq/FaqManual';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionary';
import { alternatesFor } from '@/lib/i18n/routes';
import { faqJsonLd } from '@/lib/schema';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    title: dict.faq.metaTitle,
    description: dict.faq.metaDescription,
    alternates: alternatesFor(locale, 'faq'),
  };
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const activeLocale = locale as Locale;
  const dict = getDictionary(activeLocale);
  const f = dict.faq;

  return (
    <main id="main-content" className="page-ramp min-h-screen pt-20 pb-20 md:pt-24">
      <JsonLd data={faqJsonLd(activeLocale)} />

      <PageHero
        eyebrow={f.heroEyebrow}
        title={f.heroTitle}
        description={f.heroDescription}
        image="https://res.cloudinary.com/dmk3615za/image/upload/v1782978664/faq_hero_qce5rz.jpg"
      />

      <div className="mx-auto max-w-7xl px-6 md:px-16">
        <FaqManual locale={activeLocale} dict={dict} />
      </div>
    </main>
  );
}
