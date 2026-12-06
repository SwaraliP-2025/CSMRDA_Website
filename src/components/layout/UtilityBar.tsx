'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import { routing } from '@/i18n/routing';
import { GovernmentEmblem } from './GovernmentEmblem';

const languageLabels: Record<AppLocale, string> = {
  mr: 'मराठी',
  en: 'English',
};

export function UtilityBar() {
  const t = useTranslations('common');
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();

  function onLanguageChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value as AppLocale;
    if (next === locale || !routing.locales.includes(next)) return;
    router.replace(pathname, { locale: next });
  }

  return (
    <div className="border-b border-border bg-navy-dark text-white" role="region" aria-label={t('language')}>
      <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-3 px-4 py-2 text-sm sm:px-6 lg:px-8">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:rounded focus:bg-saffron focus:px-2 focus:py-1 focus:text-white">
          {t('skipToContent')}
        </a>
        <GovernmentEmblem locale={locale} />
        <div className="flex flex-wrap items-center gap-3 sm:ml-auto">
          <label htmlFor="site-language" className="sr-only">
            {t('language')}
          </label>
          <select
            id="site-language"
            value={locale}
            onChange={onLanguageChange}
            className="min-h-[44px] cursor-pointer rounded-card border border-white/30 bg-navy px-3 py-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron"
            aria-label={t('language')}
          >
            {routing.locales.map((loc) => (
              <option key={loc} value={loc} className="bg-navy text-white">
                {languageLabels[loc]}
              </option>
            ))}
          </select>
          <Link href="/sitemap" className="min-h-[44px] inline-flex items-center hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron">
            {t('sitemap')}
          </Link>
          <Link href="/contact#faq" className="min-h-[44px] inline-flex items-center hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron">
            {t('help')}
          </Link>
        </div>
      </div>
    </div>
  );
}