import Image from 'next/image';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
}

/**
 * Kartu hero di puncak setiap halaman dalam.
 *
 * Enam halaman sebelumnya menyalin markup ini satu per satu dan memasang
 * gambarnya sebagai CSS background — bentuk yang tidak bisa dioptimasi
 * next/image dan selalu diunduh dalam resolusi penuh.
 */
export function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <section className="relative flex h-[320px] min-h-[40vh] w-full items-center overflow-hidden rounded-2xl shadow-md md:h-[380px]">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/60 to-transparent" />

        <div className="relative z-10 flex w-full flex-col items-center gap-3 px-6 text-center md:px-12 lg:w-[55%] lg:pr-0">
          <p className="font-mono text-xs font-bold tracking-[0.25em] text-[#4FA3E3] uppercase md:text-sm">
            {eyebrow}
          </p>
          <h1 className="font-display text-4xl font-black tracking-tight text-white uppercase md:text-5xl">
            {title}
          </h1>
          <span className="mt-1 h-[3px] w-12 bg-brand-red" />
          <p className="max-w-2xl text-sm leading-relaxed text-gray-200">{description}</p>
        </div>
      </section>
    </div>
  );
}
