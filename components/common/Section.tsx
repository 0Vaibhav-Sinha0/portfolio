'use client';

import React from 'react';
import { cn } from '@/lib/cn';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  padded?: boolean;
  centered?: boolean;
}

const Section: React.FC<SectionProps> = ({
  title,
  subtitle,
  children,
  padded = true,
  centered = false,
  className,
  ...props
}) => {
  return (
    <section
      className={cn(
        'w-full',
        padded && 'py-2xl md:py-3xl px-lg md:px-3xl',
        className
      )}
      {...props}
    >
      <div className={cn('mx-auto max-w-content', centered && 'text-center')}>
        {title && (
          <div className="mb-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-md">{title}</h2>
            {subtitle && (
              <p className="text-text-secondary text-lg">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

Section.displayName = 'Section';

export { Section };
