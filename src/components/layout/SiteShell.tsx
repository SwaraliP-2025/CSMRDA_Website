import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { AccessibilityProvider } from '@/components/providers/AccessibilityProvider';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { UtilityBar } from './UtilityBar';
export async function SiteShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <AccessibilityProvider>
        <a href="#main-content" className="skip-link">
          {locale === 'mr' ? 'मुख्य सामग्रीवर जा' : 'Skip to main content'}
        </a>
        <div className="flex min-h-screen flex-col">
          <div
            data-site-chrome
            className="sticky top-0 z-50 border-b border-border bg-surface-elevated shadow-sm"
          >
            <UtilityBar />
            <SiteHeader />
          </div>
          <main id="main-content" className="relative z-0 flex-1 isolate">
            {children}
          </main>
          <SiteFooter locale={locale} />
        </div>
      </AccessibilityProvider>
    </NextIntlClientProvider>
  );
}