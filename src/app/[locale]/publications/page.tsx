import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { PublicationsClient } from '@/components/publications/PublicationsClient';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  return <PublicationsClient locale={params.locale} />;
}
