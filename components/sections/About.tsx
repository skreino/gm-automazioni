'use client';

import { useTranslations } from 'next-intl';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { RevealText } from '@/components/ui/RevealText';

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export function About() {
  const t = useTranslations('about');
  const stats: Stat[] = [
    { value: Number(t('stat1_value')), suffix: t('stat1_suffix'), label: t('stat1_label') },
    { value: Number(t('stat2_value')), suffix: t('stat2_suffix'), label: t('stat2_label') },
    { value: Number(t('stat3_value')), suffix: t('stat3_suffix'), label: t('stat3_label') }
  ];

  return (
    <section className="relative bg-bg px-5 py-28 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.4fr_0.8fr]">
        <RevealText>
          <SectionLabel>{t('label')}</SectionLabel>
          <h2 className="max-w-3xl font-display text-5xl leading-tight text-primary md:text-[56px]">{t('heading')}</h2>
          <p className="mt-8 max-w-2xl font-body text-base leading-[1.7] text-secondary">{t('body')}</p>
          <div className="mt-12 flex items-center gap-4"><span className="h-px w-24 bg-border" /><span className="h-8 w-8 rounded-full bg-accent" /></div>
        </RevealText>
        <div className="border-y border-border">
          {stats.map((stat) => (
            <div key={stat.label} className="border-b border-border py-8 last:border-b-0">
              <AnimatedCounter to={stat.value} suffix={stat.suffix} className="font-display text-5xl text-primary" />
              <p className="mt-3 font-ui text-[11px] font-bold uppercase tracking-wider text-tertiary">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
