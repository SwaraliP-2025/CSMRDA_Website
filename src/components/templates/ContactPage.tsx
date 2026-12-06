'use client';

import { useState } from 'react';
import type { Locale } from '@/data/types';
import { t } from '@/data/types';
import { faqItems } from '@/data/contact';
import { contactInfo } from '@/data/site';
import { PageShell } from '@/components/layout/PageShell';
import { AccordionItem, Alert, Button } from '@/components/ui';
import { siteMeta } from '@/data/site';
import { ExternalLink } from '@/components/layout/ExternalLink';
import { labels, pageTitles } from '@/data/page-copy';
import { officeHours } from '@/data/extras';
import { Card } from '@/components/ui';
import { Link } from '@/i18n/navigation';

export function ContactPage({ locale }: { locale: Locale }) {
  const [submitted, setSubmitted] = useState(false);
  const [faqQuery, setFaqQuery] = useState('');

  const filteredFaq = faqItems.filter((f) => {
    if (!faqQuery.trim()) return true;
    const q = faqQuery.toLowerCase();
    return t(f.question, locale).toLowerCase().includes(q) || t(f.answer, locale).toLowerCase().includes(q);
  });

  return (
    <PageShell
      locale={locale}
      title={labels.contact}
      crumbs={[{ label: labels.home, href: '/' }, { label: labels.contact }]}
      lastUpdated={siteMeta.lastUpdated}
      listenLabel={t(labels.listen, locale)}
    >
      <Card className="mb-8">
        <h2 className="text-lg font-semibold text-heritage">{t(pageTitles.officeHours, locale)}</h2>
        <p className="mt-2 text-ink-muted">{t(officeHours, locale)}</p>
        <Link href="/online-services" className="mt-3 inline-block text-saffron underline">
          {t(pageTitles.onlineServices, locale)}
        </Link>
      </Card>
      <section className="mb-10 grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold text-heritage">{t(labels.address, locale)}</h2>
          <p className="mt-2">{t(contactInfo.address, locale)}</p>
          <p className="mt-4">
            {t(labels.helpline, locale)}: {contactInfo.helpline}
          </p>
          <p>
            {t(labels.emergency, locale)}: {contactInfo.emergency}
          </p>
          <p>
            {t(labels.email, locale)}: {contactInfo.email}
          </p>
        </div>
        <div className="flex min-h-[200px] items-center justify-center rounded-card border border-dashed border-border bg-surface text-ink-muted" aria-hidden>
          {t(labels.mapPlaceholder, locale)}
        </div>
      </section>

      <section id="grievance" className="mb-10">
        <h2 className="text-xl font-semibold text-heritage">{t(labels.grievance, locale)}</h2>
        <p className="mt-2 text-ink-muted">
          <ExternalLink href="https://aaplesarkar.mahaonline.gov.in" srExternal="external" className="text-saffron underline">
            Aaple Sarkar
          </ExternalLink>
          {' · '}
          <ExternalLink href="https://pgportal.gov.in" srExternal="external" className="text-saffron underline">
            PG Portal
          </ExternalLink>
        </p>
      </section>

      <section id="feedback" className="mb-10">
        <h2 className="text-xl font-semibold text-heritage">{t(labels.feedbackTitle, locale)}</h2>
        {submitted ? (
          <Alert variant="success">
            {locale === 'mr' ? 'धन्यवाद. आपला अभिप्राय मिळाला.' : 'Thank you. Your feedback was received.'}
          </Alert>
        ) : (
          <form
            className="mt-4 max-w-lg space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium">
                {locale === 'mr' ? 'नाव' : 'Name'}
              </label>
              <input id="name" name="name" required className="mt-1 min-h-[44px] w-full rounded-card border border-border px-3" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium">
                Email
              </label>
              <input id="email" name="email" type="email" required className="mt-1 min-h-[44px] w-full rounded-card border border-border px-3" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium">
                {locale === 'mr' ? 'संदेश' : 'Message'}
              </label>
              <textarea id="message" name="message" required rows={4} className="mt-1 w-full rounded-card border border-border px-3 py-2" />
            </div>
            <Button type="submit">{locale === 'mr' ? 'सादर करा' : 'Submit'}</Button>
          </form>
        )}
      </section>

      <section id="faq">
        <h2 className="text-xl font-semibold text-navy">FAQ</h2>
        <label htmlFor="faq-search" className="mt-4 block text-sm font-medium">
          {t(labels.faqSearch, locale)}
        </label>
        <input
          id="faq-search"
          type="search"
          value={faqQuery}
          onChange={(e) => setFaqQuery(e.target.value)}
          className="mt-1 min-h-[44px] w-full max-w-md rounded-card border border-border px-3"
        />
        <div className="mt-4">
          {filteredFaq.map((f) => (
            <AccordionItem key={f.id} title={t(f.question, locale)}>
              {t(f.answer, locale)}
            </AccordionItem>
          ))}
        </div>
      </section>

      <button
        type="button"
        className="fixed bottom-20 right-4 z-20 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-navy px-4 py-2 text-sm text-white shadow-soft"
        aria-label={t(labels.chatbotSoon, locale)}
      >
        {t(labels.helpBtn, locale)}
      </button>
    </PageShell>
  );
}