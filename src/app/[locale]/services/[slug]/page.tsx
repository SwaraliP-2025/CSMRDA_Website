import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { notFound } from 'next/navigation';
import { ServiceDetail } from '@/components/templates/ServiceDetail';
import { getServiceBySlug, services } from '@/data/services';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default function ServicePage({ params }: { params: { locale: Locale; slug: string } }) {
  setRequestLocale(params.locale);
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();
  return <ServiceDetail locale={params.locale} service={service} />;
}
