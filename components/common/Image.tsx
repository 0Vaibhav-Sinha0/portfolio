'use client';

import React from 'react';
import NextImage, { ImageProps as NextImageProps } from 'next/image';
import { cn } from '@/lib/cn';

interface ImageProps extends Omit<NextImageProps, 'alt'> {
  alt: string;
  caption?: string;
  rounded?: boolean;
  border?: boolean;
}

const Image: React.FC<ImageProps> = ({
  alt,
  caption,
  rounded = true,
  border = true,
  className,
  ...props
}) => {
  return (
    <figure className="w-full">
      <div
        className={cn(
          'relative w-full overflow-hidden bg-bg-tertiary',
          rounded && 'rounded-lg',
          border && 'border border-border-default'
        )}
      >
        <NextImage
          alt={alt}
          className={cn('w-full h-auto', className)}
          {...props}
        />
      </div>
      {caption && (
        <figcaption className="mt-md text-sm text-text-secondary text-center">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

Image.displayName = 'Image';

export { Image };
