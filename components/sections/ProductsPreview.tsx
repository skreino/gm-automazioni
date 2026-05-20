'use client';

import { Cpu, Download, Monitor, Radio, Zap } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { localizePath } from '@/lib/routing';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SectionLabel } from '@/components/ui/SectionLabel';

const icons = [Radio, Cpu, Zap, Monitor];

export function ProductsPreview() {
  const t = useTranslations('products');
  const common = useTranslations('common');
  const locale = useLocale();
  const items = [1, 2, 3, 4];

  return (
    <section className="bg-bg px-5 py-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionLabel>{t('label')}</SectionLabel>
        <h2 className="whitespace-pre-line font-display text-5xl leading-tight text-primary md:text-6xl">{t('heading').replace('. ', '.\n')}</h2>
        <p className="mt-6 font-body text-base text-secondary">{t('subtext')}</p>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {items.map((item, index) => {
            const Icon = icons[index];
            return (
              <Card key={item} hover className="relative overflow-hidden p-8">
                <span className="absolute right-5 top-3 font-mono text-[80px] text-primary opacity-[0.04]">0{item}</span>
                <Icon className="text-accent" size={24} />
                <h3 className="mt-8 font-ui text-[22px] font-bold text-primary">{t(`cat${item}`)}</h3>
                <p className="mt-4 font-body text-sm leading-6 text-secondary">{t(`cat${item}_body`)}</p>
                <a href={localizePath(locale, '/products')} className="mt-6 inline-block font-ui text-[13px] font-bold text-accent hover:underline">{common('viewCategory')}</a>
              </Card>
            );
          })}
        </div>
        <div className="mt-10 flex flex-col gap-5 border-t border-border bg-surface p-6 md:flex-row md:items-center md:justify-between">
          <p className="font-body text-base text-secondary">{t('catalog_label')}</p>
          <Button href="/catalog.pdf" icon={<Download size={16} />}>{t('catalog_cta')}</Button>
        </div>
      </div>
    </section>
  );
}
