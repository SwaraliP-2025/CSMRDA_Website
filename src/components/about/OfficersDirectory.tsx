'use client';

import { useMemo, useState } from 'react';
import type { Locale, Person } from '@/data/types';
import { t } from '@/data/types';
import { labels } from '@/data/page-copy';
import { Card } from '@/components/ui';
import { departments } from '@/data/departments';
import { leadership, officersDirectory } from '@/data/about';

function PersonCard({ person, locale }: { person: Person; locale: Locale }) {
  return (
    <Card>
      <p className="font-semibold text-ink">{t(person.name, locale)}</p>
      <p className="text-ink-muted">{t(person.designation, locale)}</p>
      {person.phone && person.phone !== '—' ? (
        <p className="mt-2 text-sm">
          {t(labels.phone, locale)}: <a href={`tel:${person.phone}`}>{person.phone}</a>
        </p>
      ) : null}
      {person.email && person.email !== '—' ? (
        <p className="text-sm">
          {t(labels.email, locale)}: <a href={`mailto:${person.email}`}>{person.email}</a>
        </p>
      ) : null}
      {person.officeNo && person.officeNo !== '—' ? (
        <p className="text-sm">
          {t(labels.officeNo, locale)}: {person.officeNo}
        </p>
      ) : null}
    </Card>
  );
}

export function OfficersDirectory({ locale }: { locale: Locale }) {
  const [query, setQuery] = useState('');

  const allOfficers: Person[] = useMemo(() => {
    const hods = departments.map((d) => d.hod);
    return [...leadership, ...officersDirectory, ...hods];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allOfficers;
    return allOfficers.filter((p) => {
      const name = t(p.name, locale).toLowerCase();
      const des = t(p.designation, locale).toLowerCase();
      return name.includes(q) || des.includes(q);
    });
  }, [allOfficers, query, locale]);

  return (
    <div>
      <label htmlFor="officer-search" className="block font-medium text-ink">
        {t(labels.searchOfficers, locale)}
      </label>
      <input
        id="officer-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t(labels.searchOfficersPlaceholder, locale)}
        className="mt-2 min-h-[44px] w-full max-w-md rounded-card border border-border px-3"
      />
      <ul className="mt-6 space-y-4">
        {filtered.map((p, i) => (
          <li key={i}>
            <PersonCard person={p} locale={locale} />
          </li>
        ))}
      </ul>
      {filtered.length === 0 ? (
        <p className="mt-4 text-ink-muted">{t(labels.noOfficerMatches, locale)}</p>
      ) : null}
    </div>
  );
}