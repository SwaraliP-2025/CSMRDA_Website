import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Locale } from '@/data/types';
import { t } from '@/data/types';
import { PageShell } from '@/components/layout/PageShell';
import { VillageProfileView } from '@/components/villages/VillageProfileView';
import { getVillageBySlug, villageSlugs } from '@/data/villages';
import { siteMeta } from '@/data/site';
import { keyNumbers } from '@/data/site';

export function generateStaticParams() {
  return villageSlugs.flatMap((slug) => [{ slug }]);
}

export default function VillagePage({ params }: { params: { locale: Locale; slug: string } }) {
  setRequestLocale(params.locale);
  const profile = getVillageBySlug(params.slug);
  if (!profile) notFound();

  const locale = params.locale;
  const villagesNote =
    locale === 'mr'
      ? `CSMRDA कार्यक्षेत्रात ३११ गावे (यापैकी एक: ${t(profile.name, locale)})`
      : `CSMRDA jurisdiction covers ${keyNumbers.villages ?? 311} villages (example: ${t(profile.name, locale)})`;

  return (
    <PageShell
      locale={locale}
      title={{
        mr: `डिजिटल गाव प्रोफाइल — ${t(profile.name, 'mr')}`,
        en: `Digital village profile — ${t(profile.name, 'en')}`,
      }}
      description={{
        mr: 'नागरिक व प्रशासकीय दृष्टिकोनातून एकत्रित माहिती.',
        en: 'Integrated information for citizens and administration.',
      }}
      crumbs={[
        { label: { mr: 'मुख्य', en: 'Home' }, href: '/' },
        { label: { mr: 'गाव प्रोफाइल', en: 'Village profiles' }, href: '/development-plan/villages' },
        { label: profile.name },
      ]}
      lastUpdated={siteMeta.lastUpdated}
      listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}
    >
      <p className="mb-6 text-sm text-ink-muted">{villagesNote}</p>
      <VillageProfileView locale={locale} profile={profile} />
    </PageShell>
  );
}