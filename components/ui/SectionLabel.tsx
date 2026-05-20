import type { ReactNode } from 'react';

interface SectionLabelProps {
  children: ReactNode;
  className?: string;
}

export function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return (
    <p className={`mb-4 border-l-2 border-accent pl-3 font-mono text-[11px] uppercase tracking-widest text-accent ${className}`}>
      {children}
    </p>
  );
}
