import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    /* Aset hero beberapa halaman masih dihosting di Cloudinary. next/image
       menolak host eksternal yang tidak didaftarkan, jadi domainnya disebut
       eksplisit di sini. */
    remotePatterns: [{ protocol: 'https', hostname: 'res.cloudinary.com' }],
    /* WebP saja, TANPA AVIF.
       AVIF memang ~45% lebih kecil, tapi meng-encode-nya jauh lebih mahal:
       diukur di repo ini, satu gambar dingin butuh 0,58 s lawan 0,22 s milik
       WebP. Di halaman Galeri yang memuat 42 foto, antrian encode itu
       menjenuhkan Node sampai permintaan berikutnya ikut tertahan — navigasi
       terasa macet padahal dokumen HTML-nya sendiri sudah tiba dalam 0,15 s.
       Bedanya beberapa puluh KB per gambar; halaman yang bisa dibuka lebih
       berharga daripada itu. */
    formats: ['image/webp'],
  },
};

export default nextConfig;
