'use client';

import React, { useState, useId } from 'react';
import { cn } from '@/lib/cn';

interface TooltipProps {
  content: string;
  children: React.ReactElement;
  position?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
}

const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  position = 'top',
  delay = 200,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null);
  const tooltipId = useId();

  const show = () => {
    const id = setTimeout(() => setIsVisible(true), delay);
    setTimeoutId(id);
  };

  const hide = () => {
    if (timeoutId) clearTimeout(timeoutId);
    setIsVisible(false);
  };

  const positionStyles = {
    top: 'bottom-full mb-md',
    bottom: 'top-full mt-md',
    left: 'right-full mr-md',
    right: 'left-full ml-md',
  };

  // Keyboard users trigger the same show/hide via focus/blur on the
  // wrapped element, and aria-describedby announces the tooltip content
  // to screen readers regardless of input method.
  const child = React.cloneElement(children, {
    'aria-describedby': isVisible ? tooltipId : undefined,
    onFocus: (e: React.FocusEvent) => {
      show();
      children.props.onFocus?.(e);
    },
    onBlur: (e: React.FocusEvent) => {
      hide();
      children.props.onBlur?.(e);
    },
  });

  return (
    <div
      className="relative inline-block"
      onMouseEnter={show}
      onMouseLeave={hide}
    >
      {child}
      {isVisible && (
        <div
          id={tooltipId}
          className={cn(
            'absolute px-md py-sm bg-bg-secondary text-text-secondary text-2xs rounded-md border border-border-default whitespace-nowrap pointer-events-none z-10 animate-fade-in',
            positionStyles[position]
          )}
          role="tooltip"
        >
          {content}
        </div>
      )}
    </div>
  );
};

Tooltip.displayName = 'Tooltip';

export { Tooltip };
