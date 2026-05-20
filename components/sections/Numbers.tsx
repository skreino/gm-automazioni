'use client';

import { useTranslations } from 'next-intl';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';

export function Numbers() {
  const t = useTranslations('numbers');
  const items = [1, 2, 3, 4];

  return (
    <section className="dot-grid relative bg-surface px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
        {items.map((item) => (
          <article key={item} className="border-l border-border pl-6">
            <AnimatedCounter
              to={Number(t(`stat${item}_value`))}
              suffix={t(`stat${item}_suffix`)}
              className="font-display text-7xl text-primary"
              suffixClassName="text-4xl text-accent"
            />
            <p className="mt-2 font-ui text-[11px] font-bold uppercase tracking-[0.15em] text-tertiary">{t(`stat${item}_label`)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
