'use client';

import { useMemo, useState } from 'react';
import type { Locale, PublicationType } from '@/data/types';
import { t } from '@/data/types';
import { publications } from '@/data/publications';
import { PageShell } from '@/components/layout/PageShell';
import { siteMeta } from '@/data/site';
import { FileDownload } from '@/components/layout/FileDownload';
import { ExternalLink } from '@/components/layout/ExternalLink';

const types: (PublicationType | 'all')[] = [
  'all',
  'tender',
  'notice',
  'gr',
  'circular',
  'recruitment',
  'budget',
  'audited-accounts',
  'meeting',
];

export function PublicationsClient({ locale }: { locale: Locale }) {
  const [filter, setFilter] = useState<PublicationType | 'all'>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return publications;
    return publications.filter((p) => p.type === filter);
  }, [filter]);

  return (
    <PageShell
      locale={locale}
      title={{ mr: 'प्रकाशने', en: 'Publications' }}
      description={{ mr: 'निविदा, सूचना, शासन निर्णय आणि अंदाजपत्रक', en: 'Tenders, notices, GRs, and budgets' }}
      crumbs={[
        { label: { mr: 'मुख्यपृष्ठ', en: 'Home' }, href: '/' },
        { label: { mr: 'प्रकाशने', en: 'Publications' } },
      ]}
      lastUpdated={siteMeta.lastUpdated}
      listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}
    >
      <div className="mb-6 flex flex-wrap gap-2">
        {types.map((type) => (
          <button
            key={type}
            type="button"
            className={`min-h-[44px] rounded-full px-4 text-sm ${filter === type ? 'bg-navy text-white' : 'bg-surface'}`}
            onClick={() => setFilter(type)}
          >
            {type === 'all' ? (locale === 'mr' ? 'सर्व' : 'All') : type}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b bg-surface">
              <th className="p-3">{locale === 'mr' ? 'शीर्षक' : 'Title'}</th>
              <th className="p-3">{locale === 'mr' ? 'दिनांक' : 'Date'}</th>
              <th className="p-3">{locale === 'mr' ? 'स्रोत' : 'Source'}</th>
              <th className="p-3">{locale === 'mr' ? 'फाईल' : 'File'}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-b">
                <td className="p-3 font-medium">{t(p.title, locale)}</td>
                <td className="p-3">
                  <time dateTime={p.date}>{p.date}</time>
                </td>
                <td className="p-3 text-ink-muted">{t(p.source, locale)}</td>
                <td className="p-3">
                  {p.file ? (
                    <FileDownload file={p.file} locale={locale} externalLabel="external" />
                  ) : p.externalUrl ? (
                    <ExternalLink href={p.externalUrl} srExternal="external" className="text-saffron underline">
                      {locale === 'mr' ? 'बाह्य दुवा' : 'External'}
                    </ExternalLink>
                  ) : (
                    '—'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}