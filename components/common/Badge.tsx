'use client';

import React from 'react';
import { cn } from '@/lib/cn';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'accent' | 'success' | 'warning' | 'critical';
  size?: 'sm' | 'md';
  children: React.ReactNode;
}

const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  size = 'md',
  className,
  children,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-md whitespace-nowrap';

  const variantStyles = {
    default: 'bg-bg-tertiary text-text-primary border border-border-default',
    accent:
      'bg-accent/10 text-accent border border-accent/30 hover:bg-accent/20 transition-colors',
    success:
      'bg-semantic-success/10 text-semantic-success border border-semantic-success/30',
    warning:
      'bg-semantic-warning/10 text-semantic-warning border border-semantic-warning/30',
    critical:
      'bg-semantic-critical/10 text-semantic-critical border border-semantic-critical/30',
  };

  const sizeStyles = {
    sm: 'px-md py-sm text-2xs',
    md: 'px-lg py-md text-xs',
  };

  return (
    <span
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};

Badge.displayName = 'Badge';

export { Badge };
