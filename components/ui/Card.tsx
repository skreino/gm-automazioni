import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = '', hover = false }: CardProps) {
  const hoverClasses = hover
    ? 'transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_18px_60px_var(--color-accent-muted)]'
    : '';

  return (
    <article className={`rounded border border-border bg-surface-2 ${hoverClasses} ${className}`}>
      {children}
    </article>
  );
}
