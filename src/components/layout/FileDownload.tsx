import { Download } from 'lucide-react';
import type { FileAsset, Locale } from '@/data/types';
import { t } from '@/data/types';
import { ExternalLink } from './ExternalLink';

export function FileDownload({ file, locale, externalLabel }: { file: FileAsset; locale: Locale; externalLabel: string }) {
  return (
  <ExternalLink
    href={file.href}
    srExternal={externalLabel}
    className="flex min-h-[44px] items-center justify-between gap-4 rounded-card border border-border bg-surface px-4 py-3 hover:border-navy"
  >
    <span>
      <span className="font-medium text-ink">{t(file.title, locale)}</span>
      <span className="mt-1 block text-sm text-ink-muted">
        {file.fileType} · {file.fileSize}
      </span>
    </span>
    <Download className="h-5 w-5 shrink-0 text-saffron" aria-hidden />
  </ExternalLink>
  );
}