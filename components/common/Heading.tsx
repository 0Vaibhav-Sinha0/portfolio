'use client';

import React from 'react';
import { cn } from '@/lib/cn';

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
}

const Heading: React.FC<HeadingProps> = ({
  level,
  className,
  children,
  ...props
}) => {
  const sizeStyles = {
    1: 'text-5xl font-bold',
    2: 'text-4xl font-bold',
    3: 'text-3xl font-bold',
    4: 'text-2xl font-bold',
    5: 'text-xl font-semibold',
    6: 'text-lg font-semibold',
  };

  const Component = `h${level}` as const;

  return React.createElement(
    Component,
    {
      className: cn(sizeStyles[level], className),
      ...props,
    },
    children
  );
};

Heading.displayName = 'Heading';

export { Heading };
