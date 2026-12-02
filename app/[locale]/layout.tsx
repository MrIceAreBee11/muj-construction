import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { JetBrains_Mono, Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import { JsonLd } from '@/components/JsonLd';
import { SmoothScroll } from '@/components/SmoothScroll';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { locales, localeTags, isLocale, type Locale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionary';
import { alternatesFor } from '@/lib/i18n/routes';
import { organizationJsonLd } from '@/lib/schema';
import { ALLOW_INDEXING, SITE_URL, siteConfig } from '@/lib/site.config';
import '../globals.css';

/* Font di-self-host lewat next/font, bukan @import ke fonts.googleapis.com.
   Versi lama memblokir render sampai stylesheet pihak ketiga selesai diunduh. */
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-outfit',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${siteConfig.name} — ${dict.home.metaTitle}`,
      template: `%s — ${siteConfig.name}`,
    },
    description: dict.home.metaDescription,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.legalName }],
    alternates: alternatesFor(locale, 'home'),
    /* Lihat ALLOW_INDEXING di site.config: bawaannya tidak diindeks. */
    robots: { index: ALLOW_INDEXING, follow: ALLOW_INDEXING },
    openGraph: {
      type: 'website',
      siteName: siteConfig.name,
      locale: localeTags[locale],
      url: `/${locale}`,
      title: `${siteConfig.name} — ${dict.home.metaTitle}`,
      description: dict.home.metaDescription,
      images: [{ url: siteConfig.ogImage, alt: `${siteConfig.name} logo` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${siteConfig.name} — ${dict.home.metaTitle}`,
      description: dict.home.metaDescription,
      images: [siteConfig.ogImage],
    },
    icons: { icon: '/brand/MUJ_trans_logo.png' },
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const activeLocale = locale as Locale;
  const dict = getDictionary(activeLocale);

  return (
    <html
      lang={localeTags[activeLocale]}
      className={`${jakarta.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
    >
      {/* overflow-x: clip, bukan hidden. `hidden` menjadikan body sebuah scroll
          container, dan itu mematikan position:sticky pada seluruh turunannya. */}
      <body className="min-h-screen font-sans text-white [overflow-x:clip]">
        <JsonLd data={organizationJsonLd(activeLocale)} />
        <SmoothScroll />
        <a className="skip-link" href="#main-content">
          {dict.common.skipToContent}
        </a>
        <Navbar locale={activeLocale} dict={dict} />
        {children}
        <Footer locale={activeLocale} dict={dict} />
      </body>
    </html>
  );
}
