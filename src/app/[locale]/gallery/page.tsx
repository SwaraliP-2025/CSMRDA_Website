import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/data/types';
import { PageShell } from '@/components/layout/PageShell';
import { galleryItems } from '@/data/gallery';
import { t } from '@/data/types';
import { siteMeta } from '@/data/site';

export default function Page({ params }: { params: { locale: Locale } }) {
  setRequestLocale(params.locale);
  const locale = params.locale;
  return (
    <PageShell locale={locale} title={{ mr: 'गॅलरी', en: 'Gallery' }} crumbs={[{ label: { mr: 'मुख्य', en: 'Home' }, href: '/' }, { label: { mr: 'गॅलरी', en: 'Gallery' } }]} lastUpdated={siteMeta.lastUpdated} listenLabel={locale === 'mr' ? 'ऐका' : 'Listen'}>
      <ul className="grid gap-6 md:grid-cols-2">{galleryItems.map((g) => <li key={g.id} className="rounded-card border p-4"><div className="mb-3 flex h-40 items-center justify-center bg-surface">Illustration</div><h2 className="font-semibold">{t(g.title, locale)}</h2><p className="text-sm">{t(g.caption, locale)}</p><p className="mt-2 text-xs text-ink-muted">{t(g.transcript, locale)}</p></li>)}</ul>
    </PageShell>
  );
}
