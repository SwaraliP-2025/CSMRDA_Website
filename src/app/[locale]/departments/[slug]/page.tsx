import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { notFound } from 'next/navigation';
import { DepartmentDetail } from '@/components/templates/DepartmentDetail';
import { departments, getDepartmentBySlug } from '@/data/departments';

export function generateStaticParams() {
  return departments.map((d) => ({ slug: d.slug }));
}

export default function DepartmentPage({ params }: { params: { locale: Locale; slug: string } }) {
  setRequestLocale(params.locale);
  const department = getDepartmentBySlug(params.slug);
  if (!department) notFound();
  return <DepartmentDetail locale={params.locale} department={department} />;
}
