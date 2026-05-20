'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useMotionValue, useTransform } from 'framer-motion';

interface AnimatedCounterProps {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
  suffixClassName?: string;
}

export function AnimatedCounter({
  to,
  suffix = '',
  duration = 1.8,
  className = '',
  suffixClassName = ''
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest).toString());
  const [value, setValue] = useState('0');

  useEffect(() => rounded.on('change', setValue), [rounded]);

  useEffect(() => {
    if (!inView) {
      return undefined;
    }

    const controls = animate(count, to, {
      duration,
      ease: [0.25, 0.1, 0.25, 1]
    });

    return controls.stop;
  }, [count, duration, inView, to]);

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix ? <span className={suffixClassName}>{suffix}</span> : null}
    </span>
  );
}
