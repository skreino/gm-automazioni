'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/Badge';
import { SectionLabel } from '@/components/ui/SectionLabel';

interface CaseCard {
  id: number;
  image: string;
  featured?: boolean;
}

const cards: CaseCard[] = [
  { id: 1, image: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=1400&q=80', featured: true },
  { id: 2, image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&q=80' },
  { id: 3, image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80' }
];

export function CaseStudies() {
  const t = useTranslations('cases');
  const common = useTranslations('common');

  return (
    <section className="bg-surface px-5 py-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionLabel>{t('label')}</SectionLabel>
        <h2 className="whitespace-pre-line font-display text-5xl leading-tight text-primary md:text-6xl">{t('heading').replace('. ', '.\n')}</h2>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {cards.map((card) => (
            <article key={card.id} className={`relative overflow-hidden rounded border border-border ${card.featured ? 'h-[480px] md:col-span-2' : 'h-[300px]'}`}>
              <Image src={card.image} alt={t(`case${card.id}_title`)} fill sizes={card.featured ? '100vw' : '(min-width: 768px) 50vw, 100vw'} className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-transparent" />
              <div className="absolute bottom-0 max-w-xl p-8">
                <Badge variant="accent">{t(`case${card.id}_location`)}</Badge>
                <h3 className={`mt-5 font-display text-primary ${card.featured ? 'text-4xl' : 'text-3xl'}`}>{t(`case${card.id}_title`)}</h3>
                <p className="mt-4 font-body text-[15px] leading-6 text-secondary">{t(`case${card.id}_body`)}</p>
                <a className="mt-6 inline-block font-ui text-[13px] font-bold text-accent hover:underline" href="#contact">{common('readCase')}</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
