import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { ContactPage } from '@/components/templates/ContactPage';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  return <ContactPage locale={params.locale} />;
}
