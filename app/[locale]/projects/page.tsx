import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { WorkRegister } from '@/components/projects/WorkRegister';
import { projects } from '@/lib/data/projects';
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
    title: dict.projects.metaTitle,
    description: `${projects.length} ${dict.projects.metaDescriptionPrefix} ${dict.projects.metaDescriptionSuffix}`,
    alternates: alternatesFor(locale, 'projects'),
  };
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const activeLocale = locale as Locale;

  return (
    <main id="main-content" className="page-ramp min-h-screen pt-28 pb-20 md:pt-32">
      <div className="mx-auto max-w-7xl px-6 md:px-16">
        <WorkRegister locale={activeLocale} dict={getDictionary(activeLocale)} />
      </div>
    </main>
  );
}
