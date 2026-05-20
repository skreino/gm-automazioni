'use client';

import { FormEvent, useState } from 'react';
import { Mail, MapPin, Phone, type LucideIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';

interface ContactItem {
  icon: LucideIcon;
  text: string;
}

export function Contact() {
  const t = useTranslations('contact');
  const [sent, setSent] = useState(false);
  const items: ContactItem[] = [
    { icon: Mail, text: t('email') },
    { icon: MapPin, text: t('address') },
    { icon: Phone, text: t('phone') }
  ];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact" className="bg-surface px-5 py-28 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-5xl text-primary">{t('heading')}</h2>
          <p className="mt-5 max-w-md font-body text-base leading-7 text-secondary">{t('subtext')}</p>
          <div className="mt-10 space-y-5">
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.text} className="flex gap-4 font-body text-sm text-secondary">
                  <Icon size={18} className="mt-0.5 shrink-0 text-accent" />
                  <span>{item.text}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-10 flex h-[200px] items-center justify-center border border-border bg-surface-2 font-mono text-[11px] uppercase tracking-widest text-tertiary">
            {t('map')}
          </div>
        </div>
        <form className="space-y-5" onSubmit={handleSubmit}>
          {['form_name', 'form_company', 'form_email'].map((field) => (
            <label key={field} className="block">
              <span className="font-ui text-[11px] font-bold uppercase tracking-[0.1em] text-secondary">{t(field)}</span>
              <input className="mt-2 w-full border border-border bg-surface-2 px-4 py-4 font-body text-base text-primary outline-none transition focus:border-accent" type={field === 'form_email' ? 'email' : 'text'} required />
            </label>
          ))}
          <label className="block">
            <span className="font-ui text-[11px] font-bold uppercase tracking-[0.1em] text-secondary">{t('form_message')}</span>
            <textarea className="mt-2 min-h-40 w-full resize-y border border-border bg-surface-2 px-4 py-4 font-body text-base text-primary outline-none transition focus:border-accent" required />
          </label>
          <Button type="submit" className="w-full">{t('form_submit')}</Button>
          {sent ? <p className="font-body text-sm text-accent">{t('form_success')}</p> : null}
        </form>
      </div>
    </section>
  );
}
