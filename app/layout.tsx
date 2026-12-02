/* Root layout sengaja hanya meneruskan children. Tag <html> harus membawa
   atribut lang yang benar per bahasa, dan root layout tidak menerima params —
   jadi html/body dirender di app/[locale]/layout.tsx yang tahu lokalnya. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
