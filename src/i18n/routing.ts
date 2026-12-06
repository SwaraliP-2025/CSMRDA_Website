import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['mr', 'en'],
  defaultLocale: 'mr',
  localePrefix: 'always',
});

export type AppLocale = (typeof routing.locales)[number];