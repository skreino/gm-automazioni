'use client';

import { motion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import { localizePath } from '@/lib/routing';
import { fadeUp, stagger } from '@/lib/motion';
import { Button } from '@/components/ui/Button';
import { SectionLabel } from '@/components/ui/SectionLabel';

export function Hero() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <section className="grain-overlay relative flex min-h-[100svh] items-center overflow-hidden bg-bg px-5 pt-20">
      <div className="circuit-grid absolute inset-0 opacity-80" />
      <motion.div className="relative z-10 mx-auto max-w-5xl text-center" initial="hidden" animate="visible" variants={stagger}>
        <motion.div variants={fadeUp} className="flex justify-center">
          <SectionLabel>{t('hero.label')}</SectionLabel>
        </motion.div>
        <motion.h1 variants={fadeUp} className="whitespace-pre-line font-display text-5xl leading-[1.05] text-primary md:text-7xl lg:text-[88px]">
          {t('hero.heading').replace('. ', '.\n')}
        </motion.h1>
        <motion.p variants={fadeUp} className="mx-auto mt-7 max-w-lg font-body text-base leading-7 text-secondary md:text-lg">
          {t('hero.subheading')}
        </motion.p>
        <motion.div variants={fadeUp} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href={localizePath(locale, '/products')} size="lg">{t('hero.cta_primary')}</Button>
          <Button href="/catalog.pdf" variant="outline" size="lg">{t('hero.cta_secondary')}</Button>
        </motion.div>
      </motion.div>
      <div className="absolute bottom-0 left-0 w-full overflow-hidden border-t border-border py-4">
        <div className="animate-ticker flex w-max gap-8 font-ui text-[11px] uppercase tracking-widest text-tertiary">
          <span>{t('hero.ticker')}</span>
          <span>{t('hero.ticker')}</span>
        </div>
      </div>
    </section>
  );
}
