import Image from 'next/image';
import type { Locale } from '@/data/types';

export function GovernmentEmblem({ locale }: { locale: Locale }) {
  const alt =
    locale === 'mr'
      ? 'भारताचे प्रतीक सत्यमेव जयते व महाराष्ट्र शासनाची मुद्रा'
      : 'National emblem Satyamev Jayate and Government of Maharashtra seal';

  return (
    <div className="flex min-w-0 items-center gap-2 sm:gap-3">
      <Image
        src="/maharashtra-gov-emblems.png"
        alt={alt}
        width={140}
        height={52}
        className="h-9 w-auto max-w-[120px] object-contain sm:h-11 sm:max-w-[140px]"
        priority
      />
      <div className="hidden min-w-0 leading-tight text-white/95 sm:block">
        <p className="font-devanagari text-xs font-semibold sm:text-sm">
          {locale === 'mr' ? 'महाराष्ट्र शासन' : 'Government of Maharashtra'}
        </p>
        <p className="font-devanagari text-[10px] text-white/80 sm:text-xs">
          {locale === 'mr' ? 'सत्यमेव जयते' : 'Satyamev Jayate'}
        </p>
      </div>
    </div>
  );
}