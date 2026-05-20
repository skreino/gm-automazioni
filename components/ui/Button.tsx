'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
  className?: string;
  onClick?: () => void;
}

const variantClasses = {
  primary: 'border-accent bg-accent text-white hover:border-accent-hover hover:bg-accent-hover',
  ghost: 'border-border bg-transparent text-primary hover:border-accent',
  outline: 'border-accent bg-transparent text-accent hover:bg-accent-muted'
};

const sizeClasses = {
  sm: 'px-4 py-2 text-[11px]',
  md: 'px-5 py-3 text-xs',
  lg: 'px-7 py-4 text-[13px]'
};

export function Button({
  children,
  href,
  type = 'button',
  variant = 'primary',
  size = 'md',
  icon,
  className = '',
  onClick
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-[2px] border font-ui font-bold uppercase tracking-[0.05em] transition duration-200 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (href) {
    return (
      <motion.span whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
        <Link href={href} className={classes}>
          {icon}
          {children}
        </Link>
      </motion.span>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      {icon}
      {children}
    </motion.button>
  );
}
