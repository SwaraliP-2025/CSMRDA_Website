import fs from 'fs';
import path from 'path';

const root = path.join(process.cwd(), 'src', 'app', '[locale]');

const legalSlugs = ['accessibility', 'privacy', 'disclaimer', 'terms', 'copyright', 'hyperlinking'];
const aboutSlugs = ['vision', 'jurisdiction', 'authority', 'leadership', 'organogram', 'officers'];

function w(rel, content) {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
}

const pageHeader = `import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
`;

w(
  'services/page.tsx',
  pageHeader +
    `import { PageShell } from '@/components/layout/PageShell';
import { services } from '@/data/services';
import { t } from '@/data/types';
import { Link } from '@/i18n/navigation';
import { siteMeta } from '@/data/site';

export default function ServicesPage({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  return (
    <PageShell
      locale={locale}
      title={{ mr: 'सेवा', en: 'Services' }}
      description={{ mr: 'प्राधिकरणाच्या सर्व सेवा', en: 'All authority services' }}
      crumbs={[{ label: { mr: 'मुख्यपृष्ठ', en: 'Home' }, href: '/' }, { label: { mr: 'सेवा', en: 'Services' } }]}
      lastUpdated={siteMeta.lastUpdated}
      listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {services.map((s) => (
          <li key={s.slug}>
            <Link href={\`/services/\${s.slug}\`} className="block rounded-card border border-border p-5 hover:border-saffron">
              <h2 className="font-semibold text-navy">{t(s.title, locale)}</h2>
              <p className="mt-2 text-sm text-ink-muted">{t(s.summary, locale)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
`
);

w(
  'services/[slug]/page.tsx',
  pageHeader +
    `import { notFound } from 'next/navigation';
import { ServiceDetail } from '@/components/templates/ServiceDetail';
import { getServiceBySlug, services } from '@/data/services';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default function ServicePage({ params }: { params: { locale: Locale; slug: string } }) {
  setRequestLocale(params.locale);
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();
  return <ServiceDetail locale={params.locale} service={service} />;
}
`
);

w(
  'departments/page.tsx',
  pageHeader +
    `import { PageShell } from '@/components/layout/PageShell';
import { departments } from '@/data/departments';
import { t } from '@/data/types';
import { Link } from '@/i18n/navigation';
import { siteMeta } from '@/data/site';

export default function DepartmentsPage({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  return (
    <PageShell
      locale={locale}
      title={{ mr: 'विभाग', en: 'Departments' }}
      crumbs={[{ label: { mr: 'मुख्यपृष्ठ', en: 'Home' }, href: '/' }, { label: { mr: 'विभाग', en: 'Departments' } }]}
      lastUpdated={siteMeta.lastUpdated}
      listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}
    >
      <ul className="grid gap-4 md:grid-cols-2">
        {departments.map((d) => (
          <li key={d.slug}>
            <Link href={\`/departments/\${d.slug}\`} className="block rounded-card border border-border p-5 hover:border-saffron">
              <h2 className="font-semibold">{t(d.title, locale)}</h2>
              <p className="mt-2 text-sm text-ink-muted">{t(d.overview, locale)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
`
);

w(
  'departments/[slug]/page.tsx',
  pageHeader +
    `import { notFound } from 'next/navigation';
import { DepartmentDetail } from '@/components/templates/DepartmentDetail';
import { departments, getDepartmentBySlug } from '@/data/departments';

export function generateStaticParams() {
  return departments.map((d) => ({ slug: d.slug }));
}

export default function DepartmentPage({ params }: { params: { locale: Locale; slug: string } }) {
  setRequestLocale(params.locale);
  const department = getDepartmentBySlug(params.slug);
  if (!department) notFound();
  return <DepartmentDetail locale={params.locale} department={department} />;
}
`
);

for (const slug of legalSlugs) {
  w(
    `${slug}/page.tsx`,
    pageHeader +
      `import { LegalView } from '@/components/templates/LegalView';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  return <LegalView locale={params.locale} slug="${slug}" />;
}
`
  );
}

w(
  'about/page.tsx',
  pageHeader +
    `import { AboutOverview } from '@/components/templates/AboutSections';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  return <AboutOverview locale={params.locale} section="overview" />;
}
`
);

