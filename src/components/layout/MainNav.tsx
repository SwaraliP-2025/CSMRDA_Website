'use client';

import { ChevronDown, Menu, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Locale } from '@/data/types';
import { t } from '@/data/types';
import type { NavLink } from '@/data/types';
import { primaryNav, secondaryNav } from '@/data/navigation';
import { labels } from '@/data/page-copy';
import { cn } from '@/lib/cn';

const navLabelKey: Record<string, 'about' | 'services' | 'departments' | 'developmentPlan' | 'publications' | 'citizens'> = {
  about: 'about',
  services: 'services',
  departments: 'departments',
  'development-plan': 'developmentPlan',
  publications: 'publications',
  citizen: 'citizens',
};

function megaMenuColumns(count: number): string {
  if (count <= 5) return 'sm:grid-cols-1 lg:grid-cols-2';
  if (count <= 8) return 'sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3';
  return 'sm:grid-cols-2 lg:grid-cols-3';
}

function isHighlightedChild(child: NavLink) {
  return (
    child.id.includes('gunthewari') ||
    child.id.includes('encroach') ||
    child.label.mr.startsWith('★') ||
    child.label.en.startsWith('★')
  );
}

function NavChildLink({
  child,
  locale,
  onNavigate,
  className,
}: {
  child: NavLink;
  locale: Locale;
  onNavigate?: () => void;
  className?: string;
}) {
  const highlight = isHighlightedChild(child);
  return (
    <Link
      href={child.href}
      onClick={onNavigate}
      className={cn(
        'flex min-h-[44px] items-center rounded-md px-3 py-2 text-left text-sm leading-snug transition',
        highlight
          ? 'border-l-[3px] border-saffron bg-saffron/10 font-semibold text-navy hover:bg-saffron/15'
          : 'text-ink hover:bg-surface hover:text-navy',
        className
      )}
    >
      {t(child.label, locale)}
    </Link>
  );
}

