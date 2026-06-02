import type { ElementType, ComponentPropsWithoutRef } from 'react';

import { motion } from 'framer-motion';

type TapProps<C extends ElementType> = {
  component?: C;
} & Omit<ComponentPropsWithoutRef<C>, 'component'>;

export function Tap<C extends ElementType = 'div'>({ component, ...props }: TapProps<C>) {
  const TapAnimate = motion.create(component ?? 'div');

  return (
    <TapAnimate
      {...(props as any)}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    />
  );
}
