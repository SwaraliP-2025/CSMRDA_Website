'use client';

import type { Locale } from '@/data/types';
import { t } from '@/data/types';
import type { Crumb } from './Breadcrumb';
import { Breadcrumb } from './Breadcrumb';
import { PageMetaBar } from './PageMeta';

export function PageShell({
  locale,
  title,
  description,
  crumbs,
  lastUpdated,
  listenLabel,
  children,
}: {
  locale: Locale;
  title: { mr: string; en: string };
  description?: { mr: string; en: string };
  crumbs: Crumb[];
  lastUpdated: string;
  listenLabel: string;
  children: React.ReactNode;
}) {
  return (
    <div className="section-wrap">
      <Breadcrumb items={crumbs} locale={locale} />
      <PageMetaBar locale={locale} lastUpdated={lastUpdated} listenLabel={listenLabel} contentId="page-content" />
      <header className="mb-8 max-w-3xl">
        <h1 className="text-3xl font-bold text-navy md:text-4xl">{t(title, locale)}</h1>
        {description ? <p className="mt-3 text-lg text-ink-muted">{t(description, locale)}</p> : null}
      </header>
      <div id="page-content" className="max-w-4xl">
        {children}
      </div>
    </div>
  );
}