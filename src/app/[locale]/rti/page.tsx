import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { PageShell } from '@/components/layout/PageShell';
import { rtiContent } from '@/data/rti';
import { t } from '@/data/types';
import { ExternalLink } from '@/components/layout/ExternalLink';
import { siteMeta } from '@/data/site';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  return (
    <PageShell locale={locale} title={rtiContent.title} description={rtiContent.intro} crumbs={[{ label: { mr: 'मुख्य', en: 'Home' }, href: '/' }, { label: rtiContent.title }]} lastUpdated={siteMeta.lastUpdated} listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}>
      <ExternalLink href={rtiContent.onlineUrl} srExternal="external" className="text-saffron underline">{locale === 'mr' ? 'ऑनलाईन RTI' : 'Online RTI'}</ExternalLink>
      <p className="mt-4 text-ink-muted">{t(rtiContent.rtsNote, locale)}</p>
    </PageShell>
  );
}
