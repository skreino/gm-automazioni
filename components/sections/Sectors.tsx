'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { SectionLabel } from '@/components/ui/SectionLabel';

interface Sector {
  key: string;
  image: string;
}

const sectors: Sector[] = [
  { key: 'automotive', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80' },
  { key: 'food', image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80' },
  { key: 'pharma', image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=800&q=80' },
  { key: 'packaging', image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80' },
  { key: 'energy', image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&q=80' },
  { key: 'logistics', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80' }
];

export function Sectors() {
  const t = useTranslations('sectors');
  const common = useTranslations('common');

  return (
    <section className="bg-bg px-5 py-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel>{t('label')}</SectionLabel>
            <h2 className="font-display text-5xl leading-tight text-primary md:text-6xl">{t('heading')}</h2>
          </div>
          <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-tertiary md:flex"><ArrowRight size={14} />{common('scroll')}</div>
        </div>
        <div className="mt-14 grid gap-5 md:flex md:snap-x md:overflow-x-auto md:pb-6">
          {sectors.map((sector) => (
            <article key={sector.key} className="relative h-[400px] overflow-hidden rounded border border-border md:w-80 md:flex-none md:snap-start">
              <Image src={sector.image} alt={t(sector.key)} fill sizes="(min-width: 768px) 320px, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute bottom-0 p-6">
                <h3 className="font-ui text-xl font-bold text-primary">{t(sector.key)}</h3>
                <p className="mt-3 font-body text-[13px] leading-6 text-secondary">{t(`${sector.key}_body`)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
