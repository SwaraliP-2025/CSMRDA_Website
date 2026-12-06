import type { Locale } from '@/data/types';
import { t } from '@/data/types';
import { onlineServicesLinks } from '@/data/extras';
import { labels, pageTitles } from '@/data/page-copy';
import { ExternalLink } from '@/components/layout/ExternalLink';
import { Link } from '@/i18n/navigation';

export function OnlineServicesStrip({ locale }: { locale: Locale }) {
  return (
    <section className="section-wrap border-y border-border bg-surface-elevated" aria-labelledby="online-svc">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="online-svc" className="text-2xl font-bold text-heritage">
          {t(pageTitles.onlineServices, locale)}
        </h2>
        <Link href="/online-services" className="text-sm font-medium text-saffron underline">
          {t(pageTitles.allPortals, locale)}
        </Link>
      </div>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {onlineServicesLinks.map((svc) => (
          <li key={svc.href}>
            <ExternalLink
              href={svc.href}
              srExternal={t(labels.externalLink, locale)}
              className="flex min-h-[44px] flex-col rounded-card border border-border bg-surface px-4 py-3 hover:border-saffron"
            >
              <span className="font-semibold text-ink">{t(svc.label, locale)}</span>
              <span className="text-xs text-ink-muted">{t(svc.description, locale)}</span>
            </ExternalLink>
          </li>
        ))}
      </ul>
    </section>
  );
}