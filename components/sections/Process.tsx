'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { fadeUp } from '@/lib/motion';
import { SectionLabel } from '@/components/ui/SectionLabel';

export function Process() {
  const t = useTranslations('process');
  const steps = [1, 2, 3, 4, 5];

  return (
    <section className="bg-surface px-5 py-28 md:px-8">
      <div className="mx-auto max-w-3xl">
        <SectionLabel>{t('label')}</SectionLabel>
        <h2 className="whitespace-pre-line font-display text-5xl leading-tight text-primary md:text-6xl">{t('heading').replace('. ', '.\n')}</h2>
        <div className="relative mt-16">
          <span className="absolute left-4 top-0 h-full w-px bg-border" />
          {steps.map((step) => (
            <motion.article key={step} className="relative pl-14 pb-12 last:pb-0" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
              <span className="absolute left-2 top-2 h-4 w-4 rounded-full bg-accent" />
              <span className="absolute right-0 top-0 font-mono text-6xl text-accent opacity-15">0{step}</span>
              <h3 className="font-ui text-xl font-bold text-primary">{t(`step${step}_title`)}</h3>
              <p className="mt-4 max-w-xl font-body text-[15px] leading-[1.65] text-secondary">{t(`step${step}_body`)}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
