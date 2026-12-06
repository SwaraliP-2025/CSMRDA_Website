import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { VillageSelector } from '@/components/development/VillageSelector';
import { PageShell } from '@/components/layout/PageShell';
import { siteMeta } from '@/data/site';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  return (
    <PageShell locale={locale} title={{ mr: 'गावनिहाय माहिती', en: 'Village-wise information' }} crumbs={[{ label: { mr: 'मुख्य', en: 'Home' }, href: '/' }, { label: { mr: 'विकास आराखडा', en: 'DP' }, href: '/development-plan' }, { label: { mr: 'गाव', en: 'Villages' } }]} lastUpdated={siteMeta.lastUpdated} listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}>
      <VillageSelector locale={locale} />
    </PageShell>
  );
}
