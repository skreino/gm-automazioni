'use client';

import Link from 'next/link';
import { useLocale } from 'next-intl';
import { usePathname } from 'next/navigation';
import { locales } from '@/lib/routing';

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({ className = '' }: LanguageSwitcherProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const segments = pathname.split('/');

  return (
    <nav aria-label="Language" className={`flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] ${className}`}>
      {locales.map((item, index) => {
        const nextSegments = [...segments];
        nextSegments[1] = item;
        const href = nextSegments.join('/') || `/${item}`;

        return (
          <span key={item} className="flex items-center gap-2">
            <Link className={item === locale ? 'text-accent' : 'text-secondary transition hover:text-primary'} href={href}>
              {item}
            </Link>
            {index < locales.length - 1 ? <span className="text-tertiary">·</span> : null}
          </span>
        );
      })}
    </nav>
  );
}
