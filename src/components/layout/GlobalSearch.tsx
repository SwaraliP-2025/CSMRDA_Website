'use client';

import { Mic, Search } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import { useCallback, useMemo, useState } from 'react';
import type { Locale } from '@/data/types';
import { t as tt } from '@/data/types';
import { searchRecords } from '@/data/search-index';
import { Link } from '@/i18n/navigation';

const filters = [
  { id: 'all', mr: 'सर्व', en: 'All' },
  { id: 'service', mr: 'सेवा', en: 'Service' },
  { id: 'notice', mr: 'सूचना', en: 'Notice' },
  { id: 'document', mr: 'दस्तऐवज', en: 'Document' },
  { id: 'tender', mr: 'निविदा', en: 'Tender' },
  { id: 'page', mr: 'पृष्ठ', en: 'Page' },
] as const;

export function GlobalSearch({ compact }: { compact?: boolean }) {
  const t = useTranslations('common');
  const locale = useLocale() as Locale;
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<(typeof filters)[number]['id']>('all');
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchRecords(locale, query, filter === 'all' ? 'all' : filter);
  }, [locale, query, filter]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(query)}&type=${filter}`);
    setOpen(false);
  };

  const startVoice = useCallback(() => {
    if (typeof window === 'undefined') return;
    const w = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        start: () => void;
        onresult: (ev: { results: { [i: number]: { [j: number]: { transcript: string } } } }) => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        start: () => void;
        onresult: (ev: { results: { [i: number]: { [j: number]: { transcript: string } } } }) => void;
      };
    };
    const SR = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = locale === 'mr' ? 'mr-IN' : 'en-IN';
    rec.onresult = (ev) => {
      const text = ev.results[0]?.[0]?.transcript;
      if (text) setQuery(text);
    };
    rec.start();
  }, [locale]);

  return (
    <div className={compact ? 'w-full max-w-xl' : 'relative w-full max-w-2xl'}>
      <form onSubmit={onSubmit} role="search" className="relative">
        <label htmlFor="global-search" className="sr-only">
          {t('search')}
        </label>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" aria-hidden />
        <input
          id="global-search"
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder={t('searchPlaceholder')}
          className="min-h-[44px] w-full rounded-card border border-border bg-surface-elevated py-2 pl-10 pr-24 text-ink shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron"
          autoComplete="off"
        />
        <div className="absolute right-2 top-1/2 flex -translate-y-1/2 gap-1">
          <button
            type="button"
            onClick={startVoice}
            className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded hover:bg-surface"
            aria-label={t('voiceSearch')}
          >
            <Mic className="h-4 w-4" aria-hidden />
          </button>
          <button type="submit" className="rounded bg-saffron px-3 py-1 text-sm font-medium text-white">
            {t('search')}
          </button>
        </div>
      </form>
      <div className="mt-2 flex flex-wrap gap-1">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`rounded-full px-3 py-1 text-xs ${filter === f.id ? 'bg-navy text-white' : 'bg-surface text-ink-muted'}`}
            onClick={() => setFilter(f.id)}
          >
            {f[locale]}
          </button>
        ))}
      </div>
      {open && query && (
        <div
          className="absolute z-50 mt-2 max-h-72 w-full overflow-auto rounded-card border border-border bg-surface-elevated shadow-soft"
          role="listbox"
        >
          {results.length === 0 ? (
            <p className="px-4 py-6 text-ink-muted">
              {t('noResults')} — {locale === 'mr' ? 'इतर कीवर्ड वापरून पहा किंवा साइटमॅप पहा.' : 'Try other keywords or see the sitemap.'}
            </p>
          ) : (
            results.slice(0, 8).map((r) => (
              <Link
                key={r.id}
                href={r.href}
                className="block border-b border-border px-4 py-3 hover:bg-surface"
                onClick={() => setOpen(false)}
              >
                <span className="text-xs uppercase text-saffron">{r.type}</span>
                <span className="block font-medium text-ink">{tt(r.title, locale)}</span>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
