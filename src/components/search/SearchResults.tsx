'use client';

import type { Locale } from '@/data/types';
import { t } from '@/data/types';
import { searchRecords } from '@/data/search-index';
import { PageShell } from '@/components/layout/PageShell';
import { siteMeta } from '@/data/site';
import { Link } from '@/i18n/navigation';

export function SearchResults({
  locale,
  query,
  type,
}: {
  locale: Locale;
  query: string;
  type: string;
}) {
  const typeFilter = type === 'all' || !type ? 'all' : (type as 'service' | 'notice' | 'document' | 'tender' | 'page');
  const results = searchRecords(locale, query, typeFilter);

  return (
    <PageShell
      locale={locale}
      title={{ mr: 'शोध निकाल', en: 'Search results' }}
      crumbs={[
        { label: { mr: 'मुख्यपृष्ठ', en: 'Home' }, href: '/' },
        { label: { mr: 'शोध', en: 'Search' } },
      ]}
      lastUpdated={siteMeta.lastUpdated}
      listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}
    >
      <p className="mb-4 text-ink-muted">
        {locale === 'mr' ? 'प्रश्न' : 'Query'}: <strong>{query || '—'}</strong>
      </p>
      {query && results.length === 0 ? (
        <p>{locale === 'mr' ? 'निकाल सापडले नाहीत. साइटमॅप पहा.' : 'No results. Try the sitemap.'}</p>
      ) : (
        <ul className="space-y-3">
          {results.map((r) => (
            <li key={r.id} className="rounded-card border p-4">
              <span className="text-xs uppercase text-saffron">{r.type}</span>
              <Link href={r.href} className="mt-1 block font-semibold text-navy underline">
                {t(r.title, locale)}
              </Link>
              <p className="text-sm text-ink-muted">{t(r.excerpt, locale)}</p>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}