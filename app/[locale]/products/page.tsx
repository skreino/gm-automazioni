'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { products, type Product } from '@/lib/products-data';

const filters: Array<Product['category'] | 'All'> = ['All', 'Sensors', 'Control', 'Actuators', 'HMI', 'Software'];

export default function ProductsPage() {
  const t = useTranslations('catalog');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Product['category'] | 'All'>('All');

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const haystack = `${t(`product${product.id}_name`)} ${t(`product${product.id}_spec`)} ${t(`product${product.id}_desc`)} ${product.category}`.toLowerCase();
      const matchesSearch = haystack.includes(query.toLowerCase());
      const matchesFilter = filter === 'All' || product.category === filter;
      return matchesSearch && matchesFilter;
    });
  }, [filter, query, t]);

  function filterLabel(item: Product['category'] | 'All') {
    const labels = { All: t('all'), Sensors: t('sensors'), Control: t('control'), Actuators: t('actuators'), HMI: t('hmi'), Software: t('software') };
    return labels[item];
  }

  return (
    <main className="bg-bg px-5 pb-28 pt-36 md:px-8">
      <section className="mx-auto max-w-7xl">
        <p className="font-ui text-[11px] font-bold uppercase tracking-wider text-tertiary">{t('breadcrumb')}</p>
        <h1 className="mt-6 font-display text-6xl leading-tight text-primary md:text-[64px]">{t('title')}</h1>
        <p className="mt-5 max-w-2xl font-body text-base leading-7 text-secondary">{t('subtext')}</p>

        <div className="mt-12 flex flex-col gap-4 border-y border-border py-5 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative block max-w-xl flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-tertiary" size={18} />
            <input className="w-full border border-border bg-surface-2 py-4 pl-12 pr-4 font-body text-sm text-primary outline-none transition placeholder:text-tertiary focus:border-accent" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('search')} />
          </label>
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button key={item} type="button" onClick={() => setFilter(item)} className={`rounded-[2px] border px-4 py-2 font-ui text-xs font-bold uppercase tracking-[0.08em] transition ${filter === item ? 'border-accent bg-accent text-white' : 'border-border bg-surface-2 text-secondary hover:border-accent hover:text-primary'}`}>
                {filterLabel(item)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <article key={product.id} className="overflow-hidden rounded border border-border bg-surface-2">
              <div className="relative h-[180px]">
                <Image src={product.image} alt={t(`product${product.id}_name`)} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6">
                <Badge variant="accent">{filterLabel(product.category)}</Badge>
                <h2 className="mt-5 font-ui text-base font-bold text-primary">{t(`product${product.id}_name`)}</h2>
                <p className="mt-2 font-mono text-xs text-tertiary">{t(`product${product.id}_spec`)}</p>
                <p className="mt-4 font-body text-[13px] leading-6 text-secondary">{t(`product${product.id}_desc`)}</p>
                <div className="mt-6 flex items-center justify-between gap-3">
                  <a href="#specs" className="font-ui text-[13px] font-bold text-accent hover:underline">{t('viewSpecs')}</a>
                  <Button variant="ghost" size="sm">{t('quote')}</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
