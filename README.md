# GM Automazioni SRL

Premium corporate website for GM Automazioni SRL, built with Next.js 14, TypeScript, TailwindCSS, Framer Motion, next-intl, next/font, next/image, and Lucide React.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000/it`.

## i18n

Locales live in `messages/*.json` and are routed through `middleware.ts` with `it` as the default locale. To add a locale, add the JSON file, include it in `lib/routing.ts`, and update the middleware locale list.

## Image Strategy

The current build uses optimized Unsplash remote images through `next/image`. For production, replace those URLs with commissioned industrial photography or approved GM Automazioni assets while keeping dimensions, alt text, and responsive sizes.

## Deployment

Vercel is recommended for the base deployment. No environment variables are required for the current UI-only setup.
