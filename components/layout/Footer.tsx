import Link from 'next/link';
import { Calendar, Clock, Compass, Instagram, Layers, Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { FooterCta } from '@/components/layout/FooterCta';
import { navItems } from '@/lib/data/navigation';
import { sectors } from '@/lib/data/services';
import type { Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/dictionary';
import { href } from '@/lib/i18n/routes';
import { siteConfig } from '@/lib/site.config';
import { t } from '@/lib/i18n/localized';

const { address, emails, phones, socials } = siteConfig;

/** `tel:` menolak spasi dan tanda hubung. */
const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

/**
 * Footer korporat. Sebelum migrasi komponen ini membawa tiga varian tema
 * (dark / light / profile) sebagai rantai ternary di 11 variabel kelas,
 * padahal hanya varian dark yang pernah dipakai di produksi.
 */
export function Footer({ locale, dict }: FooterProps) {
  const f = dict.footer;

  return (
    <footer className="w-full bg-brand-ink font-sans text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 pt-12 pb-10 md:grid-cols-2 md:px-16 lg:grid-cols-5 lg:gap-6">
        <div className="flex flex-col items-start border-white/5 lg:border-r lg:pr-4">
          <Logo href={href(locale, 'home')} />
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-gray-300">{f.blurb}</p>
          <div className="mt-5 flex items-center gap-1.5 font-display text-[9px] font-black tracking-widest text-brand-red uppercase">
            {f.motto.map((word, index) => (
              <span key={word} className="flex items-center gap-1.5">
                {index > 0 && <span className="text-brand-blue">•</span>}
                {word}
              </span>
            ))}
          </div>

          {socials.length > 0 && (
            <div className="mt-6">
              <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">{f.followUs}</p>
              <div className="mt-2.5 flex items-center gap-2">
                {socials.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} ${siteConfig.name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-white/5 text-gray-300 transition-colors hover:border-brand-blue-ink hover:text-white"
                  >
                    <SocialIcon label={social.label} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <FooterColumn title={f.quickLinks} icon={<Compass size={11} className="stroke-[3px]" />} accent="red">
          {navItems.map((item) => (
            <FooterLink key={item.labelKey} href={href(locale, item.route)}>
              {dict.nav[item.labelKey]}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title={f.ourServices} icon={<Layers size={11} className="stroke-[3px]" />} accent="blue">
          {sectors.map((sector) => (
            <FooterLink key={sector.num} href={href(locale, 'services')}>
              {t(sector.title, locale)}
            </FooterLink>
          ))}
          <FooterLink href={href(locale, 'services')}>{f.allServices}</FooterLink>
        </FooterColumn>

        <FooterColumn title={f.contactUs} icon={<Mail size={11} className="stroke-[3px]" />} accent="red">
          <ContactRow icon={<Phone size={12} className="stroke-[2.5px]" />} note={f.operationalLines}>
            {phones.map((phone) => (
              <a
                key={phone}
                href={telHref(phone)}
                className="block text-xs leading-tight font-bold text-white hover:text-blue-400"
              >
                {phone}
              </a>
            ))}
          </ContactRow>

          <ContactRow icon={<Mail size={12} className="stroke-[2.5px]" />} note={f.replyWithin}>
            {emails.map((email) => (
              <a
                key={email}
                href={`mailto:${email}`}
                className="block text-[11px] leading-tight font-bold break-all text-white hover:text-blue-400"
              >
                {email}
              </a>
            ))}
          </ContactRow>

          <ContactRow icon={<MapPin size={12} className="stroke-[2.5px]" />} note={f.visitOffice}>
            <address className="text-xs leading-relaxed font-bold text-white not-italic">
              {address.street}
              <br />
              {address.locality}
              <br />
              {address.region}
            </address>
          </ContactRow>
        </FooterColumn>

        <div className="flex flex-col items-start lg:pl-4">
          <ColumnHeading title={f.workingHours} icon={<Clock size={11} className="stroke-[3px]" />} accent="blue" />
          <div className="flex w-full flex-col gap-3.5">
            {f.hours.map((shift) => (
              <div
                key={shift.days}
                className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3"
              >
                <Calendar size={14} className="shrink-0 stroke-[2.5px] text-brand-red" />
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold text-gray-200">{shift.days}</span>
                  <span className="text-[10px] text-gray-300">{shift.time}</span>
                </div>
              </div>
            ))}
            <span className="text-[10px] text-gray-400 italic">{f.closedNote}</span>
          </div>
        </div>
      </div>

      {/* overflow-hidden wajib: SVG di dalamnya ber-min-width 1200px supaya
          chevron-nya tidak gepeng, jadi tanpa ini ia meluber di viewport sempit. */}
      <div className="relative w-full overflow-hidden">
        <svg
          className="relative left-1/2 block h-12 w-full min-w-[1200px] -translate-x-1/2"
          viewBox="0 0 1920 48"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Warnanya lewat kelas token, bukan nilai hex dari JS. Dulu memakai
              objek `brand` di site.config — salinan JS dari token CSS yang tidak
              ikut berubah waktu tokennya dipindah ke tangga permukaan, sehingga
              chevron ini mengisi #050404 di atas footer #030710. */}
          <path d="M0 48 L1920 48 L1920 24 L1000 24 L960 40 L920 24 L0 24 Z" className="fill-brand-ink" />
          <path d="M0 24 L920 24 L960 40 L1000 24 L1920 24" className="stroke-brand-blue" strokeWidth="3" />
          <path d="M0 20 L918 20 L960 37 L1002 20 L1920 20" className="stroke-brand-red" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Hanya tampil di halaman yang belum punya CTA penutupnya sendiri.
          Lihat FooterCta untuk daftar dan alasannya. */}
      <FooterCta dict={dict} />

      <div className="w-full border-t border-white/5 bg-surface-0 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs text-gray-500 sm:flex-row md:px-16">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.legalName}. {f.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}

type Accent = 'red' | 'blue';

function ColumnHeading({ title, icon, accent }: { title: string; icon: React.ReactNode; accent: Accent }) {
  const tone = accent === 'red' ? 'bg-brand-red/10 text-brand-red' : 'bg-brand-blue/10 text-brand-blue';
  return (
    <div className="mb-5 flex items-center gap-2">
      <span className={`flex h-5 w-5 items-center justify-center rounded-sm ${tone}`}>{icon}</span>
      <h2 className="font-display text-xs font-black tracking-widest text-white uppercase">{title}</h2>
    </div>
  );
}

function FooterColumn({
  title,
  icon,
  accent,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  accent: Accent;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-start border-white/5 lg:border-r lg:px-4">
      <ColumnHeading title={title} icon={icon} accent={accent} />
      <div className="flex w-full flex-col gap-3 text-xs">{children}</div>
    </div>
  );
}

function FooterLink({ href: target, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={target}
      className="group flex items-center gap-1.5 text-gray-300 transition-colors hover:text-white"
    >
      <span className="font-mono text-[9px] font-black text-brand-red transition-transform duration-200 group-hover:translate-x-0.5">
        &gt;
      </span>
      <span className="font-medium">{children}</span>
    </Link>
  );
}

function ContactRow({
  icon,
  note,
  children,
}: {
  icon: React.ReactNode;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex w-full items-start gap-3">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white shadow-md">
        {icon}
      </span>
      <div className="flex min-w-0 flex-col gap-1">
        {children}
        <span className="text-[10px] text-gray-400">{note}</span>
      </div>
    </div>
  );
}

/* Ikon per platform. Platform yang belum dikenal jatuh ke huruf pertamanya,
   supaya menambah akun baru di site.config tidak pernah merusak footer. */
function SocialIcon({ label }: { label: string }) {
  if (label === 'Instagram') return <Instagram size={16} strokeWidth={1.8} aria-hidden="true" />;
  return <span aria-hidden="true" className="text-xs font-bold">{label[0]}</span>;
}

