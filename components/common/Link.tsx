'use client';

import React from 'react';
import NextLink from 'next/link';
import { cn } from '@/lib/cn';
import { ChevronRight } from 'lucide-react';

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  arrow?: boolean;
  external?: boolean;
  variant?: 'default' | 'muted';
  children: React.ReactNode;
}

const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  (
    {
      href,
      arrow = false,
      external = false,
      variant = 'default',
      className,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles = 'inline-flex items-center gap-sm font-medium transition-colors duration-fast';

    const variantStyles = {
      default: 'text-accent hover:text-accent-light',
      muted: 'text-text-secondary hover:text-text-primary',
    };

    const isExternal = external || href.startsWith('http');

    const Component = isExternal ? 'a' : NextLink;

    return (
      <Component
        ref={ref}
        href={href}
        className={cn(baseStyles, variantStyles[variant], className)}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        {...props}
      >
        {children}
        {arrow && <ChevronRight size={16} className="ml-sm" />}
      </Component>
    );
  }
);

Link.displayName = 'Link';

export { Link };
