import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { PageShell } from '@/components/layout/PageShell';
import { citizenCharter } from '@/data/rti';
import { t } from '@/data/types';
import { siteMeta } from '@/data/site';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  return (
    <PageShell locale={locale} title={citizenCharter.title} description={citizenCharter.intro} crumbs={[{ label: { mr: 'मुख्य', en: 'Home' }, href: '/' }, { label: citizenCharter.title }]} lastUpdated={siteMeta.lastUpdated} listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}>
      <table className="w-full border-collapse text-left text-sm"><thead><tr className="border-b bg-surface"><th className="p-3">{locale === 'mr' ? 'सेवा' : 'Service'}</th><th className="p-3">{locale === 'mr' ? 'कालावधी' : 'Timeline'}</th></tr></thead><tbody>{citizenCharter.services.map((s, i) => <tr key={i} className="border-b"><td className="p-3">{t(s.name, locale)}</td><td className="p-3">{t(s.timeline, locale)}</td></tr>)}</tbody></table>
    </PageShell>
  );
}
