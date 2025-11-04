import { getRequestConfig } from 'next-intl/server';

export const locales = ['en', 'ar', 'hi', 'ml', 'ta'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  // Ensure that a valid locale is used
  if (!locale || !locales.includes(locale as Locale)) {
    locale = defaultLocale;
  }

  return {
    locale,
    messages: (await import('./messages/' + locale + '.json')).default
  };
});