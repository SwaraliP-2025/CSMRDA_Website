'use client';

import { Volume2 } from 'lucide-react';
import type { Locale } from '@/data/types';

export function PageMetaBar({
  locale,
  lastUpdated,
  listenLabel,
  contentId,
}: {
  locale: Locale;
  lastUpdated: string;
  listenLabel: string;
  contentId: string;
}) {
  const lastUpdatedLabel = locale === 'mr' ? 'शेवटचे अद्यतन' : 'Last updated';

  function handleListen() {
    const el = document.getElementById(contentId);
    if (!el || typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(el.innerText);
    utter.lang = locale === 'mr' ? 'mr-IN' : 'en-IN';
    window.speechSynthesis.speak(utter);
  }

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4 text-sm text-ink-muted">
      <p>
        <time dateTime={lastUpdated}>
          {lastUpdatedLabel}: {lastUpdated}
        </time>
      </p>
      <button
        type="button"
        onClick={handleListen}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-card border border-border px-3 py-2 hover:bg-surface-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron"
      >
        <Volume2 className="h-4 w-4" aria-hidden />
        {listenLabel}
      </button>
    </div>
  );
}