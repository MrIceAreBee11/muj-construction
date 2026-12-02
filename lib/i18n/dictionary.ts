import { en } from './en';
import { id, type Dictionary } from './id';
import type { Locale } from './config';

const dictionaries: Record<Locale, Dictionary> = { id, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
