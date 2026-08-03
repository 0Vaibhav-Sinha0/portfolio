'use client';

import React, { forwardRef } from 'react';
import { cn } from '@/lib/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  loading?: boolean;
  children: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      icon,
      loading = false,
      className,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    /* Base styles */
    const baseStyles =
      'inline-flex items-center justify-center font-medium rounded-md transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary disabled:opacity-50 disabled:cursor-not-allowed';

    /* Variant styles */
    const variantStyles = {
      primary:
        'bg-accent text-bg-primary hover:bg-accent-light active:bg-accent-dark',
      secondary:
        'bg-bg-secondary text-text-primary border border-border-default hover:bg-bg-tertiary',
      ghost:
        'text-text-primary hover:bg-bg-secondary border border-border-default',
    };

    /* Size styles */
    const sizeStyles = {
      sm: 'px-md py-sm text-sm gap-sm',
      md: 'px-lg py-md text-base gap-md',
      lg: 'px-xl py-lg text-lg gap-lg',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {loading ? (
          <>
            <span className="inline-flex h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent" />
            <span>{children}</span>
          </>
        ) : (
          <>
            {icon && <span>{icon}</span>}
            <span>{children}</span>
          </>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
