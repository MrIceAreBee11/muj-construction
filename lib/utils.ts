type ClassValue = string | false | null | undefined;

/** Gabungkan kelas kondisional. Tidak menyelesaikan konflik utility Tailwind —
 *  kalau dua kelas bertabrakan, perbaiki di tempat pemanggilan. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(' ');
}
