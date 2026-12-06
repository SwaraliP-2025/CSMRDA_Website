import { departments } from './departments';
import { legalPages } from './legal';
import { primaryNav, secondaryNav } from './navigation';
import { listVillageProfiles } from './villages';
import { publications } from './publications';
import { services } from './services';
import type { SearchRecord } from './types';
import type { Locale } from './types';

function flattenNav(): SearchRecord[] {
  const records: SearchRecord[] = [];
  const all = [...primaryNav, ...secondaryNav];
  for (const item of all) {
    records.push({
      id: `page-${item.id}`,
      type: 'page',
      title: item.label,
      excerpt: item.label,
      href: item.href,
    });
    item.children?.forEach((child) => {
      records.push({
        id: `page-${child.id}`,
        type: child.href.includes('tender') ? 'tender' : 'page',
        title: child.label,
        excerpt: child.label,
        href: child.href,
      });
    });
  }
  legalPages.forEach((p) => {
    records.push({
      id: `legal-${p.slug}`,
      type: 'page',
      title: p.title,
      excerpt: p.sections[0]?.body ?? p.title,
      href: `/${p.slug}`,
    });
  });
  return records;
}

export function buildSearchIndex(): SearchRecord[] {
  const serviceRecords: SearchRecord[] = services.map((s) => ({
    id: `svc-${s.slug}`,
    type: 'service' as const,
    title: s.title,
    excerpt: s.summary,
    href: `/services/${s.slug}`,
  }));

  const pubRecords: SearchRecord[] = publications.map((p) => ({
    id: `pub-${p.id}`,
    type: p.type === 'tender' ? ('tender' as const) : p.file ? ('document' as const) : ('notice' as const),
    title: p.title,
    excerpt: p.source,
    href: '/publications',
    date: p.date,
  }));

  const deptRecords: SearchRecord[] = departments.map((d) => ({
    id: `dept-${d.slug}`,
    type: 'page' as const,
    title: d.title,
    excerpt: d.overview,
    href: `/departments/${d.slug}`,
  }));

  const villageRecords: SearchRecord[] = listVillageProfiles().map((p) => ({
    id: `village-${p.slug}`,
    type: 'page' as const,
    title: p.name,
    excerpt: {
      mr: `डिजिटल गाव प्रोफाइल · ${p.pinCode} · LGD ${p.lgdCode}`,
      en: `Digital village profile · PIN ${p.pinCode} · LGD ${p.lgdCode}`,
    },
    href: `/villages/${p.slug}`,
  }));

  return [...flattenNav(), ...serviceRecords, ...pubRecords, ...deptRecords, ...villageRecords];
}

export function searchRecords(
  locale: Locale,
  query: string,
  typeFilter?: SearchRecord['type'] | 'all'
): SearchRecord[] {
  const q = query.trim().toLowerCase();
  let results = buildSearchIndex();
  if (typeFilter && typeFilter !== 'all') {
    results = results.filter((r) => r.type === typeFilter);
  }
  if (!q) return results.slice(0, 20);
  return results
    .filter((r) => {
      const title = r.title[locale].toLowerCase();
      const excerpt = r.excerpt[locale].toLowerCase();
      return title.includes(q) || excerpt.includes(q);
    })
    .slice(0, 30);
}