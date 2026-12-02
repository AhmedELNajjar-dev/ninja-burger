'use client';

import React from 'react';
import { motion, HTMLMotionProps, useReducedMotion } from 'framer-motion';
import { CircleNotch } from '@phosphor-icons/react';
import { cn } from './cn';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'size' | 'children'> {
  children?: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  isLoading,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const shouldReduceMotion = useReducedMotion();

  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-xl transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ninja-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-[#000000] disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const variants: Record<ButtonVariant, string> = {
    primary: 'bg-ninja-red text-white hover:bg-ninja-red-dark',
    secondary: 'bg-ninja-yellow text-[#000000] hover:bg-ninja-yellow-light',
    outline: 'border border-white/15 text-white hover:border-white/40 hover:bg-white/5 bg-transparent',
    ghost: 'text-white/80 hover:text-white hover:bg-white/10',
    danger: 'bg-red-500/15 text-red-300 border border-red-500/30 hover:bg-red-500/25',
  };

  // B2 spacing: main button 8px vertical (py-2), 12px horizontal (px-3)
  const sizes: Record<ButtonSize, string> = {
    sm: 'button-sm py-1.5 px-3',
    md: 'button-md py-2 px-3',
    lg: 'button-lg py-3 px-4',
  };

  return (
    <motion.button
      whileTap={!disabled && !isLoading && !shouldReduceMotion ? { scale: 0.98 } : undefined}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <CircleNotch size={18} weight="bold" className="animate-spin shrink-0" />}
      {children}
    </motion.button>
  );
}
