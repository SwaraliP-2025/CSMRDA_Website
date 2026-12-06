import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { PageShell } from '@/components/layout/PageShell';
import { dpDocuments, dpIntro, gisPortal } from '@/data/development-plan';
import { t } from '@/data/types';
import { FileDownload } from '@/components/layout/FileDownload';
import { Link } from '@/i18n/navigation';
import { siteMeta } from '@/data/site';
import { ExternalLink } from '@/components/layout/ExternalLink';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  return (
    <PageShell locale={locale} title={{ mr: 'विकास आराखडा व नकाशे', en: 'Development Plan & Maps' }} description={dpIntro} crumbs={[{ label: { mr: 'मुख्य', en: 'Home' }, href: '/' }, { label: { mr: 'विकास आराखडा', en: 'Development Plan' } }]} lastUpdated={siteMeta.lastUpdated} listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}>
      <section id="documents" className="space-y-3">
        <h2 className="text-xl font-semibold">{locale === 'mr' ? 'दस्तऐवज' : 'Documents'}</h2>
        {dpDocuments.map((f, i) => <FileDownload key={i} file={f} locale={locale} externalLabel="external" />)}
      </section>
      <section id="gis" className="mt-10">
        <h2 className="text-xl font-semibold">{t(gisPortal.title, locale)}</h2>
        <p className="mt-2 text-ink-muted">{t(gisPortal.description, locale)}</p>
        <ExternalLink href={gisPortal.href} srExternal="external" className="mt-4 inline-block text-saffron underline">{locale === 'mr' ? 'पोर्टल उघडा' : 'Open portal'}</ExternalLink>
      </section>
      <Link href="/development-plan/villages" className="mt-6 inline-block underline">{locale === 'mr' ? 'गावनिहाय माहिती' : 'Village-wise info'}</Link>
    </PageShell>
  );
}
