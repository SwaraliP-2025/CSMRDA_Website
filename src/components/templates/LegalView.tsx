import { notFound } from 'next/navigation';
import type { Locale } from '@/data/types';
import { t } from '@/data/types';
import { getLegalPage } from '@/data/legal';
import { PageShell } from '@/components/layout/PageShell';
import { siteMeta } from '@/data/site';

export function LegalView({ locale, slug }: { locale: Locale; slug: string }) {
  const page = getLegalPage(slug);
  if (!page) notFound();
  return (
    <PageShell
      locale={locale}
      title={page.title}
      crumbs={[
        { label: { mr: 'मुख्यपृष्ठ', en: 'Home' }, href: '/' },
        { label: page.title },
      ]}
      lastUpdated={siteMeta.lastUpdated}
      listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}
    >
      {page.sections.map((s, i) => (
        <section key={i} className="mb-8">
          <h2 className="text-xl font-semibold text-navy">{t(s.heading, locale)}</h2>
          <p className="mt-2 text-ink-muted">{t(s.body, locale)}</p>
        </section>
      ))}
    </PageShell>
  );
}