import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'accent' | 'mono';
  className?: string;
}

const variants = {
  default: 'border-border bg-surface-2 text-secondary',
  accent: 'border-accent/20 bg-accent-muted text-accent',
  mono: 'border-border bg-bg text-tertiary'
};

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  return (
    <span className={`inline-flex rounded-[2px] border px-2 py-1 font-ui text-[10px] font-bold uppercase tracking-wider ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
