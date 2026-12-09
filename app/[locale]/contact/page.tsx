import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { EnquiryForm } from '@/components/contact/EnquiryForm';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionary';
import { alternatesFor } from '@/lib/i18n/routes';
import { siteConfig } from '@/lib/site.config';

const { address, emails, phones } = siteConfig;

const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    title: dict.contact.metaTitle,
    description: dict.contact.metaDescription,
    alternates: alternatesFor(locale, 'contact'),
  };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const activeLocale = locale as Locale;
  const dict = getDictionary(activeLocale);
  const c = dict.contact;

  return (
    <main id="main-content" className="page-ramp min-h-screen pt-20 pb-20 md:pt-24">
      <PageHero
        eyebrow={c.heroEyebrow}
        title={c.heroTitle}
        description={c.heroDescription}
        image="https://res.cloudinary.com/dmk3615za/image/upload/v1782985425/contact2_hero_jfl8hx.jpg"
      />

      <div className="mx-auto w-full max-w-7xl px-6 md:px-16">
        <div className="grid grid-cols-1 gap-10 text-left md:gap-12 lg:grid-cols-12">
          <section className="flex flex-col gap-8 lg:col-span-5">
            <div className="space-y-3">
              <p className="font-mono text-xs font-extrabold tracking-[0.2em] text-[#4FA3E3] uppercase">
                {c.channelsEyebrow}
              </p>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-white uppercase md:text-3xl">
                {c.channelsHeading}
              </h2>
              <span className="block h-1 w-12 bg-brand-red" />
              <p className="max-w-md pt-2 text-sm leading-relaxed text-neutral-400">{c.channelsBody}</p>
            </div>

            <ContactBlock icon={<MapPin size={22} />} label={c.officeLabel}>
              <address className="text-sm leading-relaxed font-semibold text-white/85 not-italic">
                {address.street}
                <br />
                {address.locality}
                <br />
                {address.region}, Indonesia
              </address>
            </ContactBlock>

            <ContactBlock icon={<Phone size={22} />} label={c.phoneLabel}>
              {phones.map((phone) => (
                <a
                  key={phone}
                  href={telHref(phone)}
                  className="block text-sm font-extrabold text-brand-blue transition-colors hover:text-brand-red md:text-base"
                >
                  {phone}
                </a>
              ))}
            </ContactBlock>

            <ContactBlock icon={<Mail size={22} />} label={c.emailLabel}>
              {emails.map((email) => (
                <a
                  key={email.address}
                  href={`mailto:${email.address}`}
                  className="block text-xs font-bold break-all text-brand-blue transition-colors hover:text-brand-red sm:text-sm"
                >
                  {email.address}
                </a>
              ))}
            </ContactBlock>
          </section>

          <div className="lg:col-span-7">
            <EnquiryForm locale={activeLocale} dict={dict} />
          </div>
        </div>

        <section className="mt-16 w-full space-y-6 border-t border-white/10 pt-16 text-left">
          <div className="space-y-2">
            <p className="font-mono text-[10px] font-extrabold tracking-[0.2em] text-[#4FA3E3] uppercase">
              {c.mapEyebrow}
            </p>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-white uppercase">
              {c.mapHeading}
            </h2>
            <span className="block h-1 w-12 bg-brand-red" />
            <p className="max-w-xl text-sm text-neutral-400">{c.mapBody}</p>
          </div>

          <div className="relative mt-8 h-[400px] w-full overflow-hidden rounded-xl border border-white/10 shadow-lg md:h-[500px]">
            <a
              href={address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-4 right-4 z-20 flex items-center gap-2 rounded border border-white/20 bg-brand-navy px-4 py-2.5 text-[11px] font-bold tracking-wider text-white shadow-md transition-colors hover:bg-brand-navy-deep hover:text-brand-blue"
            >
              <MapPin size={12} className="text-brand-red" />
              <span>{c.openInMaps}</span>
              <ExternalLink size={12} className="text-white/40" />
            </a>

            <iframe
              src={address.embedUrl}
              title={c.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>
        </section>
      </div>
    </main>
  );
}

function ContactBlock({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group flex items-start gap-5">
      <span className="shrink-0 rounded-xl bg-brand-blue/10 p-4 text-brand-blue transition-colors duration-300 group-hover:bg-brand-blue group-hover:text-white">
        {icon}
      </span>
      <div className="space-y-1.5">
        <h3 className="font-mono text-[11px] font-bold tracking-wider text-neutral-400 uppercase">
          {label}
        </h3>
        <div className="space-y-1">{children}</div>
      </div>
    </div>
  );
}
