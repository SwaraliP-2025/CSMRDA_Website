import { Building2, FileCheck, Map, Search, Shield, Layers, Palmtree, ShieldAlert, MapPinned } from 'lucide-react';
import type { Locale } from '@/data/types';
import { t } from '@/data/types';
import { publications } from '@/data/publications';
import { galleryItems } from '@/data/gallery';
import { newsItems } from '@/data/news';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import { contactInfo, dignitaries, flashUpdates, importantLinks, keyNumbers } from '@/data/site';
import { dpIntro, gisPortal } from '@/data/development-plan';
import { FlashTicker } from '@/components/layout/FlashTicker';
import { GlobalSearch } from '@/components/layout/GlobalSearch';
import { Card } from '@/components/ui';
import { Link } from '@/i18n/navigation';
import { HomeNewsTabs, HomeServiceTabs } from './HomeTabs';
import { OnlineServicesStrip } from '@/components/home/OnlineServicesStrip';
import { ExternalLink } from '@/components/layout/ExternalLink';
import { CsmrdaLogo } from '@/components/layout/CsmrdaLogo';
import { gunthewariHighlight, illegalConstructionHighlight, tehsilCountNote } from '@/data/initiatives';
import { tehsils } from '@/data/about';

const quickLinks = [
  { slug: 'building-permission', icon: Building2, extra: null as string | null },
  { slug: 'part-plan-certificate', icon: FileCheck, extra: null },
  { slug: 'zone-certificate', icon: Shield, extra: null },
  { slug: 'gunthewari', icon: Layers, extra: null },
  { slug: null, icon: Map, extra: '/development-plan' },
  { slug: 'track-application', icon: Search, extra: null },
];

export function HomeContent({ locale }: { locale: Locale }) {
  const notices = publications.filter((p) => p.type === 'notice').map((p) => ({ id: p.id, title: p.title, date: p.date }));
  const tenders = publications.filter((p) => p.type === 'tender').map((p) => ({ id: p.id, title: p.title, date: p.date }));
  const news = newsItems.map((n) => ({ id: n.id, title: n.title, date: n.date }));

  return (
    <>
      <FlashTicker items={flashUpdates} locale={locale} />
      <HeroBlock locale={locale} />
      <RegionalPriorities locale={locale} />
      <DignitariesBlock locale={locale} />
      <HomeServiceTabs locale={locale} services={services} />
      <OnlineServicesStrip locale={locale} />
      <DpTeaser locale={locale} />
      <HomeNewsTabs locale={locale} news={news} notices={notices} tenders={tenders} />
      <KeyNumbersBlock locale={locale} />
      <ProjectsBlock locale={locale} />
      <GalleryBlock locale={locale} />
      <VerifiedStrip locale={locale} />
    </>
  );
}

