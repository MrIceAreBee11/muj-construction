import { InteractiveHeading } from '@/components/InteractiveHeading';
import { LogoCarousel } from '@/components/ui/LogoCarousel';
import { partners } from '@/lib/data/partners';
import type { Dictionary } from '@/lib/i18n/dictionary';

/**
 * Merek material dan peralatan yang dipakai MUJ di lapangan.
 *
 * Logonya berwarna penuh di atas latar gelap, tanpa panel terang dan tanpa
 * filter apa pun. Sempat ada kartu kertas di sini karena kedua puluh mark ini
 * digambar untuk latar terang — tapi diukur ulang dengan logo HD yang baru,
 * 14 dari 20 terbaca baik langsung di atas ramp, dan yang lemah cuma sub-teks
 * kecil seperti tagline Wasser. Panel terang seharga satu-satunya pita cerah
 * di situs bertema navy gelap; harganya terlalu mahal untuk itu.
 *
 * Yang dulu membuat strip ini suram bukan latar gelapnya, melainkan
 * `brightness-0 invert` + opacity 60% + ukuran kecil. Ketiganya sudah hilang.
 */
export function Brands({ dict }: { dict: Dictionary }) {
  const h = dict.home;
  const note = h.brandsNote.replace('{count}', String(partners.length));

  return (
    <section className="brands logo-band">
      <div className="mx-auto max-w-7xl px-6 md:px-16">
        <p className="brands__eyebrow">
          <span className="text-brand-red">05</span>
          <span className="brands__rule" />
          {h.brandsEyebrow}
        </p>

        <InteractiveHeading
          text={h.brandsHeading}
          parallaxDirection="left"
          parallaxStrength={20}
          className="brands__heading"
        />

        <p className="brands__note">{note}</p>
      </div>

      <LogoCarousel logos={partners} />
    </section>
  );
}
