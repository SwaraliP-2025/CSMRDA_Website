'use client';

import { useState } from 'react';
import type { Locale } from '@/data/types';
import { t } from '@/data/types';
import { tehsils } from '@/data/about';
import { listVillageProfiles } from '@/data/villages';
import { Link } from '@/i18n/navigation';
import { keyNumbers } from '@/data/site';

const profileByVillageId = Object.fromEntries(
  listVillageProfiles().map((p) => [p.slug, p])
);

export function VillageSelector({ locale }: { locale: Locale }) {
  const [tehsilId, setTehsilId] = useState('csn');
  const [villageId, setVillageId] = useState('tisgaon');
  const tehsil = tehsils.find((th) => th.id === tehsilId);
  const profile = profileByVillageId[villageId];

  return (
    <div>
      <p className="mb-6 rounded-card border border-brand-green/30 bg-brand-green/5 px-4 py-3 text-sm text-ink-muted">
        {locale === 'mr'
          ? `प्राधिकरण कार्यक्षेत्रातील एकूण ${keyNumbers.villages} गावे — खालील निवडकप्रणे डिजिटल प्रोफाइल.`
          : `${keyNumbers.villages} villages in the jurisdiction — selective digital profiles below.`}
      </p>
      <label htmlFor="tehsil-select" className="mb-2 block font-medium">
        {locale === 'mr' ? 'तहसील निवडा' : 'Select tehsil'}
      </label>
      <select
        id="tehsil-select"
        value={tehsilId}
        onChange={(e) => {
          setTehsilId(e.target.value);
          setVillageId('');
        }}
        className="min-h-[44px] w-full max-w-md rounded-card border border-border px-3"
      >
        {tehsils.map((th) => (
          <option key={th.id} value={th.id}>
            {t(th.name, locale)}
          </option>
        ))}
      </select>
      <label htmlFor="village-select" className="mb-2 mt-6 block font-medium">
        {locale === 'mr' ? 'गाव निवडा' : 'Select village'}
      </label>
      <select
        id="village-select"
        className="min-h-[44px] w-full max-w-md rounded-card border border-border px-3"
        value={villageId}
        onChange={(e) => setVillageId(e.target.value)}
      >
        <option value="" disabled>
          {locale === 'mr' ? '— निवडा —' : '— Select —'}
        </option>
        {(tehsil?.villages ?? []).map((v) => (
          <option key={v.id} value={v.id}>
            {t(v.name, locale)}
          </option>
        ))}
      </select>
      {profile ? (
        <div className="mt-6">
          <Link
            href={`/villages/${profile.slug}`}
            className="inline-flex min-h-[44px] items-center rounded-card bg-saffron px-6 py-2 font-semibold text-white hover:opacity-95"
          >
            {locale === 'mr'
              ? `${t(profile.name, locale)} — पूर्ण प्रोफाइल पहा`
              : `View full profile — ${t(profile.name, locale)}`}
          </Link>
        </div>
      ) : (
        <p className="mt-6 text-sm text-ink-muted">
          {locale === 'mr'
            ? 'या गावासाठी डिजिटल प्रोफाइल लवकरच जोडली जाईल.'
            : 'Digital profile for this village will be added soon.'}
        </p>
      )}
    </div>
  );
}