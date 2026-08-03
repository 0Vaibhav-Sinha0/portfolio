'use client';

import React from 'react';
import { cn } from '@/lib/cn';

interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  cols?: number | { mobile?: number; tablet?: number; desktop?: number };
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
}

const Grid: React.FC<GridProps> = ({
  cols = 3,
  gap = 'lg',
  className,
  children,
  ...props
}) => {
  const gapStyles = {
    sm: 'gap-md',
    md: 'gap-lg',
    lg: 'gap-2xl',
    xl: 'gap-3xl',
  };

  let colStyles = '';

  if (typeof cols === 'number') {
    colStyles = `grid-cols-1 md:grid-cols-2 lg:grid-cols-${cols}`;
  } else {
    const mobile = cols.mobile || 1;
    const tablet = cols.tablet || 2;
    const desktop = cols.desktop || 3;
    colStyles = `grid-cols-${mobile} md:grid-cols-${tablet} lg:grid-cols-${desktop}`;
  }

  return (
    <div
      className={cn('grid', colStyles, gapStyles[gap], className)}
      {...props}
    >
      {children}
    </div>
  );
};

Grid.displayName = 'Grid';

export { Grid };