export function MainNav() {
  const tNav = useTranslations('nav');
  const locale = useLocale() as Locale;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopOpenId, setDesktopOpenId] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(primaryNav[0]?.id ?? null);
  const [megaTop, setMegaTop] = useState(0);
  const [mounted, setMounted] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelScheduledClose = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    cancelScheduledClose();
    closeTimerRef.current = setTimeout(() => setDesktopOpenId(null), 140);
  }, [cancelScheduledClose]);

  const syncMegaTop = useCallback(() => {
    const chrome = document.querySelector('[data-site-chrome]');
    if (chrome) {
      setMegaTop(chrome.getBoundingClientRect().bottom);
    }
  }, []);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!desktopOpenId) return;
    syncMegaTop();
    window.addEventListener('scroll', syncMegaTop, { passive: true });
    window.addEventListener('resize', syncMegaTop);
    return () => {
      window.removeEventListener('scroll', syncMegaTop);
      window.removeEventListener('resize', syncMegaTop);
    };
  }, [desktopOpenId, syncMegaTop]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setDesktopOpenId(null);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const activeItem = primaryNav.find((i) => i.id === desktopOpenId);
  const closeMobile = () => setMobileOpen(false);

  function topLabel(itemId: string) {
    const key = navLabelKey[itemId];
    return key ? tNav(key) : t(primaryNav.find((p) => p.id === itemId)!.label, locale);
  }

  const seeAllLabel = (item: (typeof primaryNav)[0]) =>
    locale === 'mr' ? `${t(item.label, locale)} — सर्व पहा` : `View all — ${t(item.label, locale)}`;

  const megaPanel =
    mounted && activeItem?.children?.length && desktopOpenId ? (
      <div
        className="fixed inset-x-0 z-[60] border-b border-border bg-surface-elevated pt-1 shadow-soft before:pointer-events-auto before:absolute before:inset-x-0 before:-top-3 before:h-3 before:content-['']"
        style={{ top: megaTop }}
        onMouseEnter={cancelScheduledClose}
        onMouseLeave={scheduleClose}
        role="region"
        aria-label={topLabel(activeItem.id)}
      >
        <div className="mx-auto max-w-content px-4 py-5 sm:px-6 lg:px-8">
          <p className="mb-3 border-b border-border pb-2 text-xs font-semibold uppercase tracking-wide text-ink-muted">
            {topLabel(activeItem.id)}
          </p>
          <ul className={cn('grid gap-x-10 gap-y-0.5', megaMenuColumns(activeItem.children.length))}>
            {activeItem.children.map((child) => (
              <li key={child.id} className="min-w-0">
                <NavChildLink child={child} locale={locale} onNavigate={() => setDesktopOpenId(null)} />
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-border pt-3">
            <Link
              href={activeItem.href}
              className="text-sm font-semibold text-saffron underline-offset-2 hover:underline"
              onClick={() => setDesktopOpenId(null)}
            >
              {seeAllLabel(activeItem)}
            </Link>
          </div>
        </div>
      </div>
    ) : null;

  return (
    <div className="mt-3 border-t border-border pt-2" ref={barRef}>
      <button
        type="button"
        className="flex min-h-[44px] w-full items-center justify-between rounded-card border border-border bg-surface px-4 py-2.5 font-medium text-navy lg:hidden"
        aria-expanded={mobileOpen}
        aria-controls="mobile-nav-drawer"
        onClick={() => setMobileOpen((v) => !v)}
      >
        <span className="flex items-center gap-2">
          <Menu className="h-5 w-5 shrink-0" aria-hidden />
          {t(labels.mainMenu, locale)}
        </span>
        {mobileOpen ? <X className="h-5 w-5" aria-hidden /> : <ChevronDown className="h-5 w-5" aria-hidden />}
      </button>

      <nav
        className="relative hidden lg:block"
        aria-label={t(labels.mainMenu, locale)}
        onMouseLeave={scheduleClose}
      >
        <ul className="flex w-full items-stretch divide-x divide-border rounded-card border border-border bg-surface">
          {primaryNav.map((item) => {
            const hasChildren = (item.children?.length ?? 0) > 0;
            const isOpen = desktopOpenId === item.id;
            return (
              <li
                key={item.id}
                className="min-w-0 flex-1"
                onMouseEnter={() => {
                  cancelScheduledClose();
                  if (hasChildren) {
                    setDesktopOpenId(item.id);
                    requestAnimationFrame(syncMegaTop);
                  }
                }}
              >
                <Link
                  href={item.href}
                  className={cn(
                    'flex min-h-[48px] items-center justify-center gap-1 px-2.5 text-center text-sm font-semibold text-navy transition',
                    'hover:bg-surface-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-saffron',
                    isOpen && 'bg-surface-elevated text-navy ring-2 ring-inset ring-saffron/40'
                  )}
                  onFocus={() => hasChildren && setDesktopOpenId(item.id)}
                >
                  <span className="line-clamp-2 leading-snug">{topLabel(item.id)}</span>
                  {hasChildren ? (
                    <ChevronDown className={cn('h-4 w-4 shrink-0 transition', isOpen && 'rotate-180')} aria-hidden />
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {mounted && megaPanel ? createPortal(megaPanel, document.body) : null}

      {mobileOpen ? (
        <>
          <div className="fixed inset-0 z-[55] bg-navy/50 lg:hidden" aria-hidden onClick={closeMobile} />
          <nav
            id="mobile-nav-drawer"
            className="fixed inset-y-0 right-0 z-[56] flex w-full max-w-md flex-col border-l border-border bg-surface-elevated shadow-soft lg:hidden"
            aria-label={t(labels.mainMenu, locale)}
          >
            <div className="flex min-h-[52px] shrink-0 items-center justify-between border-b border-border px-4">
              <span className="font-semibold text-navy">{t(labels.mainMenu, locale)}</span>
              <button
                type="button"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-navy hover:bg-surface"
                onClick={closeMobile}
                aria-label={locale === 'mr' ? 'मेनू बंद करा' : 'Close menu'}
              >
                <X className="h-6 w-6" aria-hidden />
              </button>
            </div>

            <div className="shrink-0 border-b border-border bg-surface px-4 py-3">
              <p className="mb-2 text-xs font-semibold uppercase text-ink-muted">
                {locale === 'mr' ? 'महत्त्वाचे' : 'Highlights'}
              </p>
              <ul className="flex flex-col gap-0.5">
                {secondaryNav.map((child) => (
                  <li key={child.id}>
                    <NavChildLink child={child} locale={locale} onNavigate={closeMobile} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-2 py-2">
              {primaryNav.map((item) => {
                const open = mobileExpanded === item.id;
                const children = item.children ?? [];
                return (
                  <div key={item.id} className="border-b border-border last:border-b-0">
                    <button
                      type="button"
                      className="flex min-h-[48px] w-full items-center justify-between gap-2 px-3 py-2 text-left font-semibold text-navy"
                      aria-expanded={open}
                      onClick={() => setMobileExpanded((id) => (id === item.id ? null : item.id))}
                    >
                      <span>{topLabel(item.id)}</span>
                      <ChevronDown className={cn('h-5 w-5 shrink-0 transition', open && 'rotate-180')} aria-hidden />
                    </button>
                    {open ? (
                      <div className="px-1 pb-3">
                        <ul className="flex flex-col gap-0.5">
                          {children.map((child) => (
                            <li key={child.id}>
                              <NavChildLink child={child} locale={locale} onNavigate={closeMobile} />
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={item.href}
                          onClick={closeMobile}
                          className="mt-2 block px-3 py-2 text-sm font-semibold text-saffron"
                        >
                          {seeAllLabel(item)}
                        </Link>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </nav>
        </>
      ) : null}
    </div>
  );
}