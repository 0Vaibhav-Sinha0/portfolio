import React from 'react';
import { cn } from '@/lib/cn';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  padded?: boolean;
  centered?: boolean;
  /** Heading level for the title — defaults to h2. Use h1 only for a
   * page's single primary heading (typically the first Section on a
   * top-level page that has no other h1). */
  headingLevel?: 1 | 2 | 3;
}

const Section: React.FC<SectionProps> = ({
  title,
  subtitle,
  children,
  padded = true,
  centered = false,
  headingLevel = 2,
  className,
  ...props
}) => {
  const HeadingTag = `h${headingLevel}` as 'h1' | 'h2' | 'h3';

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
            <HeadingTag className="text-3xl md:text-4xl font-bold mb-md">
              {title}
            </HeadingTag>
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
