import type { Locale } from './config';

const dictionaries = {
  en: () => import('@/messages/en.json').then((m) => m.default),
  fa: () => import('@/messages/fa.json').then((m) => m.default),
};

export const getDictionary = async (locale: Locale) => dictionaries[locale]();
