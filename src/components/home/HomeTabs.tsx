'use client';

import { useState } from 'react';
import { Tabs } from '@/components/ui';
import type { Locale } from '@/data/types';
import { t } from '@/data/types';
import type { Service } from '@/data/types';
import { Link } from '@/i18n/navigation';

export function HomeServiceTabs({ locale, services }: { locale: Locale; services: Service[] }) {
  const tabs = [
    { id: 'citizens', label: locale === 'mr' ? 'नागरिक' : 'Citizens' },
    { id: 'builders', label: locale === 'mr' ? 'बांधकाम व्यावसायिक' : 'Builders & Developers' },
    { id: 'business', label: locale === 'mr' ? 'व्यवसाय' : 'Businesses & Vendors' },
  ];
  const [active, setActive] = useState('citizens');
  const filtered = services.filter((s) => s.audiences.includes(active as 'citizens' | 'builders' | 'business'));

  return (
    <section className="section-wrap" aria-labelledby="services-by-task">
      <h2 id="services-by-task" className="mb-6 text-2xl font-bold text-navy">
        {locale === 'mr' ? 'कार्यानुसार सेवा' : 'Services by task'}
      </h2>
      <Tabs
        tabs={tabs}
        activeId={active}
        onChange={setActive}
        label={locale === 'mr' ? 'प्रेक्षक प्रकार' : 'Audience type'}
      />
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => (
          <li key={s.slug}>
            <Link
              href={`/services/${s.slug}`}
              className="flex min-h-[44px] flex-col rounded-card border border-border bg-surface-elevated p-4 shadow-card hover:border-saffron"
            >
              <span className="font-semibold text-ink">{t(s.title, locale)}</span>
              <span className="mt-1 text-sm text-ink-muted line-clamp-2">{t(s.summary, locale)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function HomeNewsTabs({
  locale,
  news,
  notices,
  tenders,
}: {
  locale: Locale;
  news: { id: string; title: { mr: string; en: string }; date: string }[];
  notices: { id: string; title: { mr: string; en: string }; date: string; badge?: string }[];
  tenders: { id: string; title: { mr: string; en: string }; date: string }[];
}) {
  const tabs = [
    { id: 'news', label: locale === 'mr' ? 'बातम्या' : 'News' },
    { id: 'notices', label: locale === 'mr' ? 'सूचना' : 'Notices' },
    { id: 'tenders', label: locale === 'mr' ? 'निविदा' : 'Tenders' },
  ];
  const [active, setActive] = useState('news');
  const list = active === 'news' ? news : active === 'notices' ? notices : tenders;

  return (
    <section className="section-wrap bg-surface" aria-labelledby="news-block">
      <h2 id="news-block" className="mb-6 text-2xl font-bold text-navy">
        {locale === 'mr' ? 'बातम्या व सूचना' : 'News & notices'}
      </h2>
      <Tabs tabs={tabs} activeId={active} onChange={setActive} label="News tabs" />
      <ul className="mt-6 space-y-3">
        {list.map((item) => (
          <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 rounded-card border border-border bg-surface-elevated px-4 py-3">
            <span className="font-medium text-ink">{t(item.title, locale)}</span>
            <time className="rounded-full bg-navy/10 px-3 py-1 text-xs text-navy" dateTime={item.date}>
              {item.date}
            </time>
          </li>
        ))}
      </ul>
      <Link href="/publications" className="mt-4 inline-block font-medium text-saffron underline">
        {locale === 'mr' ? 'सर्व पहा' : 'View all'}
      </Link>
    </section>
  );
}