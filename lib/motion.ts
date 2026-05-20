import type { Variants } from 'framer-motion';

export const ease = [0.25, 0.1, 0.25, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease }
  }
};

export const stagger: Variants = {
  visible: {
    transition: { staggerChildren: 0.12 }
  }
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.65, ease }
  }
};
