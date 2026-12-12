import en from '@/messages/en.json';
import fa from '@/messages/fa.json';
import type { Locale } from './config';

const dictionaries: Record<string, any> = { en, fa };

export const getDictionary = async (locale: Locale) => {
  return dictionaries[locale] ?? dictionaries.en;
};
