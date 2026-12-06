'use client';

import { useState } from 'react';
import type { Locale } from '@/data/types';
import { t } from '@/data/types';
import type { VillageField, VillageProfile } from '@/data/villages/types';
import { Link } from '@/i18n/navigation';
import { Card } from '@/components/ui';
import { cn } from '@/lib/cn';

function FieldValue({ field, locale }: { field: VillageField; locale: Locale }) {
  const inProgress = locale === 'mr' ? 'प्रगतीत' : 'In progress';
  const notAvailable = locale === 'mr' ? 'नाही' : 'No';
  if (field.status === 'in_progress') {
    return <span className="text-ink-muted italic">{inProgress}</span>;
  }
  if (field.status === 'no') {
    return <span className="text-heritage">{notAvailable}</span>;
  }
  if (field.value) {
    return <span className="font-medium text-ink">{t(field.value, locale)}</span>;
  }
  return <span className="text-ink-muted">—</span>;
}

export function VillageProfileView({ locale, profile }: { locale: Locale; profile: VillageProfile }) {
  const [activeSection, setActiveSection] = useState(profile.sections[0]?.id ?? '');

  return (
    <div className="space-y-10">
      <div className="rounded-card border border-border bg-gradient-to-br from-navy/5 to-brand-green/10 p-6 md:p-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-saffron">
          {t(profile.district, locale)} · {t(profile.name, locale)}
        </p>
        <h2 className="mt-1 text-2xl font-bold text-navy md:text-3xl">
          {t(profile.name, locale)} · {t(profile.district, locale)}
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          {locale === 'mr' ? 'जनगणना / एलजीडी कोड:' : 'Census / LGD code:'}{' '}
          <span className="font-mono text-ink">{profile.lgdCode}</span>
        </p>
        <p className="mt-1 text-xs text-ink-muted">{t(profile.publicSiteHint, locale)}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label={locale === 'mr' ? 'क्षेत्र (सीमा)' : 'Boundary area'}
          value={`${profile.boundary.areaKm2} km²`}
          sub={locale === 'mr' ? `घेर ${profile.boundary.perimeterKm} km` : `Perimeter ${profile.boundary.perimeterKm} km`}
        />
        <KpiCard label={locale === 'mr' ? 'लोकसंख्या' : 'Population'} value="12,789" sub={`${profile.censusVillageCode} census`} />
        <KpiCard label={locale === 'mr' ? 'लेआउट / प्लॉट' : 'Layouts / plots'} value={`${profile.planningKpis.layouts} / ${profile.planningKpis.openPlots}`} sub={locale === 'mr' ? 'अनधिकृत: 3' : 'Unauthorized: 3'} />
        <KpiCard
          label={locale === 'mr' ? 'गुंठेवारी' : 'Gunthewari'}
          value={`${profile.planningKpis.gunthewari.done}+${profile.planningKpis.gunthewari.inProcess}+${profile.planningKpis.gunthewari.applied}`}
          sub={locale === 'mr' ? 'पूर्ण / प्रक्रियेत / अर्ज' : 'Done / in process / applied'}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-bold text-navy">{locale === 'mr' ? 'नकाशा सारांश' : 'Map layers (summary)'}</h3>
          <ul className="mt-4 space-y-3">
            {profile.mapLayers.map((layer) => (
              <li key={t(layer.label, locale)} className="flex flex-col gap-1 border-b border-border pb-3 last:border-0 sm:flex-row sm:justify-between">
                <span className="text-sm font-medium text-ink-muted">{t(layer.label, locale)}</span>
                <span className="text-sm font-semibold text-ink">{t(layer.summary, locale)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex min-h-[200px] items-center justify-center rounded-card border border-dashed border-border bg-surface text-sm text-ink-muted">
            {locale === 'mr' ? 'GIS नकाशा — प्रगतीत जोडला जाईल' : 'GIS map embed — to be connected'}
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <h3 className="font-bold text-navy">{locale === 'mr' ? 'ग्रामपंचायत' : 'Gram Panchayat'}</h3>
            <dl className="mt-3 space-y-2 text-sm">
              <div>
                <dt className="text-ink-muted">{locale === 'mr' ? 'सरपंच' : 'Sarpanch'}</dt>
                <dd className="font-medium">{t(profile.governance.sarpanch, locale)}</dd>
              </div>
              <div>
                <dt className="text-ink-muted">{locale === 'mr' ? 'सचिव / ग्रामसेवक' : 'Secretary / Gram Sevak'}</dt>
                <dd className="font-medium">{t(profile.governance.secretary, locale)}</dd>
              </div>
            </dl>
          </Card>

          <Card>
            <h3 className="font-bold text-navy">{locale === 'mr' ? 'प्रशासकीय संपर्क' : 'Administrative contacts'}</h3>
            <ul className="mt-3 space-y-3 text-sm">
              {profile.adminContacts.map((c) => (
                <li key={t(c.role, locale)} className="border-b border-border pb-2 last:border-0">
                  <p className="font-semibold text-ink">{t(c.role, locale)}</p>
                  {c.name ? <p>{t(c.name, locale)}</p> : null}
                  {c.note ? <p className="text-ink-muted">{t(c.note, locale)}</p> : null}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <Card>
        <h3 className="font-bold text-navy">{locale === 'mr' ? 'नागरिकांसाठी दुवे' : 'Citizen services'}</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {profile.citizenLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium text-navy hover:border-saffron">
                {t(link.label, locale)}
              </Link>
            </li>
          ))}
        </ul>
      </Card>

      <div className="sticky top-[var(--site-chrome-height,7rem)] z-30 -mx-4 overflow-x-auto border-y border-border bg-surface-elevated px-4 py-2 sm:mx-0 sm:rounded-card sm:border">
        <ul className="flex min-w-max gap-1">
          {profile.sections.map((sec) => (
            <li key={sec.id}>
              <a
                href={`#village-${sec.id}`}
                onClick={() => setActiveSection(sec.id)}
                className={cn(
                  'inline-flex min-h-[40px] items-center rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap',
                  activeSection === sec.id ? 'bg-navy text-white' : 'text-navy hover:bg-surface'
                )}
              >
                {t(sec.title, locale)}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {profile.sections.map((sec) => (
        <section key={sec.id} id={`village-${sec.id}`} className="scroll-mt-40">
          <Card>
            <h3 className="text-xl font-bold text-navy">{t(sec.title, locale)}</h3>
            <dl className="mt-4 divide-y divide-border">
              {sec.fields.map((field) => (
                <div key={t(field.label, locale)} className="grid gap-1 py-3 sm:grid-cols-2 sm:gap-4">
                  <dt className="text-sm text-ink-muted">{t(field.label, locale)}</dt>
                  <dd className="text-sm">
                    <FieldValue field={field} locale={locale} />
                  </dd>
                </div>
              ))}
            </dl>
          </Card>
        </section>
      ))}

      <p className="text-center text-xs text-ink-muted">
        {locale === 'mr'
          ? '३११ गावांसाठी या स्वरूपात प्रोफाइल वाढविल्या जातील. अंशतः माहिती प्रगतीत आहे — सत्यापित करा.'
          : 'Profiles for all 311 villages will follow this template. Some fields are in progress — verify with official sources.'}
      </p>
    </div>
  );
}

function KpiCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-card border border-border bg-surface-elevated p-4 shadow-card">
      <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{label}</p>
      <p className="mt-1 text-2xl font-bold text-saffron">{value}</p>
      <p className="mt-1 text-xs text-ink-muted">{sub}</p>
    </div>
  );
}