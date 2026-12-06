'use client';

import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useEffect, useState } from 'react';
import type { Locale } from '@/data/types';
import { CsmrdaLogo } from './CsmrdaLogo';
import { GlobalSearch } from './GlobalSearch';
import { MainNav } from './MainNav';

export function SiteHeader() {
  const locale = useLocale() as Locale;
  const [shrunk, setShrunk] = useState(false);

  useEffect(() => {
    const onScroll = () => setShrunk(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`bg-surface-elevated transition-[padding] ${shrunk ? 'shadow-none' : ''}`}>
      <div className={`mx-auto max-w-content px-4 sm:px-6 lg:px-8 ${shrunk ? 'py-2' : 'py-3'}`}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <Link
            href="/"
            className="inline-flex max-w-full shrink-0 items-center rounded-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron"
          >
            <CsmrdaLogo locale={locale} size={shrunk ? 'headerCompact' : 'header'} priority />
          </Link>
          <div className="hidden flex-1 justify-center px-4 lg:flex">
            <GlobalSearch compact />
          </div>
        </div>
        <div className="mt-3 lg:hidden">
          <GlobalSearch compact />
        </div>
        <MainNav />
      </div>
    </header>
  );
}