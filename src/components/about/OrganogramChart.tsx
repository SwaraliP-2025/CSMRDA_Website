'use client';

import type { Locale } from '@/data/types';
import { t } from '@/data/types';
import { organogramIntro, organogramNodes } from '@/data/organogram';
import { labels } from '@/data/page-copy';
import { Button } from '@/components/ui';

const deptIds = [
  'admin',
  'finance',
  'planning',
  'bp',
  'land',
  'encroach',
  'engineering',
  'fire',
] as const;

function box(x: number, y: number, w: number, h: number, label: string, id: string) {
  return (
    <g key={id} role="listitem">
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
        fill="var(--color-surface-elevated)"
        stroke="var(--color-saffron)"
        strokeWidth={2}
      />
      <foreignObject x={x + 4} y={y + 4} width={w - 8} height={h - 8}>
        <div className="flex h-full items-center justify-center text-center text-[10px] font-semibold leading-tight text-ink sm:text-xs">
          {label}
        </div>
      </foreignObject>
    </g>
  );
}

export function OrganogramChart({ locale }: { locale: Locale }) {
  const chairman = organogramNodes.find((n) => n.id === 'chairman')!;
  const commissioner = organogramNodes.find((n) => n.id === 'commissioner')!;
  const departments = deptIds.map((id) => organogramNodes.find((n) => n.id === id)!);

  const w = 960;
  const h = 520;

  return (
    <div className="space-y-6">
      <p className="text-ink-muted">{t(organogramIntro, locale)}</p>
      <div className="flex justify-end print:hidden">
        <Button type="button" variant="outline" size="sm" onClick={() => window.print()}>
          {t(labels.downloadChart, locale)}
        </Button>
      </div>
      <figure>
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="w-full max-w-full rounded-card border border-border bg-surface"
          role="img"
          aria-labelledby="organogram-title"
        >
          <title id="organogram-title">{t(labels.organogramCaption, locale)}</title>
          {/* connectors */}
          <line x1={w / 2} y1={72} x2={w / 2} y2={108} stroke="var(--color-heritage)" strokeWidth={2} />
          <line x1={w / 2} y1={168} x2={w / 2} y2={200} stroke="var(--color-heritage)" strokeWidth={2} />
          <line x1={80} y1={200} x2={w - 80} y2={200} stroke="var(--color-heritage)" strokeWidth={2} />
          {departments.map((_, i) => {
            const x = 80 + (i * (w - 160)) / (departments.length - 1);
            return <line key={i} x1={x} y1={200} x2={x} y2={228} stroke="var(--color-heritage)" strokeWidth={2} />;
          })}
          {box(w / 2 - 110, 16, 220, 56, t(chairman.title, locale), 'chairman')}
          {box(w / 2 - 120, 108, 240, 60, t(commissioner.title, locale), 'commissioner')}
          {departments.map((dept, i) => {
            const bw = 100;
            const x = 80 + (i * (w - 160)) / (departments.length - 1) - bw / 2;
            return box(x, 228, bw, 72, t(dept.title, locale), dept.id);
          })}
        </svg>
        <figcaption className="mt-2 text-sm text-ink-muted">{t(labels.organogramCaption, locale)}</figcaption>
      </figure>
      <ol className="list-decimal space-y-2 pl-6 text-sm text-ink-muted" role="list">
        {[chairman, commissioner, ...departments].map((node) => (
          <li key={node.id}>{t(node.title, locale)}</li>
        ))}
      </ol>
    </div>
  );
}