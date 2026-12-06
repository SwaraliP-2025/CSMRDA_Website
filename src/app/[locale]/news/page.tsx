import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { PageShell } from '@/components/layout/PageShell';
import { newsItems } from '@/data/news';
import { t } from '@/data/types';
import { siteMeta } from '@/data/site';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  return (
    <PageShell locale={locale} title={{ mr: 'बातम्या व अपडेट्स', en: 'News & Updates' }} crumbs={[{ label: { mr: 'मुख्य', en: 'Home' }, href: '/' }, { label: { mr: 'बातम्या', en: 'News' } }]} lastUpdated={siteMeta.lastUpdated} listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}>
      <ul className="space-y-4">{newsItems.map((n) => <li key={n.id} className="border-b pb-4"><time className="text-xs text-ink-muted">{n.date}</time><h2 className="font-semibold">{t(n.title, locale)}</h2><p>{t(n.excerpt, locale)}</p></li>)}</ul>
    </PageShell>
  );
}
