'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { localizePath } from '@/lib/routing';
import { LanguageSwitcher } from './LanguageSwitcher';

interface FooterGroup {
  title: string;
  links: Array<{ label: string; href: string }>;
}

export function Footer() {
  const t = useTranslations('footer');
  const common = useTranslations('common');
  const locale = useLocale();
  const groups: FooterGroup[] = [
    { title: t('company'), links: [{ label: t('about'), href: '/about' }, { label: t('services'), href: '/services' }, { label: t('process'), href: '/services' }, { label: t('careers'), href: '/contact' }] },
    { title: t('products'), links: [{ label: t('allCategories'), href: '/products' }, { label: t('sensors'), href: '/products' }, { label: t('controlSystems'), href: '/products' }, { label: t('actuators'), href: '/products' }, { label: t('hmi'), href: '/products' }] },
    { title: t('legal'), links: [{ label: t('privacy'), href: '/contact' }, { label: t('cookie'), href: '/contact' }, { label: t('terms'), href: '/contact' }] }
  ];

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <Link href={localizePath(locale, '/')} className="block leading-none">
            <span className="block font-ui text-sm font-bold uppercase tracking-[0.1em] text-primary">{common('brand')}</span>
            <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.15em] text-tertiary">{common('tagline')}</span>
          </Link>
          <p className="mt-6 max-w-xs font-body text-sm leading-6 text-secondary">{t('tagline')}</p>
          <LanguageSwitcher className="mt-6" />
        </div>

        {groups.map((group) => (
          <div key={group.title}>
            <h2 className="font-ui text-xs font-bold uppercase tracking-wider text-primary">{group.title}</h2>
            <ul className="mt-5 space-y-3">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link href={localizePath(locale, link.href)} className="font-body text-sm text-secondary transition hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            {group.title === t('legal') ? (
              <address className="mt-6 not-italic font-body text-sm leading-6 text-secondary">
                {t('address1')}<br />
                {t('address2')}<br />
                info@gmautomazionisrl.it
              </address>
            ) : null}
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 font-body text-xs text-tertiary md:flex-row md:items-center md:justify-between md:px-8">
          <p>{t('copyright')}</p>
          <p className="font-mono italic">{t('credit')}</p>
        </div>
      </div>
    </footer>
  );
}
