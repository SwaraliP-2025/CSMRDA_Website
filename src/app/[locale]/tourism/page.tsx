import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { t } from '@/data/types';
import { PageShell } from '@/components/layout/PageShell';
import { tehsils } from '@/data/about';
import { siteMeta } from '@/data/site';
import { tourismHighlights, tourismIntro } from '@/data/tourism';
import { tehsilCountNote } from '@/data/initiatives';
import { Link } from '@/i18n/navigation';
import { Card } from '@/components/ui';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  const listen = locale === 'mr' ? 'ऐका' : 'Listen';

  return (
    <PageShell
      locale={locale}
      title={{ mr: 'पर्यटन व वारसा', en: 'Tourism & heritage' }}
      description={{
        mr: 'महानगर प्रदेशातील पर्यटन, वारसा व नियोजित पायाभूत सुविधा.',
        en: 'Tourism, heritage, and planned infrastructure across the metropolitan region.',
      }}
      crumbs={[
        { label: { mr: 'मुख्य', en: 'Home' }, href: '/' },
        { label: { mr: 'पर्यटन', en: 'Tourism' } },
      ]}
      lastUpdated={siteMeta.lastUpdated}
      listenLabel={listen}
    >
      <p className="text-ink-muted">{t(tourismIntro, locale)}</p>
      <p className="mt-4 rounded-card border border-border bg-surface px-4 py-3 text-sm text-ink-muted">
        {t(tehsilCountNote, locale)}
      </p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tourismHighlights.map((h) => (
          <li key={t(h.title, locale)}>
            <Card>
              <h2 className="font-semibold text-navy">{t(h.title, locale)}</h2>
              <p className="mt-2 text-sm text-ink-muted">{t(h.description, locale)}</p>
            </Card>
          </li>
        ))}
      </ul>

      <section className="mt-10" aria-labelledby="tourism-tehsils">
        <h2 id="tourism-tehsils" className="text-xl font-bold text-navy">
          {locale === 'mr' ? 'आठ तहसील — कार्यक्षेत्र' : 'Eight tehsils — jurisdiction'}
        </h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {tehsils.map((th) => (
            <li key={th.id} className="rounded-card border border-border bg-surface-elevated px-4 py-3 text-sm font-medium text-ink">
              {t(th.name, locale)}
            </li>
          ))}
        </ul>
        <Link href="/about/jurisdiction" className="mt-4 inline-block text-saffron underline">
          {locale === 'mr' ? 'कार्यक्षेत्र तपशील' : 'Jurisdiction details'}
        </Link>
      </section>
    </PageShell>
  );
}