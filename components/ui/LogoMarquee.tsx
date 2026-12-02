import Image from 'next/image';
import type { Partner } from '@/lib/data/partners';

interface LogoMarqueeProps {
  logos: Partner[];
  /** Durasi satu putaran penuh. Makin besar makin lambat. */
  durationSeconds?: number;
}

/**
 * Deretan logo yang bergulir terus-menerus.
 *
 * Daftar logo dirender dua kali: animasi menggeser track sejauh -50%, jadi
 * salinan kedua tepat menggantikan posisi salinan pertama dan perulangannya
 * tidak terlihat. Salinan kedua disembunyikan dari pembaca layar.
 *
 * Logonya berwarna penuh langsung di atas latar gelap, tanpa filter. Versi
 * sebelumnya memakai `brightness-0 invert` supaya terbaca di atas hitam —
 * caranya berhasil, tapi membuang seluruh warna merek dan hasilnya rata dan
 * suram. Kedua puluh mark ini memang digambar untuk latar terang, tapi diukur
 * di atas ramp gelap 14 dari 20 tetap terbaca baik; yang lemah cuma sub-teks
 * kecil. Itu harga yang jauh lebih murah daripada memasang panel cerah di
 * situs bertema navy gelap.
 *
 * Tingginya sengaja kecil. Setelah padding transparan di berkas PNG dipangkas,
 * tinta logo memenuhi kotaknya — tinggi CSS yang sama jadi menampilkan mark
 * 1,84x lebih besar (rata-rata 21,8px menjadi 40px) tanpa satu angka pun
 * berubah di sini. Jadi angkanya diturunkan, bukan dinaikkan.
 */
export function LogoMarquee({ logos, durationSeconds = 45 }: LogoMarqueeProps) {
  return (
    <div className="marquee py-4" style={{ '--marquee-duration': `${durationSeconds}s` } as React.CSSProperties}>
      <div className="marquee-track">
        {[false, true].map((isDuplicate) => (
          <ul
            key={String(isDuplicate)}
            aria-hidden={isDuplicate || undefined}
            className="flex shrink-0 items-center gap-10 pr-10"
          >
            {logos.map((logo) => (
              <li key={logo.alt} className="shrink-0">
                <Image
                  src={logo.src}
                  alt={isDuplicate ? '' : logo.alt}
                  width={200}
                  height={72}
                  className="h-6 w-auto md:h-7"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
