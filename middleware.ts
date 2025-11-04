// import createMiddleware from 'next-intl/middleware';
// import { locales, defaultLocale } from './i18n';

// export default createMiddleware({
//   locales,
//   defaultLocale,
//   localePrefix: 'as-needed'
// });

// export const config = {
//   matcher: ['/', '/(ar|hi|ml|ta)/:path*']
// };


// import createMiddleware from 'next-intl/middleware';
// import { locales, defaultLocale } from './i18n';

// export default createMiddleware({
//   locales,
//   defaultLocale,
//   localePrefix: 'always'
// });

// export const config = {
//   matcher: ['/', '/(en|ar|hi|ml|ta)/:path*']
// };

import createMiddleware from 'next-intl/middleware';
import { locales, defaultLocale } from './i18n';

export default createMiddleware({
  locales,
  defaultLocale: 'en',
  localePrefix: 'always',
  localeDetection: false
});

export const config = {
  matcher: ['/', '/(en|ar|hi|ml|ta)/:path*']
};