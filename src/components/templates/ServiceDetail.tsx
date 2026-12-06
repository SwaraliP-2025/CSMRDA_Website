'use client';

import { useState } from 'react';
import type { Locale, Service } from '@/data/types';
import { t } from '@/data/types';
import { PageShell } from '@/components/layout/PageShell';
import { AccordionItem, Button, Card, Stepper } from '@/components/ui';
import { FileDownload } from '@/components/layout/FileDownload';
import { ExternalLink } from '@/components/layout/ExternalLink';
import { Link } from '@/i18n/navigation';
import { getServiceBySlug } from '@/data/services';
import { siteMeta } from '@/data/site';

export function ServiceDetail({ locale, service }: { locale: Locale; service: Service }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const listenLabel = locale === 'mr' ? 'ऐका' : 'Listen';

  const toggleCheck = (id: string) => setChecked((c) => ({ ...c, [id]: !c[id] }));

  const printChecklist = () => window.print();

  return (
    <>
      <PageShell
        locale={locale}
        title={service.title}
        description={service.summary}
        crumbs={[
          { label: { mr: 'मुख्यपृष्ठ', en: 'Home' }, href: '/' },
          { label: { mr: 'सेवा', en: 'Services' }, href: '/services' },
          { label: service.title },
        ]}
        lastUpdated={siteMeta.lastUpdated}
        listenLabel={listenLabel}
      >
        <div className="space-y-10 pb-24">
          <Card>
            <h2 className="text-xl font-semibold text-navy">{locale === 'mr' ? 'उद्देश' : 'Purpose'}</h2>
            <p className="mt-2 text-ink-muted">{t(service.purpose, locale)}</p>
          </Card>
          <Card>
            <h2 className="text-xl font-semibold text-navy">{locale === 'mr' ? 'कोण अर्ज करू शकते' : 'Who can apply'}</h2>
            <p className="mt-2 text-ink-muted">{t(service.whoCanApply, locale)}</p>
          </Card>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-navy">{locale === 'mr' ? 'प्रक्रिया' : 'Process'}</h2>
            <Stepper
              steps={service.steps.map((s) => ({ title: t(s.title, locale), description: t(s.description, locale) }))}
              labels={{ step: locale === 'mr' ? 'पायरी' : 'Step', of: locale === 'mr' ? 'पैकी' : 'of' }}
            />
          </section>
          {service.checklist.length > 0 && (
            <Card>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-semibold text-navy">{locale === 'mr' ? 'दस्तऐवज यादी' : 'Document checklist'}</h2>
                <Button type="button" variant="outline" size="sm" onClick={printChecklist}>
                  {locale === 'mr' ? 'छापा' : 'Print'}
                </Button>
              </div>
              <ul className="space-y-2">
                {service.checklist.map((item) => (
                  <li key={item.id}>
                    <label className="flex min-h-[44px] cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={!!checked[item.id]}
                        onChange={() => toggleCheck(item.id)}
                        className="mt-1 h-5 w-5"
                      />
                      <span>
                        {t(item.label, locale)}
                        {item.required ? <span className="text-error"> *</span> : null}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </Card>
          )}
          <Card>
            <h2 className="text-xl font-semibold text-navy">{locale === 'mr' ? 'शुल्क व कालावधी' : 'Fees & timeline'}</h2>
            <p className="mt-2 text-ink-muted">{t(service.feesNote, locale)}</p>
            <p className="mt-2 text-ink-muted">{t(service.timelineNote, locale)}</p>
          </Card>
          {service.forms.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-navy">{locale === 'mr' ? 'फॉर्म' : 'Forms'}</h2>
              {service.forms.map((f, i) => (
                <FileDownload key={i} file={f} locale={locale} externalLabel={locale === 'mr' ? 'बाह्य दुवा' : 'External link'} />
              ))}
            </section>
          )}
          {service.faq.length > 0 && (
            <section>
              <h2 className="mb-2 text-xl font-semibold text-navy">FAQ</h2>
              {service.faq.map((f, i) => (
                <AccordionItem key={i} title={t(f.question, locale)} defaultOpen={i === 0}>
                  {t(f.answer, locale)}
                </AccordionItem>
              ))}
            </section>
          )}
          {service.relatedSlugs.length > 0 && (
            <section>
              <h2 className="mb-3 text-xl font-semibold text-navy">{locale === 'mr' ? 'संबंधित सेवा' : 'Related services'}</h2>
              <ul className="flex flex-wrap gap-2">
                {service.relatedSlugs.map((slug) => {
                  const rel = getServiceBySlug(slug);
                  if (!rel) return null;
                  return (
                    <li key={slug}>
                      <Link href={`/services/${slug}`} className="rounded-card bg-surface px-3 py-2 text-sm underline">
                        {t(rel.title, locale)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>
      </PageShell>
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-border bg-surface-elevated/95 p-4 backdrop-blur">
        <div className="mx-auto flex max-w-content flex-wrap justify-center gap-3">
          <ExternalLink
            href={service.applyUrl}
            srExternal={locale === 'mr' ? 'बाह्य दुवा' : 'External link'}
            className="inline-flex min-h-[44px] items-center rounded-card bg-saffron px-6 font-medium text-white"
          >
            {locale === 'mr' ? 'अर्ज करा' : 'Apply'}
          </ExternalLink>
          <Link
            href={service.trackUrl.startsWith('http') ? '/services/track-application' : service.trackUrl}
            className="inline-flex min-h-[44px] items-center rounded-card border border-navy px-6 font-medium text-navy"
          >
            {locale === 'mr' ? 'ट्रॅक करा' : 'Track'}
          </Link>
        </div>
      </div>
    </>
  );
}