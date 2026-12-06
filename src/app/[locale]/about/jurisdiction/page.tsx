import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { AboutOverview } from '@/components/templates/AboutSections';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  return <AboutOverview locale={params.locale} section="jurisdiction" />;
}
