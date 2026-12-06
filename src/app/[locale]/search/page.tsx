import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { SearchResults } from '@/components/search/SearchResults';

export default function Page({ params, searchParams }: { params: { locale: Locale }; searchParams: { q?: string; type?: string } }) {
  setRequestLocale(params.locale);
  return <SearchResults locale={params.locale} query={searchParams.q ?? ''} type={(searchParams.type as string) ?? 'all'} />;
}
