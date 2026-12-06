import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { DocumentCentrePage } from '@/components/templates/ExtraPages';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  return <DocumentCentrePage locale={params.locale} />;
}