for (const slug of aboutSlugs) {
  w(
    `about/${slug}/page.tsx`,
    pageHeader +
      `import { AboutOverview } from '@/components/templates/AboutSections';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  return <AboutOverview locale={params.locale} section="${slug}" />;
}
`
  );
}

w(
  'development-plan/page.tsx',
  pageHeader +
    `import { PageShell } from '@/components/layout/PageShell';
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
`
);

w(
  'development-plan/villages/page.tsx',
  pageHeader +
    `import { VillageSelector } from '@/components/development/VillageSelector';
import { PageShell } from '@/components/layout/PageShell';
import { siteMeta } from '@/data/site';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  return (
    <PageShell locale={locale} title={{ mr: 'गावनिहाय माहिती', en: 'Village-wise information' }} crumbs={[{ label: { mr: 'मुख्य', en: 'Home' }, href: '/' }, { label: { mr: 'विकास आराखडा', en: 'DP' }, href: '/development-plan' }, { label: { mr: 'गाव', en: 'Villages' } }]} lastUpdated={siteMeta.lastUpdated} listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}>
      <VillageSelector locale={locale} />
    </PageShell>
  );
}
`
);

w(
  'publications/page.tsx',
  pageHeader +
    `import { PublicationsClient } from '@/components/publications/PublicationsClient';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  return <PublicationsClient locale={params.locale} />;
}
`
);

w(
  'projects/page.tsx',
  pageHeader +
    `import { PageShell } from '@/components/layout/PageShell';
import { projects } from '@/data/projects';
import { t } from '@/data/types';
import { siteMeta } from '@/data/site';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  return (
    <PageShell locale={locale} title={{ mr: 'प्रकल्प व उपक्रम', en: 'Projects & Activities' }} crumbs={[{ label: { mr: 'मुख्य', en: 'Home' }, href: '/' }, { label: { mr: 'प्रकल्प', en: 'Projects' } }]} lastUpdated={siteMeta.lastUpdated} listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}>
      <ul className="space-y-4">{projects.map((p) => <li key={p.id} className="rounded-card border p-5"><span className="text-xs text-saffron">{p.status}</span><h2 className="font-semibold">{t(p.title, locale)}</h2><p className="text-sm text-ink-muted">{t(p.summary, locale)}</p></li>)}</ul>
    </PageShell>
  );
}
`
);

w(
  'news/page.tsx',
  pageHeader +
    `import { PageShell } from '@/components/layout/PageShell';
import { newsItems } from '@/data/news';
import { t } from '@/data/types';
import { siteMeta } from '@/data/site';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  return (
    <PageShell locale={locale} title={{ mr: 'बातम्या व अपडेट्स', en: 'News & Updates' }} crumbs={[{ label: { mr: 'मुख्य', en: 'Home' }, href: '/' }, { label: { mr: 'बातम्या', en: 'News' } }]} lastUpdated={siteMeta.lastUpdated} listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}>
      <ul className="space-y-4">{newsItems.map((n) => <li key={n.id} className="border-b pb-4"><time className="text-xs text-ink-muted">{n.date}</time><h2 className="font-semibold">{t(n.title, locale)}</h2><p>{t(n.excerpt, locale)}</p></li>)}</ul>
    </PageShell>
  );
}
`
);

w(
  'gallery/page.tsx',
  pageHeader +
    `import { PageShell } from '@/components/layout/PageShell';
import { galleryItems } from '@/data/gallery';
import { t } from '@/data/types';
import { siteMeta } from '@/data/site';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  return (
    <PageShell locale={locale} title={{ mr: 'गॅलरी', en: 'Gallery' }} crumbs={[{ label: { mr: 'मुख्य', en: 'Home' }, href: '/' }, { label: { mr: 'गॅलरी', en: 'Gallery' } }]} lastUpdated={siteMeta.lastUpdated} listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}>
      <ul className="grid gap-6 md:grid-cols-2">{galleryItems.map((g) => <li key={g.id} className="rounded-card border p-4"><motion_skip /></li>)}</ul>
    </PageShell>
  );
}
`.replace(
  '<motion_skip />',
  `<div className="mb-3 flex h-40 items-center justify-center bg-surface">Illustration</div><h2 className="font-semibold">{t(g.title, locale)}</h2><p className="text-sm">{t(g.caption, locale)}</p><p className="mt-2 text-xs text-ink-muted">{t(g.transcript, locale)}</p>`
));

