import { ChevronRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/data/types';
import { t } from '@/data/types';

export type Crumb = { label: { mr: string; en: string }; href?: string };

export function Breadcrumb({ items, locale }: { items: Crumb[]; locale: Locale }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-muted">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 ? <ChevronRight className="h-4 w-4" aria-hidden /> : null}
            {item.href && i < items.length - 1 ? (
              <Link href={item.href} className="underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron">
                {t(item.label, locale)}
              </Link>
            ) : (
              <span aria-current={i === items.length - 1 ? 'page' : undefined} className="text-ink">
                {t(item.label, locale)}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}