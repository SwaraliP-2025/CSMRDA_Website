import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { PageShell } from '@/components/layout/PageShell';
import { primaryNav, secondaryNav, footerPolicyLinks } from '@/data/navigation';
import { t } from '@/data/types';
import { Link } from '@/i18n/navigation';
import { siteMeta } from '@/data/site';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  const all = [...primaryNav, ...secondaryNav, ...footerPolicyLinks];
  return (
    <PageShell locale={locale} title={{ mr: 'साइटमॅप', en: 'Sitemap' }} crumbs={[{ label: { mr: 'मुख्य', en: 'Home' }, href: '/' }, { label: { mr: 'साइटमॅप', en: 'Sitemap' } }]} lastUpdated={siteMeta.lastUpdated} listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}>
      <ul className="columns-1 gap-4 sm:columns-2">{all.flatMap((n) => [n, ...(n.children ?? [])]).map((item) => <li key={item.id} className="mb-2 break-inside-avoid"><Link href={item.href} className="text-saffron underline">{t(item.label, locale)}</Link></li>)}</ul>
    </PageShell>
  );
}
