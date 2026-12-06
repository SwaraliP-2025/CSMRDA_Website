import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { t } from '@/data/types';
import { PageShell } from '@/components/layout/PageShell';
import { siteMeta } from '@/data/site';
import { illegalConstructionHighlight } from '@/data/initiatives';
import { Link } from '@/i18n/navigation';
import { Card } from '@/components/ui';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  const listen = locale === 'mr' ? 'ऐका' : 'Listen';

  const points =
    locale === 'mr'
      ? [
          'मंजूर विकास आराखडा व बांधकाम परवानगीशिवाय बांधकाम करू नका.',
          'अनधिकृत बांधकाम आणि सार्वजनिक जागेवरील अतिक्रमणावर कायदेशीर कारवाई होऊ शकते.',
          'उल्लंघनाची माहिती किंवा तक्रारीसाठी संबंधित विभागाशी संपर्क साधा.',
          'अद्ययावत सूचना व शासन निर्णय प्रकाशने विभागात पहा.',
        ]
      : [
          'Do not construct without an approved development plan and building permission.',
          'Illegal construction and encroachment on public land may face legal action.',
          'Contact the concerned department to report violations or seek guidance.',
          'See the publications section for current notices and government resolutions.',
        ];

  return (
    <PageShell
      locale={locale}
      title={{ mr: 'अनधिकृत बांधकाम — जनजागृती', en: 'Illegal construction — public awareness' }}
      description={{
        mr: 'नियोजन नियमांचे पालन आणि अनधिकृत बांधकामाविरुद्ध उपाय.',
        en: 'Planning compliance and action against unauthorised construction.',
      }}
      crumbs={[
        { label: { mr: 'मुख्य', en: 'Home' }, href: '/' },
        { label: { mr: 'अनधिकृत बांधकाम', en: 'Illegal construction' } },
      ]}
      lastUpdated={siteMeta.lastUpdated}
      listenLabel={listen}
    >
      <p className="text-lg text-ink">{t(illegalConstructionHighlight, locale)}</p>

      <Card className="mt-8 border-saffron/30 bg-saffron/5">
        <h2 className="font-semibold text-navy">{locale === 'mr' ? 'नागरिकांसाठी मार्गदर्शन' : 'Guidance for citizens'}</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-muted">
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </Card>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/departments/illegal-construction-encroachment" className="rounded-card bg-navy px-5 py-2.5 text-sm font-medium text-white">
          {locale === 'mr' ? 'विभाग पृष्ठ' : 'Department page'}
        </Link>
        <Link href="/services/building-permission" className="rounded-card border border-border px-5 py-2.5 text-sm font-medium text-navy">
          {locale === 'mr' ? 'इमारत परवानगी सेवा' : 'Building permission service'}
        </Link>
        <Link href="/contact#grievance" className="rounded-card border border-border px-5 py-2.5 text-sm font-medium text-navy">
          {locale === 'mr' ? 'तक्रार निवारण' : 'Grievance'}
        </Link>
      </div>
    </PageShell>
  );
}