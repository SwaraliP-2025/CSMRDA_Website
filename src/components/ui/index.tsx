'use client';

import { ChevronDown, Loader2 } from 'lucide-react';
import { useId, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  loading,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}) {
  const base =
    'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-card font-medium transition duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50';
  const variants = {
    primary: 'bg-saffron text-white hover:bg-saffron-muted focus-visible:outline-saffron',
    secondary: 'bg-navy text-white hover:bg-navy-light focus-visible:outline-navy',
    ghost: 'text-navy hover:bg-surface-elevated focus-visible:outline-saffron',
    outline: 'border border-border bg-surface-elevated text-ink hover:border-navy focus-visible:outline-saffron',
  };
  const sizes = { sm: 'px-3 py-2 text-sm', md: 'px-5 py-2.5 text-base', lg: 'px-6 py-3 text-lg' };
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : null}
      {children}
    </button>
  );
}

export function Card({
  children,
  className,
  as: Comp = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'section';
}) {
  return (
    <Comp className={cn('rounded-card border border-border bg-surface-elevated p-6 shadow-card', className)}>
      {children}
    </Comp>
  );
}

export function Tabs({
  tabs,
  activeId,
  onChange,
  label,
}: {
  tabs: { id: string; label: string }[];
  activeId: string;
  onChange: (id: string) => void;
  label: string;
}) {
  return (
    <div role="tablist" aria-label={label} className="flex flex-wrap gap-2 border-b border-border pb-2">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          type="button"
          aria-selected={activeId === tab.id}
          className={cn(
            'min-h-[44px] rounded-card px-4 py-2 text-sm font-medium transition',
            activeId === tab.id ? 'bg-navy text-white' : 'text-ink-muted hover:bg-surface'
          )}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export function AccordionItem({
  title,
  children,
  defaultOpen,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen ?? false);
  const panelId = useId();
  return (
    <div className="border-b border-border">
      <h3>
        <button
          type="button"
          className="flex min-h-[44px] w-full items-center justify-between gap-4 py-4 text-left font-semibold text-ink"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          {title}
          <ChevronDown className={cn('h-5 w-5 shrink-0 transition', open && 'rotate-180')} aria-hidden />
        </button>
      </h3>
      <div id={panelId} role="region" hidden={!open} className="pb-4 text-ink-muted">
        {open ? children : null}
      </div>
    </div>
  );
}

export function Alert({ children, variant = 'info' }: { children: ReactNode; variant?: 'info' | 'success' | 'warning' | 'error' }) {
  const styles = {
    info: 'border-navy/20 bg-navy/5 text-ink',
    success: 'border-success/30 bg-success/10 text-ink',
    warning: 'border-warning/30 bg-warning/10 text-ink',
    error: 'border-error/30 bg-error/10 text-ink',
  };
  return <div className={cn('rounded-card border px-4 py-3', styles[variant])}>{children}</div>;
}

export function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="rounded-card border border-dashed border-border bg-surface px-6 py-12 text-center">
      <p className="text-lg font-semibold text-ink">{title}</p>
      {description ? <p className="mt-2 text-ink-muted">{description}</p> : null}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-card bg-border/60', className)} aria-hidden />;
}

export function Stepper({ steps, labels }: { steps: { title: string; description: string }[]; labels: { step: string; of: string } }) {
  return (
    <ol className="space-y-6">
      {steps.map((step, i) => (
        <li key={step.title} className="flex gap-4">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white"
            aria-label={`${labels.step} ${i + 1} ${labels.of} ${steps.length}`}
          >
            {i + 1}
          </span>
          <div>
            <p className="font-semibold text-ink">{step.title}</p>
            <p className="mt-1 text-ink-muted">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}