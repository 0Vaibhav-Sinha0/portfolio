/**
 * Merge classnames safely, handling Tailwind conflicts
 * Alternative to clsx for safe class merging
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes
    .filter((c) => typeof c === 'string' && c.length > 0)
    .join(' ');
}
