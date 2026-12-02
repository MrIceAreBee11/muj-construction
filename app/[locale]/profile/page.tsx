import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Download } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { InteractiveHeading } from '@/components/InteractiveHeading';
import { Principles } from '@/components/profile/Principles';
import { RevisionLog } from '@/components/profile/RevisionLog';
import { CtaActions } from '@/components/ui/CtaActions';
import { leadership } from '@/lib/data/company';
import { profileProjects } from '@/lib/data/projects';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionary';
import { t } from '@/lib/i18n/localized';
import { alternatesFor, href } from '@/lib/i18n/routes';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    title: dict.profile.metaTitle,
    description: dict.profile.metaDescription,
    alternates: alternatesFor(locale, 'profile'),
  };
}

export default async function ProfilePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const activeLocale = locale as Locale;
  const dict = getDictionary(activeLocale);
  const p = dict.profile;

  return (
    <main id="main-content" className="page-ramp min-h-screen pt-20 pb-20 md:pt-24">
      <PageHero
        eyebrow={p.heroEyebrow}
        title={p.heroTitle}
        description={p.heroDescription}
        image="https://res.cloudinary.com/dmk3615za/image/upload/v1782878418/hero_profile_cr7fd5.jpg"
      />

      <div className="mx-auto max-w-7xl space-y-24 px-6 md:px-16">
        <section className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="space-y-5">
            <p className="font-mono text-xs font-extrabold tracking-[0.25em] text-[#4FA3E3] uppercase">
              {p.overviewEyebrow}
            </p>
            <InteractiveHeading
              text={p.overviewHeading}
              parallaxDirection="left"
              parallaxStrength={25}
              className="font-display text-2xl leading-tight font-semibold tracking-tight text-white uppercase md:text-4xl"
            />
            <span className="block h-1 w-12 bg-brand-red" />
            <p className="text-sm leading-relaxed text-neutral-400">{p.overviewBody1}</p>
            <p className="text-sm leading-relaxed text-neutral-400">{p.overviewBody2}</p>

            <Link
              href="/docs/MUJ.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="clip-chamfer inline-flex items-center gap-2.5 bg-brand-blue px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-brand-blue-bright"
            >
              <Download size={14} />
              <span>{p.downloadProfile}</span>
            </Link>
          </div>

          {/* Lembar bukti, bukan hiasan.
              Sebelumnya dua foto stok siluet derek saat matahari terbenam — palet
              sama, suasana sama, jadi keduanya saling berebut tanpa hierarki, dan
              `mt-8` cuma di kartu kanan membuat tepi atas dan bawahnya sama-sama
              tidak rata. Diganti tiga foto proyek MUJ yang sebenarnya, satu per
              pulau, dalam urutan yang sama dengan kalimat di sebelah kiri.

              Kisinya 5 kolom x 2 baris: bingkai besar mengisi dua baris penuh,
              dua bingkai kecil menumpuk di sebelahnya — jadi bloknya selalu
              persegi panjang utuh, tidak ada tepi yang menggantung.

              Mulai lg tingginya `h-full`, bukan rasio aspek. Kolom teks yang
              menentukan tinggi baris grid, dan blok gambar menyamainya persis,
              jadi tepi atas DAN bawah kedua kolom rata di lebar berapa pun.
              Dengan rasio aspek tetap, selisihnya ikut berubah mengikuti lebar
              layar — sempat 101px di 1024. Di bawah lg kolomnya menumpuk, jadi
              tidak ada tinggi yang bisa disamai dan rasio aspek yang dipakai. */}
          <div className="grid aspect-[5/4] grid-cols-5 grid-rows-2 gap-3 lg:aspect-auto lg:h-full">
            {profileProjects.map(({ project, island }, index) => (
              <Link
                key={project.key}
                href={href(activeLocale, 'projects')}
                className={`group relative overflow-hidden rounded-lg ring-1 ring-white/10 transition-shadow hover:ring-white/25 ${
                  index === 0 ? 'col-span-3 row-span-2' : 'col-span-2'
                }`}
              >
                <Image
                  src={project.bgImage}
                  alt={t(project.headline, activeLocale)}
                  fill
                  sizes={
                    index === 0
                      ? '(max-width: 1023px) 56vw, 22vw'
                      : '(max-width: 1023px) 38vw, 15vw'
                  }
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />

                {/* Gelap di kaki bingkai saja: teksnya terbaca tanpa menurunkan
                    seluruh foto jadi abu-abu. */}
                <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

                <span className="absolute inset-x-0 bottom-0 p-3 md:p-4">
                  <span className="block h-[2px] w-5 bg-brand-red" />
                  <span className="mt-2 block font-mono text-[9px] font-bold tracking-[0.2em] text-brand-blue-ink uppercase md:text-[10px]">
                    {t(island, activeLocale)}
                  </span>
                  <span className="mt-0.5 block text-[10px] leading-snug font-semibold text-white md:text-xs">
                    {t(project.location, activeLocale)}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-10 space-y-3">
            <p className="font-mono text-xs font-extrabold tracking-[0.25em] text-[#4FA3E3] uppercase">
              {p.journeyEyebrow}
            </p>
            <InteractiveHeading
              text={p.journeyHeading}
              parallaxDirection="right"
              parallaxStrength={20}
              className="font-display text-2xl font-semibold tracking-tight text-white uppercase md:text-4xl"
            />
            <span className="block h-1 w-12 bg-brand-red" />
          </div>

          <RevisionLog locale={activeLocale} dict={dict} />
        </section>

        <Principles locale={activeLocale} dict={dict} />

        {/* Dirender hanya kalau data pengurus yang asli sudah tersedia.
            Lihat catatan di lib/data/company.ts. */}
        {leadership.length > 0 && (
          <section>
            <InteractiveHeading
              text={p.leadershipHeading}
              parallaxDirection="left"
              parallaxStrength={20}
              className="mb-8 font-display text-2xl font-semibold tracking-tight text-white uppercase md:text-3xl"
            />
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {leadership.map((member) => (
                <li
                  key={member.name}
                  className="overflow-hidden rounded-lg border border-white/10 bg-brand-navy/40"
                >
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 16vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="bg-brand-navy-deep p-4">
                    <h3 className="text-xs font-bold text-white md:text-sm">{member.name}</h3>
                    <p className="mt-0.5 font-mono text-[10px] text-[#3b82f6] uppercase">
                      {t(member.role, activeLocale)}
                    </p>
                    <p className="mt-2 text-[11px] leading-relaxed text-gray-400">
                      {t(member.bio, activeLocale)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="rounded-2xl border border-white/10 bg-brand-navy-deep p-10 text-center">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-white uppercase md:text-3xl">
            {p.ctaHeading}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-neutral-400">{p.ctaBody}</p>
          <div className="mt-8 flex justify-center">
            <CtaActions locale={activeLocale} dict={dict} />
          </div>
        </section>
      </div>
    </main>
  );
}
