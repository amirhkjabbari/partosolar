export const locales = ['en', 'fa'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeNames: Record<Locale, string> = {
  en: 'English',
  fa: 'فارسی',
};

export const isRTL = (locale: Locale) => locale === 'fa';