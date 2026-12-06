'use client';

import { Pause, Play } from 'lucide-react';
import type { Locale, LocalizedText } from '@/data/types';
import { t } from '@/data/types';
import { useState } from 'react';

export function FlashTicker({ items, locale }: { items: LocalizedText[]; locale: Locale }) {
  const [paused, setPaused] = useState(false);
  const label = locale === 'mr' ? 'त्वरित अद्यतने' : 'Flash updates';
  const pauseLabel = locale === 'mr' ? 'थांबवा' : 'Pause';
  const playLabel = locale === 'mr' ? 'सुरू करा' : 'Play';

  return (
    <div className="border-b border-border bg-saffron/10" role="region" aria-label={label}>
      <div className="mx-auto flex max-w-content items-center gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <span className="hidden shrink-0 rounded bg-saffron px-2 py-0.5 text-xs font-bold text-white sm:inline">
          {label}
        </span>
        <button
          type="button"
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-card border border-border bg-surface-elevated"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? playLabel : pauseLabel}
        >
          {paused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
        </button>
        <div className="overflow-hidden" aria-live="polite">
          <ul className={`flex gap-8 whitespace-nowrap text-sm font-medium text-ink ${paused ? '' : 'animate-ticker'}`}>
            {[...items, ...items].map((item, i) => (
              <li key={i}>{t(item, locale)}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}