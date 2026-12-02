import { redirect } from 'next/navigation';
import { defaultLocale } from '@/lib/i18n/config';

/* Root tidak punya isi sendiri: tiap bahasa tinggal di prefiksnya masing-masing
   supaya keduanya bisa diindeks terpisah dan ditautkan lewat hreflang.
   Kunjungan ke "/" dialihkan ke pasar utama. */
export default function RootPage() {
  redirect(`/${defaultLocale}`);
}
