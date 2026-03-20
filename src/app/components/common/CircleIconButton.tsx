import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { motion } from 'motion/react';
import { FAST_TRANSITION } from '../../lib/motion';

interface CircleIconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  label: string;
  size?: 'sm' | 'md' | 'lg';
  hoverRotate?: number;
}

const SIZE_CLASS_NAMES: Record<NonNullable<CircleIconButtonProps['size']>, string> = {
  sm: 'h-10 w-10',
  md: 'h-10 w-10 md:h-12 md:w-12',
  lg: 'h-12 w-12 md:h-14 md:w-14',
};

export function CircleIconButton({
  icon,
  label,
  size = 'md',
  hoverRotate = 0,
  className = '',
  disabled,
  type = 'button',
  ...props
}: CircleIconButtonProps) {
  return (
    <motion.button
      {...props}
      type={type}
      disabled={disabled}
      aria-label={label}
      className={`flex transform-gpu items-center justify-center rounded-full transition-colors will-change-transform ${SIZE_CLASS_NAMES[size]} ${className}`}
      transition={FAST_TRANSITION}
      whileHover={disabled ? undefined : { scale: 1.06, rotate: hoverRotate }}
      whileTap={disabled ? undefined : { scale: 0.96 }}
    >
      {icon}
    </motion.button>
  );
}
