export const locales = ['it', 'en', 'fr', 'de', 'es'] as const;
export const defaultLocale = 'it';

export type Locale = (typeof locales)[number];

export function localizePath(locale: string, path: string): string {
  return `/${locale}${path === '/' ? '' : path}`;
}
