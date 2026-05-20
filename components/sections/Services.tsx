'use client';

import { Cpu, MessageSquare, RefreshCw, Settings2, Wrench } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Card } from '@/components/ui/Card';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { RevealText } from '@/components/ui/RevealText';

const icons = [Settings2, Cpu, Wrench, RefreshCw, MessageSquare];

export function Services() {
  const t = useTranslations('services');
  const items = [1, 2, 3, 4, 5];

  return (
    <section className="bg-surface px-5 py-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        <RevealText>
          <SectionLabel>{t('label')}</SectionLabel>
          <h2 className="font-display text-5xl leading-tight text-primary md:text-6xl">{t('heading')}</h2>
        </RevealText>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const Icon = icons[index];
            return (
              <Card key={item} hover className="p-8">
                <Icon className="text-accent" size={20} />
                <h3 className="mt-8 font-ui text-base font-bold text-primary">{t(`item${item}_title`)}</h3>
                <p className="mt-4 font-body text-sm leading-6 text-secondary">{t(`item${item}_body`)}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
