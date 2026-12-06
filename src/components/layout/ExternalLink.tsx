import { ExternalLink as ExternalIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export function ExternalLink({
  href,
  children,
  srExternal,
  className,
}: {
  href: string;
  children: ReactNode;
  srExternal: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <ExternalIcon className="ml-1 inline h-4 w-4" aria-hidden />
      <span className="sr-only">{srExternal}</span>
    </a>
  );
}