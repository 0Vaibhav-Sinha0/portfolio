'use client';

import React from 'react';
import { cn } from '@/lib/cn';

interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'accent';
  size?: '2xs' | 'xs' | 'sm' | 'base' | 'lg' | 'xl';
  children: React.ReactNode;
}

const Text: React.FC<TextProps> = ({
  variant = 'primary',
  size = 'base',
  className,
  children,
  ...props
}) => {
  const variantStyles = {
    primary: 'text-text-primary',
    secondary: 'text-text-secondary',
    tertiary: 'text-text-tertiary',
    accent: 'text-accent',
  };

  const sizeStyles = {
    '2xs': 'text-2xs',
    xs: 'text-xs',
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
  };

  return (
    <p
      className={cn(variantStyles[variant], sizeStyles[size], className)}
      {...props}
    >
      {children}
    </p>
  );
};

Text.displayName = 'Text';

export { Text };
