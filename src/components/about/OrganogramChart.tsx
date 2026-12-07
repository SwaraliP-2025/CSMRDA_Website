import type { Locale } from '@/data/types';
import { t } from '@/data/types';
import { organogramIntro } from '@/data/organogram';
import { labels } from '@/data/page-copy';

const chartUrl = '/organogram.pdf';

export function OrganogramChart({ locale }: { locale: Locale }) {
  const caption = t(labels.organogramCaption, locale);
  const downloadLabel = t(labels.downloadChart, locale);

  return (
    <div className="space-y-6">
      <p className="text-ink-muted">{t(organogramIntro, locale)}</p>
      <div className="flex justify-end print:hidden">
        <a
          href={chartUrl}
          download
          className="inline-flex min-h-[44px] items-center justify-center rounded-card border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-ink hover:border-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
        >
          {downloadLabel}
        </a>
      </div>
      <figure>
        <iframe
          src={`${chartUrl}#view=FitH`}
          title={caption}
          className="h-[75vh] min-h-[480px] w-full rounded-card border border-border bg-white"
        >
          <a href={chartUrl}>{downloadLabel}</a>
        </iframe>
        <figcaption className="mt-2 text-sm text-ink-muted">{caption}</figcaption>
      </figure>
    </div>
  );
}
