import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { PageShell } from '@/components/layout/PageShell';
import { departments } from '@/data/departments';
import { t } from '@/data/types';
import { Link } from '@/i18n/navigation';
import { siteMeta } from '@/data/site';

export default function DepartmentsPage({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  return (
    <PageShell
      locale={locale}
      title={{ mr: 'विभाग', en: 'Departments' }}
      crumbs={[{ label: { mr: 'मुख्यपृष्ठ', en: 'Home' }, href: '/' }, { label: { mr: 'विभाग', en: 'Departments' } }]}
      lastUpdated={siteMeta.lastUpdated}
      listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}
    >
      <ul className="grid gap-4 md:grid-cols-2">
        {departments.map((d) => (
          <li key={d.slug}>
            <Link href={`/departments/${d.slug}`} className="block rounded-card border border-border p-5 hover:border-saffron">
              <h2 className="font-semibold">{t(d.title, locale)}</h2>
              <p className="mt-2 text-sm text-ink-muted">{t(d.overview, locale)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
