import type { Department, Locale } from '@/data/types';
import { t } from '@/data/types';
import { PageShell } from '@/components/layout/PageShell';
import { Card, EmptyState } from '@/components/ui';
import { FileDownload } from '@/components/layout/FileDownload';
import { getServiceBySlug } from '@/data/services';
import { Link } from '@/i18n/navigation';
import { siteMeta } from '@/data/site';
import { labels, pageTitles } from '@/data/page-copy';

export function DepartmentDetail({ locale, department }: { locale: Locale; department: Department }) {
  return (
    <PageShell
      locale={locale}
      title={department.title}
      description={department.overview}
      crumbs={[
        { label: labels.home, href: '/' },
        { label: labels.departments, href: '/departments' },
        { label: department.title },
      ]}
      lastUpdated={siteMeta.lastUpdated}
      listenLabel={t(labels.listen, locale)}
    >
      <h2 className="text-xl font-semibold text-heritage">{t(labels.deptFunctions, locale)}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 text-ink-muted">
        {department.functions.map((fn, i) => (
          <li key={i}>{t(fn, locale)}</li>
        ))}
      </ul>

      <Card className="mt-8">
        <h2 className="text-lg font-semibold text-heritage">{t(labels.deptHod, locale)}</h2>
        <p className="mt-2 font-medium text-ink">{t(department.hod.name, locale)}</p>
        <p className="text-ink-muted">{t(department.hod.designation, locale)}</p>
        {department.hod.phone ? (
          <p className="mt-2 text-sm">
            {t(labels.phone, locale)}: {department.hod.phone}
          </p>
        ) : null}
        {department.hod.email ? (
          <p className="text-sm">
            {t(labels.email, locale)}: {department.hod.email}
          </p>
        ) : null}
      </Card>

      <Card className="mt-8">
        <p className="text-ink-muted">{t(labels.deptOrganogramNote, locale)}</p>
        <Link href="/about/organogram" className="mt-3 inline-block font-medium text-saffron underline">
          {t(pageTitles.viewFullOrganogram, locale)}
        </Link>
      </Card>

      {department.servicesHandled.length > 0 ? (
        <section className="mt-8">
          <h2 className="text-xl font-semibold text-heritage">{t(labels.deptServices, locale)}</h2>
          <ul className="mt-3 space-y-2">
            {department.servicesHandled.map((slug) => {
              const svc = getServiceBySlug(slug);
              if (!svc) return null;
              return (
                <li key={slug}>
                  <Link href={`/services/${slug}`} className="text-saffron underline">
                    {t(svc.title, locale)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-heritage">{t(labels.deptUpdates, locale)}</h2>
        {department.updates.length === 0 ? (
          <EmptyState
            title={locale === 'mr' ? 'अद्यतने उपलब्ध नाहीत' : 'No updates yet'}
            description={
              locale === 'mr'
                ? 'नवीन सूचना प्रकाशित झाल्यावर येथे दर्शविल्या जातील.'
                : 'New notices will appear here when published.'
            }
          />
        ) : null}
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-heritage">{t(labels.deptDocuments, locale)}</h2>
        {department.documents.length === 0 ? (
          <EmptyState title={locale === 'mr' ? 'दस्तऐवज नाहीत' : 'No documents'} />
        ) : (
          <div className="mt-3 space-y-3">
            {department.documents.map((f, i) => (
              <FileDownload key={i} file={f} locale={locale} externalLabel={t(labels.externalLink, locale)} />
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
}