w(
  'contact/page.tsx',
  pageHeader +
    `import { ContactPage } from '@/components/templates/ContactPage';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  return <ContactPage locale={params.locale} />;
}
`
);

w(
  'rti/page.tsx',
  pageHeader +
    `import { PageShell } from '@/components/layout/PageShell';
import { rtiContent } from '@/data/rti';
import { t } from '@/data/types';
import { ExternalLink } from '@/components/layout/ExternalLink';
import { siteMeta } from '@/data/site';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  return (
    <PageShell locale={locale} title={rtiContent.title} description={rtiContent.intro} crumbs={[{ label: { mr: 'मुख्य', en: 'Home' }, href: '/' }, { label: rtiContent.title }]} lastUpdated={siteMeta.lastUpdated} listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}>
      <ExternalLink href={rtiContent.onlineUrl} srExternal="external" className="text-saffron underline">{locale === 'mr' ? 'ऑनलाईन RTI' : 'Online RTI'}</ExternalLink>
      <p className="mt-4 text-ink-muted">{t(rtiContent.rtsNote, locale)}</p>
    </PageShell>
  );
}
`
);

w(
  'citizen-charter/page.tsx',
  pageHeader +
    `import { PageShell } from '@/components/layout/PageShell';
import { citizenCharter } from '@/data/rti';
import { t } from '@/data/types';
import { siteMeta } from '@/data/site';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  return (
    <PageShell locale={locale} title={citizenCharter.title} description={citizenCharter.intro} crumbs={[{ label: { mr: 'मुख्य', en: 'Home' }, href: '/' }, { label: citizenCharter.title }]} lastUpdated={siteMeta.lastUpdated} listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}>
      <table className="w-full border-collapse text-left text-sm"><thead><tr className="border-b bg-surface"><th className="p-3">{locale === 'mr' ? 'सेवा' : 'Service'}</th><th className="p-3">{locale === 'mr' ? 'कालावधी' : 'Timeline'}</th></tr></thead><tbody>{citizenCharter.services.map((s, i) => <tr key={i} className="border-b"><td className="p-3">{t(s.name, locale)}</td><td className="p-3">{t(s.timeline, locale)}</td></tr>)}</tbody></table>
    </PageShell>
  );
}
`
);

w(
  'search/page.tsx',
  pageHeader +
    `import { SearchResults } from '@/components/search/SearchResults';

export default function Page({ params, searchParams }: { params: { locale: Locale }; searchParams: { q?: string; type?: string } }) {
  setRequestLocale(params.locale);
  return <SearchResults locale={params.locale} query={searchParams.q ?? ''} type={(searchParams.type as string) ?? 'all'} />;
}
`
);

w(
  'sitemap/page.tsx',
  pageHeader +
    `import { PageShell } from '@/components/layout/PageShell';
import { primaryNav, secondaryNav, footerPolicyLinks } from '@/data/navigation';
import { t } from '@/data/types';
import { Link } from '@/i18n/navigation';
import { siteMeta } from '@/data/site';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  const all = [...primaryNav, ...secondaryNav, ...footerPolicyLinks];
  return (
    <PageShell locale={locale} title={{ mr: 'साइटमॅप', en: 'Sitemap' }} crumbs={[{ label: { mr: 'मुख्य', en: 'Home' }, href: '/' }, { label: { mr: 'साइटमॅप', en: 'Sitemap' } }]} lastUpdated={siteMeta.lastUpdated} listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}>
      <ul className="columns-1 gap-4 sm:columns-2">{all.flatMap((n) => [n, ...(n.children ?? [])]).map((item) => <li key={item.id} className="mb-2 break-inside-avoid"><Link href={item.href} className="text-saffron underline">{t(item.label, locale)}</Link></li>)}</ul>
    </PageShell>
  );
}
`
);

console.log('Pages written');