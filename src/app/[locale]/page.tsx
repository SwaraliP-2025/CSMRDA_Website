import { setRequestLocale } from 'next-intl/server';
import { HomeContent } from '@/components/home/HomeContent';
import type { Locale } from '@/data/types';

export default function HomePage({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  return <HomeContent locale={params.locale} />;
}