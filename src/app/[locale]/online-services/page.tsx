import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { OnlineServicesPage } from '@/components/templates/ExtraPages';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  return <OnlineServicesPage locale={params.locale} />;
}