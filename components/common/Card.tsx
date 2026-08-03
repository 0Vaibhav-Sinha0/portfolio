'use client';

import React from 'react';
import { cn } from '@/lib/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  elevation?: 'none' | 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({
  hover = true,
  elevation = 'sm',
  className,
  children,
  ...props
}) => {
  const baseStyles =
    'rounded-lg border border-border-default bg-bg-secondary transition-all duration-fast';

  const hoverStyles = hover
    ? 'hover:border-border-default/60 hover:shadow-lg hover:shadow-black/20'
    : '';

  const elevationStyles = {
    none: 'shadow-none',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
  };

  return (
    <div
      className={cn(baseStyles, elevationStyles[elevation], hoverStyles, className)}
      {...props}
    >
      {children}
    </div>
  );
};

Card.displayName = 'Card';

export { Card };
