import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { PageShell } from '@/components/layout/PageShell';
import { projects } from '@/data/projects';
import { t } from '@/data/types';
import { siteMeta } from '@/data/site';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  return (
    <PageShell locale={locale} title={{ mr: 'प्रकल्प व उपक्रम', en: 'Projects & Activities' }} crumbs={[{ label: { mr: 'मुख्य', en: 'Home' }, href: '/' }, { label: { mr: 'प्रकल्प', en: 'Projects' } }]} lastUpdated={siteMeta.lastUpdated} listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}>
      <ul className="space-y-4">{projects.map((p) => <li key={p.id} className="rounded-card border p-5"><span className="text-xs text-saffron">{p.status}</span><h2 className="font-semibold">{t(p.title, locale)}</h2><p className="text-sm text-ink-muted">{t(p.summary, locale)}</p></li>)}</ul>
    </PageShell>
  );
}
