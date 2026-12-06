import Image from 'next/image';
import { cn } from '@/lib/cn';
import type { Locale } from '@/data/types';

const LOGO_SRC = '/csmrda-logo.png';

type LogoSize = 'header' | 'headerCompact' | 'footer' | 'hero';

const sizeClasses: Record<LogoSize, string> = {
  header: 'max-h-[4.5rem] max-w-[min(100%,220px)]',
  headerCompact: 'max-h-[3.25rem] max-w-[min(100%,180px)]',
  footer: 'max-h-[5rem] max-w-[200px]',
  hero: 'max-h-[5.5rem] max-w-[240px]',
};

export function CsmrdaLogo({
  locale,
  size = 'header',
  priority,
  className,
}: {
  locale: Locale;
  size?: LogoSize;
  priority?: boolean;
  className?: string;
}) {
  const alt =
    locale === 'mr'
      ? 'छत्रपती संभाजीनगर महानगर प्रदेश विकास प्राधिकरण (CSMRDA) — अधिकृत चिन्ह'
      : 'CSMRDA — Chhatrapati Sambhajinagar Metropolitan Region Development Authority official logo';

  return (
    <Image
      src={LOGO_SRC}
      alt={alt}
      width={560}
      height={240}
      priority={priority}
      className={cn('h-auto w-auto object-contain object-left', sizeClasses[size], className)}
    />
  );
}