function HeroBlock({ locale }: { locale: Locale }) {
  return (
    <section className="relative overflow-hidden bg-navy bg-map-lines pb-20 pt-12 text-white md:pb-28 md:pt-16">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy via-navy to-brand-green/25"
        aria-hidden
      />
      <div className="relative mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <CsmrdaLogo locale={locale} size="hero" className="mb-8" priority />
        <h1 className="max-w-3xl font-devanagari text-3xl font-bold leading-tight md:text-5xl">
          {locale === 'mr'
            ? 'योजनाबद्ध विकास. पारदर्शक सेवा.'
            : 'Planned development. Transparent services.'}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/85">
          {locale === 'mr'
            ? 'Chhatrapati Sambhajinagar Metropolitan Region Development Authority'
            : 'छत्रपती संभाजीनगर महानगर प्रदेश विकास प्राधिकरण'}
        </p>
        <div className="mt-8 max-w-2xl lg:hidden [&_input]:text-ink">
          <GlobalSearch />
        </div>
        <p className="mt-6 hidden max-w-2xl text-sm text-white/75 lg:block">
          {locale === 'mr'
            ? 'शोध व मुख्य मेनू वरच्या पट्टीत उपलब्ध आहे.'
            : 'Search and main menu are available in the top bar.'}
        </p>
      </div>
      <ul className="relative mx-auto -mb-10 mt-10 grid max-w-content grid-cols-1 gap-3 px-4 sm:grid-cols-2 lg:grid-cols-3 sm:px-6 lg:px-8">
        {quickLinks.map((q, i) => {
          const svc = q.slug ? services.find((s) => s.slug === q.slug) : null;
          const href = q.extra ?? (q.slug ? `/services/${q.slug}` : '/');
          const label =
            q.extra === '/development-plan'
              ? locale === 'mr'
                ? 'विकास आराखडा व नकाशे'
                : 'Development Plan & Maps'
              : svc
                ? t(svc.title, locale)
                : '';
          const Icon = q.icon;
          return (
            <li key={i}>
              <Link
                href={href}
                className="flex min-h-[44px] items-center gap-3 rounded-card border border-white/20 bg-surface-elevated px-4 py-3 text-ink shadow-soft hover:border-saffron"
              >
                <Icon className="h-6 w-6 text-saffron" aria-hidden />
                <span className="text-sm font-semibold">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function RegionalPriorities({ locale }: { locale: Locale }) {
  const cards = [
    {
      href: '/tourism',
      icon: Palmtree,
      title: locale === 'mr' ? 'पर्यटन व वारसा' : 'Tourism & heritage',
      body: locale === 'mr' ? 'अजिंठा-वेरुळ, पैठण व महानगर प्रदेशातील पर्यटन सर्किट.' : 'Ajanta-Ellora, Paithan, and tourism circuits across the region.',
      accent: 'border-brand-green bg-brand-green/5',
    },
    {
      href: '/services/gunthewari',
      icon: Layers,
      title: locale === 'mr' ? 'गुंठेवारी नियमितीकरण' : 'Gunthewari regularisation',
      body: t(gunthewariHighlight, locale),
      accent: 'border-saffron bg-saffron/5',
    },
    {
      href: '/initiatives/illegal-construction',
      icon: ShieldAlert,
      title: locale === 'mr' ? 'अनधिकृत बांधकाम' : 'Illegal construction',
      body: t(illegalConstructionHighlight, locale),
      accent: 'border-heritage bg-heritage/5',
    },
    {
      href: '/about/jurisdiction',
      icon: MapPinned,
      title: locale === 'mr' ? 'आठ तहसील' : 'Eight tehsils',
      body: `${t(tehsilCountNote, locale)} ${tehsils.map((th) => t(th.name, locale)).join(locale === 'mr' ? ', ' : ', ')}`,
      accent: 'border-navy/20 bg-navy/5',
    },
  ];

  return (
    <section className="section-wrap -mt-2 md:-mt-4" aria-labelledby="regional-priorities">
      <h2 id="regional-priorities" className="sr-only">
        {locale === 'mr' ? 'प्रादेशिक प्राधान्ये' : 'Regional priorities'}
      </h2>
      <ul className="grid gap-4 md:grid-cols-2">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <li key={c.href}>
              <Link
                href={c.href}
                className={`flex h-full min-h-[44px] flex-col rounded-card border p-5 shadow-card transition hover:shadow-soft ${c.accent}`}
              >
                <span className="mb-3 flex items-center gap-2 font-bold text-navy">
                  <Icon className="h-6 w-6 shrink-0 text-saffron" aria-hidden />
                  {c.title}
                </span>
                <span className="text-sm leading-relaxed text-ink-muted line-clamp-4">{c.body}</span>
                <span className="mt-3 text-sm font-semibold text-saffron">
                  {locale === 'mr' ? 'अधिक वाचा →' : 'Read more →'}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function DignitariesBlock({ locale }: { locale: Locale }) {
  return (
    <section className="section-wrap mt-14 md:mt-20" aria-labelledby="dignitaries">
      <h2 id="dignitaries" className="mb-6 text-xl font-bold text-heritage">
        {locale === 'mr' ? 'मान्यवर' : 'Dignitaries'}
      </h2>
      <ul className="flex flex-col gap-4 md:flex-row md:overflow-x-auto md:pb-2">
        {dignitaries.map((d, i) => (
          <li key={i} className="min-w-[200px] flex-1 rounded-card border border-border bg-surface-elevated p-4 shadow-card">
            <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-navy/10 text-sm text-navy">{locale === 'mr' ? 'छाया' : 'Photo'}</div>
            <p className="text-xs text-saffron">{t(d.role, locale)}</p>
            <p className="font-semibold text-ink">{t(d.name, locale)}</p>
            <p className="text-sm text-ink-muted">{t(d.designation, locale)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function DpTeaser({ locale }: { locale: Locale }) {
  return (
    <section className="section-wrap">
      <Card className="grid gap-6 bg-gradient-to-br from-surface to-surface-elevated md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-navy">{locale === 'mr' ? 'विकास आराखडा व GIS' : 'Development Plan & GIS'}</h2>
          <p className="mt-3 text-ink-muted">{t(dpIntro, locale)}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/development-plan" className="rounded-card bg-saffron px-5 py-2 font-medium text-white">
              {locale === 'mr' ? 'आराखडा पहा' : 'View plan'}
            </Link>
            <Link href="/development-plan#gis" className="rounded-card border border-border px-5 py-2 font-medium text-navy">
              {t(gisPortal.title, locale)}
            </Link>
          </div>
        </div>
        <div className="flex min-h-[200px] items-center justify-center rounded-card border border-dashed border-border bg-surface" aria-hidden>
          <span className="text-ink-muted">{locale === 'mr' ? 'नकाशा चित्रण' : 'Map illustration'}</span>
        </div>
      </Card>
    </section>
  );
}

function KeyNumbersBlock({ locale }: { locale: Locale }) {
  const area = keyNumbers.areaSqKm ?? (locale === 'mr' ? '— (सत्यापित करा)' : '— (verify)');
  const villages = keyNumbers.villages ?? (locale === 'mr' ? '— (सत्यापित करा)' : '— (verify)');
  const stats = [
    { label: locale === 'mr' ? 'क्षेत्रफळ (च. कि. मी.)' : 'Area (sq km)', value: String(area) },
    { label: locale === 'mr' ? 'तहसील' : 'Tehsils', value: String(keyNumbers.tehsils) },
    { label: locale === 'mr' ? 'गावे' : 'Villages', value: String(villages) },
  ];
  return (
    <section className="section-wrap bg-navy text-white">
      <h2 className="mb-8 text-center text-2xl font-bold">{locale === 'mr' ? 'महत्त्वाचे आकडे' : 'Key numbers'}</h2>
      <ul className="grid gap-6 sm:grid-cols-3">
        {stats.map((s) => (
          <li key={s.label} className="text-center">
            <p className={`text-4xl font-bold ${stats.indexOf(s) % 2 === 0 ? 'text-saffron' : 'text-brand-green'}`}>{s.value}</p>
            <p className="mt-2 text-white/90">{s.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProjectsBlock({ locale }: { locale: Locale }) {
  const statusLabel = (s: string) =>
    s === 'ongoing' ? (locale === 'mr' ? 'प्रगतीपथावर' : 'Ongoing') : s === 'planned' ? (locale === 'mr' ? 'नियोजित' : 'Planned') : locale === 'mr' ? 'पूर्ण' : 'Completed';
  return (
    <section className="section-wrap" aria-labelledby="projects-home">
      <h2 id="projects-home" className="mb-6 text-2xl font-bold text-navy">
        {locale === 'mr' ? 'सुरू प्रकल्प' : 'Ongoing projects'}
      </h2>
      <ul className="flex gap-4 overflow-x-auto pb-2">
        {projects.map((p) => (
          <li key={p.id} className="min-w-[280px] rounded-card border border-border bg-surface-elevated p-5 shadow-card">
            <span className="rounded-full bg-saffron/15 px-2 py-0.5 text-xs font-medium text-saffron">{statusLabel(p.status)}</span>
            <h3 className="mt-2 font-semibold text-ink">{t(p.title, locale)}</h3>
            <p className="mt-1 text-sm text-ink-muted line-clamp-2">{t(p.summary, locale)}</p>
          </li>
        ))}
      </ul>
      <Link href="/projects" className="mt-4 inline-block text-saffron underline">
        {locale === 'mr' ? 'सर्व प्रकल्प' : 'All projects'}
      </Link>
    </section>
  );
}

function GalleryBlock({ locale }: { locale: Locale }) {
  return (
    <section className="section-wrap bg-surface">
      <h2 className="mb-6 text-2xl font-bold text-navy">{locale === 'mr' ? 'गॅलरी' : 'Gallery'}</h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {galleryItems.map((g) => (
          <li key={g.id} className="rounded-card border border-border bg-surface-elevated p-4">
            <div className="mb-3 flex h-40 items-center justify-center rounded-card bg-navy/5 text-ink-muted">{locale === 'mr' ? 'चित्रण' : 'Illustration'}</div>
            <p className="font-medium">{t(g.title, locale)}</p>
            <p className="text-sm text-ink-muted">{t(g.caption, locale)}</p>
          </li>
        ))}
      </ul>
      <Link href="/gallery" className="mt-4 inline-block text-saffron underline">
        {locale === 'mr' ? 'पूर्ण गॅलरी' : 'Full gallery'}
      </Link>
    </section>
  );
}

function VerifiedStrip({ locale }: { locale: Locale }) {
  return (
    <section className="border-t border-border bg-surface-elevated py-8">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <h2 className="mb-4 text-lg font-bold text-navy">{locale === 'mr' ? 'सत्यापित माहिती' : 'Verified information'}</h2>
        <p className="mb-4 text-sm text-ink-muted">
          {locale === 'mr' ? 'हेल्पलाइन:' : 'Helpline:'} {contactInfo.helpline} · {contactInfo.email}
        </p>
        <ul className="flex flex-wrap gap-4 text-sm">
          {importantLinks.slice(0, 4).map((l) => (
            <li key={l.href}>
              <ExternalLink href={l.href} srExternal={locale === 'mr' ? 'बाह्य दुवा' : 'External link'} className="text-saffron underline">
                {t(l.label, locale)}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}