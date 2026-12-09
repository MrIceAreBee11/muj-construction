import { SITE_URL, serviceAreas, siteConfig } from './site.config';
import { sectors, serviceDetails } from './data/services';
import { faqItems } from './data/faq';
import { getDictionary } from './i18n/dictionary';
import { localeTags, type Locale } from './i18n/config';
import { t } from './i18n/localized';
import { href } from './i18n/routes';

const ORG_ID = `${SITE_URL}/#organization`;

const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: siteConfig.address.street,
  addressLocality: siteConfig.address.locality,
  addressRegion: siteConfig.address.region,
  postalCode: siteConfig.address.postalCode,
  addressCountry: siteConfig.address.country,
};

/* areaServed diambil dari kota yang punya bukti proyek, bukan daftar aspirasi.
   Bentuk City + containedInPlace memberi Google entitas geografis yang jelas,
   bukan sekadar string "ID" seperti versi pertama. */
const areaServed = serviceAreas.map((area) => ({
  '@type': 'City',
  name: area.name,
  containedInPlace: { '@type': 'AdministrativeArea', name: area.region },
}));

/** Profil perusahaan. Dipasang sekali di layout per bahasa. */
export function organizationJsonLd(locale: Locale) {
  const dict = getDictionary(locale);

  return {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    '@id': ORG_ID,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: `${SITE_URL}${href(locale, 'home')}`,
    logo: siteConfig.ogImage,
    image: siteConfig.ogImage,
    description: dict.home.metaDescription,
    slogan: siteConfig.slogan,
    foundingDate: siteConfig.foundedDate,
    telephone: siteConfig.phones[0],
    email: siteConfig.emails[0].address,
    address: postalAddress,
    hasMap: siteConfig.address.mapsUrl,
    areaServed,
    knowsLanguage: Object.values(localeTags),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '17:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '08:00',
        closes: '12:00',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: dict.footer.ourServices,
      itemListElement: sectors.map((sector) => ({
        '@type': 'OfferCatalog',
        name: t(sector.title, locale),
        itemListElement: sector.highlights[locale].map((highlight) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: highlight },
        })),
      })),
    },
  };
}

/**
 * Katalog layanan untuk halaman /services.
 *
 * Satu `Service` per item, semuanya menunjuk ke organisasi yang sama lewat
 * `provider.@id` supaya Google membaca ini sebagai layanan milik satu entitas,
 * bukan sepuluh penyedia terpisah.
 */
export function servicesJsonLd(locale: Locale) {
  const dict = getDictionary(locale);

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${dict.footer.ourServices} — ${siteConfig.name}`,
    itemListElement: serviceDetails.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: t(service.title, locale),
        description: t(service.description, locale),
        serviceType: t(service.title, locale),
        category: 'Construction',
        provider: { '@id': ORG_ID },
        areaServed,
      },
    })),
  };
}

/**
 * FAQ terstruktur dari 24 tanya-jawab yang sudah ada.
 *
 * Catatan: sejak 2023 Google membatasi rich result FAQ ke situs pemerintah dan
 * kesehatan, jadi jangan berharap akordeon muncul di SERP. Nilainya sekarang
 * ada di pemahaman entitas dan di mesin jawaban (Bing, ChatGPT, Perplexity)
 * yang masih membaca blok ini.
 */
export function faqJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}${href(locale, 'faq')}#faq`,
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: t(item.q, locale),
      acceptedAnswer: { '@type': 'Answer', text: t(item.a, locale) },
    })),
  };
}
