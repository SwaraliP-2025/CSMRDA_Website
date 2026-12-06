import type { Metadata } from 'next';
import { Inter, Noto_Sans_Devanagari } from 'next/font/google';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { SiteShell } from '@/components/layout/SiteShell';
import type { Locale } from '@/data/types';
import '../globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  variable: '--font-noto-devanagari',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: {
    default: 'CSMRDA',
    template: '%s | CSMRDA',
  },
  description:
    'Chhatrapati Sambhajinagar Metropolitan Region Development Authority — regional planning and citizen services.',
  icons: {
    icon: '/csmrda-logo.png',
    apple: '/csmrda-logo.png',
  },
  alternates: {
    languages: {
      mr: '/mr',
      en: '/en',
    },
  },
};

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const locale = params.locale as Locale;
  if (!routing.locales.includes(locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} className={`${inter.variable} ${notoDevanagari.variable}`}>
      <body className={locale === 'mr' ? 'font-devanagari' : 'font-sans'}>
        <SiteShell locale={locale}>{children}</SiteShell>
      </body>
    </html>
  );
}