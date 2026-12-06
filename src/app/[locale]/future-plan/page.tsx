import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { FuturePlanPage } from '@/components/templates/ExtraPages';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  return <FuturePlanPage locale={params.locale} />;
}