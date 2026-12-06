import type { Locale } from '@/data/types';
import { t } from '@/data/types';
import { PageShell } from '@/components/layout/PageShell';
import { siteMeta } from '@/data/site';
import { labels, pageTitles } from '@/data/page-copy';
import {
  documentCentreItems,
  futurePlanIntro,
  futurePlanPoints,
  officeHours,
  onlineServicesLinks,
} from '@/data/extras';
import { Card } from '@/components/ui';
import { Link } from '@/i18n/navigation';
import { ExternalLink } from '@/components/layout/ExternalLink';
import { FileDownload } from '@/components/layout/FileDownload';

export function FuturePlanPage({ locale }: { locale: Locale }) {
  return (
    <PageShell
      locale={locale}
      title={pageTitles.futurePlan}
      description={futurePlanIntro}
      crumbs={[{ label: labels.home, href: '/' }, { label: pageTitles.futurePlan }]}
      lastUpdated={siteMeta.lastUpdated}
      listenLabel={t(labels.listen, locale)}
    >
      <ul className="list-disc space-y-3 pl-6 text-ink-muted">
        {futurePlanPoints.map((point, i) => (
          <li key={i}>{t(point, locale)}</li>
        ))}
      </ul>
      <p className="mt-8">
        <Link href="/services/building-permission" className="rounded-card bg-saffron px-5 py-2 font-medium text-white">
          {t(pageTitles.buildingPermissionService, locale)}
        </Link>
      </p>
      <p className="mt-4">
        <Link href="/documents" className="text-saffron underline">
          {t(pageTitles.documents, locale)}
        </Link>
      </p>
    </PageShell>
  );
}

export function DocumentCentrePage({ locale }: { locale: Locale }) {
  return (
    <PageShell
      locale={locale}
      title={pageTitles.documents}
      description={{
        mr: 'दस्तऐवज यादी, फॉर्म आणि आराखडा सामग्री एका ठिकाणी',
        en: 'Checklists, forms, and plan documents in one place',
      }}
      crumbs={[{ label: labels.home, href: '/' }, { label: pageTitles.documents }]}
      lastUpdated={siteMeta.lastUpdated}
      listenLabel={t(labels.listen, locale)}
    >
      <ul className="space-y-6">
        {documentCentreItems.map((item, i) => (
          <li key={i}>
            <Card>
              <h2 className="text-lg font-semibold text-navy">
                <Link href={item.href} className="hover:text-saffron">
                  {t(item.title, locale)}
                </Link>
              </h2>
              <p className="mt-2 text-sm text-ink-muted">{t(item.description, locale)}</p>
              {item.file ? (
                <div className="mt-4">
                  <FileDownload file={item.file} locale={locale} externalLabel={t(labels.externalLink, locale)} />
                </div>
              ) : null}
            </Card>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}

export function OnlineServicesPage({ locale }: { locale: Locale }) {
  return (
    <PageShell
      locale={locale}
      title={pageTitles.onlineServices}
      description={{
        mr: 'प्राधिकरणाशी संबंधित ऑनलाईन प्रणाली व शासकीय पोर्टल',
        en: 'Online systems and government portals related to the authority',
      }}
      crumbs={[{ label: labels.home, href: '/' }, { label: pageTitles.onlineServices }]}
      lastUpdated={siteMeta.lastUpdated}
      listenLabel={t(labels.listen, locale)}
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {onlineServicesLinks.map((svc) => (
          <li key={svc.href}>
            <Card>
              <h2 className="font-semibold text-navy">{t(svc.label, locale)}</h2>
              <p className="mt-1 text-sm text-ink-muted">{t(svc.description, locale)}</p>
              <ExternalLink href={svc.href} srExternal={t(labels.externalLink, locale)} className="mt-3 inline-block text-saffron underline">
                {t(pageTitles.openPortal, locale)}
              </ExternalLink>
            </Card>
          </li>
        ))}
      </ul>
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-heritage">{t(pageTitles.officeHours, locale)}</h2>
        <p className="mt-2 text-ink-muted">{t(officeHours, locale)}</p>
      </section>
    </PageShell>
  );
}