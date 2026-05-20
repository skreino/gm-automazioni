'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { localizePath } from '@/lib/routing';
import { Button } from '@/components/ui/Button';
import { LanguageSwitcher } from './LanguageSwitcher';

interface NavItem {
  href: string;
  label: string;
}

export function Navbar() {
  const t = useTranslations('nav');
  const common = useTranslations('common');
  const locale = useLocale();
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => setScrolled(latest > 16));

  const items: NavItem[] = [
    { href: '/about', label: t('about') },
    { href: '/products', label: t('products') },
    { href: '/sectors', label: t('sectors') },
    { href: '/services', label: t('services') },
    { href: '/contact', label: t('contact') }
  ];

  return (
    <motion.header
      className={`fixed left-0 top-0 z-40 w-full transition duration-300 ${scrolled ? 'border-b border-border bg-surface/95' : 'border-b border-transparent bg-transparent'}`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href={localizePath(locale, '/')} className="leading-none" aria-label="GM Automazioni home">
          <span className="block font-ui text-sm font-bold uppercase tracking-[0.1em] text-primary">{common('brand')}</span>
          <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.15em] text-tertiary">{common('tagline')}</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {items.map((item) => {
            const href = localizePath(locale, item.href);
            const active = pathname === href;
            return (
              <Link key={item.href} href={href} className="relative font-ui text-[13px] font-bold uppercase tracking-[0.08em] text-secondary transition hover:text-primary">
                {item.label}
                {active ? <span className="absolute -bottom-3 left-0 h-0.5 w-full bg-accent" /> : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <LanguageSwitcher />
          <Button href={localizePath(locale, '/contact')} size="sm">{t('cta')}</Button>
        </div>

        <button className="inline-flex h-11 w-11 items-center justify-center border border-border text-primary lg:hidden" type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col justify-between bg-bg px-6 py-8 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="flex items-center justify-between">
            <span className="font-ui text-sm font-bold uppercase tracking-[0.1em] text-primary">{common('brand')}</span>
            <button className="inline-flex h-11 w-11 items-center justify-center border border-border text-primary" type="button" onClick={() => setOpen(false)} aria-label="Close menu">
              <X size={20} />
            </button>
          </div>
          <motion.nav
            className="flex flex-col gap-6"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          >
            {items.map((item) => (
              <motion.div key={item.href} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                <Link onClick={() => setOpen(false)} href={localizePath(locale, item.href)} className="font-display text-5xl text-primary">
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
          <div className="flex flex-col gap-6">
            <LanguageSwitcher />
            <Button href={localizePath(locale, '/contact')}>{t('cta')}</Button>
          </div>
        </motion.div>
      ) : null}
    </motion.header>
  );
}
