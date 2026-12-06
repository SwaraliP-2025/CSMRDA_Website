import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { LegalView } from '@/components/templates/LegalView';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  return <LegalView locale={params.locale} slug="accessibility" />;
}
