import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { PageShell } from '@/components/layout/PageShell';
import { services } from '@/data/services';
import { t } from '@/data/types';
import { Link } from '@/i18n/navigation';
import { siteMeta } from '@/data/site';

export default function ServicesPage({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  return (
    <PageShell
      locale={locale}
      title={{ mr: 'सेवा', en: 'Services' }}
      description={{ mr: 'प्राधिकरणाच्या सर्व सेवा', en: 'All authority services' }}
      crumbs={[{ label: { mr: 'मुख्यपृष्ठ', en: 'Home' }, href: '/' }, { label: { mr: 'सेवा', en: 'Services' } }]}
      lastUpdated={siteMeta.lastUpdated}
      listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {services.map((s) => (
          <li key={s.slug}>
            <Link href={`/services/${s.slug}`} className="block rounded-card border border-border p-5 hover:border-saffron">
              <h2 className="font-semibold text-navy">{t(s.title, locale)}</h2>
              <p className="mt-2 text-sm text-ink-muted">{t(s.summary, locale)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
