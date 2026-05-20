'use client';

import { motion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import { localizePath } from '@/lib/routing';
import { Button } from '@/components/ui/Button';

export function CtaFinal() {
  const t = useTranslations('cta');
  const locale = useLocale();

  return (
    <section className="relative flex min-h-[400px] items-center overflow-hidden bg-bg px-5 py-24 md:px-8">
      <div className="absolute -left-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-accent opacity-5" />
      <div className="absolute -right-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-accent opacity-5" />
      <motion.div
        className="relative z-10 mx-auto max-w-4xl text-center"
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <h2 className="whitespace-pre-line font-display text-5xl leading-tight text-primary md:text-[64px]">{t('heading').replace(' your ', '\nyour ')}</h2>
        <p className="mt-6 font-body text-lg text-secondary">{t('subtext')}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href={localizePath(locale, '/contact')} size="lg">{t('primary')}</Button>
          <Button href="/catalog.pdf" variant="outline" size="lg">{t('secondary')}</Button>
        </div>
      </motion.div>
    </section>
  );
}
