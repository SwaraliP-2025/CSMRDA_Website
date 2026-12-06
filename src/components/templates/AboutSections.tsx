import type { Locale } from '@/data/types';
import { t } from '@/data/types';
import {
  aboutOverview,
  authorityText,
  leadership,
  tehsils,
  visionMission,
} from '@/data/about';
import { PageShell } from '@/components/layout/PageShell';
import { Card } from '@/components/ui';
import { siteMeta } from '@/data/site';
import { labels, pageTitles } from '@/data/page-copy';
import { OrganogramChart } from '@/components/about/OrganogramChart';
import { OfficersDirectory } from '@/components/about/OfficersDirectory';
import { Link } from '@/i18n/navigation';

type Section =
  | 'overview'
  | 'vision'
  | 'jurisdiction'
  | 'authority'
  | 'leadership'
  | 'organogram'
  | 'officers';

const titles: Record<Section, { mr: string; en: string }> = {
  overview: { mr: 'प्राधिकरणाबद्दल', en: 'About CSMRDA' },
  vision: { mr: 'दृष्टी व उद्दिष्टे', en: 'Vision & mission' },
  jurisdiction: { mr: 'कार्यक्षेत्र', en: 'Jurisdiction' },
  authority: { mr: 'प्राधिकरण व समिती', en: 'Authority & committee' },
  leadership: { mr: 'नेतृत्व', en: 'Leadership' },
  organogram: { mr: 'संघटना रचना', en: 'Organogram' },
  officers: { mr: 'अधिकारी निर्देशिका', en: 'Officers directory' },
};

function SectionBody({ locale, section }: { locale: Locale; section: Section }) {
  if (section === 'overview') return <p className="text-ink-muted">{t(aboutOverview, locale)}</p>;
  if (section === 'vision')
    return (
      <>
        <Card className="mb-4">
          <h3 className="font-semibold text-heritage">{t(labels.vision, locale)}</h3>
          <p className="mt-2 text-ink-muted">{t(visionMission.vision, locale)}</p>
        </Card>
        <Card>
          <h3 className="font-semibold text-heritage">{t(labels.mission, locale)}</h3>
          <p className="mt-2 text-ink-muted">{t(visionMission.mission, locale)}</p>
        </Card>
      </>
    );
  if (section === 'jurisdiction')
    return (
      <ul className="space-y-4">
        {tehsils.map((th) => (
          <li key={th.id}>
            <Card>
              <h3 className="font-semibold text-navy">{t(th.name, locale)}</h3>
              {th.villages.length > 0 ? (
                <ul className="mt-2 list-disc pl-5 text-sm text-ink-muted">
                  {th.villages.map((v) => (
                    <li key={v.id}>{t(v.name, locale)}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-ink-muted">{t(labels.villageListTodo, locale)}</p>
              )}
            </Card>
          </li>
        ))}
      </ul>
    );
  if (section === 'authority') return <p className="text-ink-muted">{t(authorityText, locale)}</p>;
  if (section === 'organogram') return <OrganogramChart locale={locale} />;
  if (section === 'leadership')
    return (
      <ul className="space-y-4">
        {leadership.map((p, i) => (
          <li key={i}>
            <Card>
              <p className="font-semibold">{t(p.name, locale)}</p>
              <p className="text-ink-muted">{t(p.designation, locale)}</p>
              {p.phone ? (
                <p className="mt-2 text-sm">
                  {t(labels.phone, locale)}: {p.phone}
                </p>
              ) : null}
              {p.email ? (
                <p className="text-sm">
                  {t(labels.email, locale)}: {p.email}
                </p>
              ) : null}
              {p.officeNo ? (
                <p className="text-sm">
                  {t(labels.officeNo, locale)}: {p.officeNo}
                </p>
              ) : null}
            </Card>
          </li>
        ))}
        <li>
          <Link href="/about/organogram" className="text-saffron underline">
            {t(pageTitles.viewFullOrganogram, locale)}
          </Link>
        </li>
      </ul>
    );
  if (section === 'officers') return <OfficersDirectory locale={locale} />;
  return null;
}

export function AboutOverview({ locale, section }: { locale: Locale; section: Section }) {
  return (
    <PageShell
      locale={locale}
      title={titles[section]}
      crumbs={[
        { label: labels.home, href: '/' },
        { label: labels.about, href: '/about' },
        { label: titles[section] },
      ]}
      lastUpdated={siteMeta.lastUpdated}
      listenLabel={t(labels.listen, locale)}
    >
      <SectionBody locale={locale} section={section} />
    </PageShell>
  );
}