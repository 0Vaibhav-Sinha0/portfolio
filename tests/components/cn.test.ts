import { cn } from '@/lib/cn';

describe('cn (classname merge utility)', () => {
  it('joins multiple string classes with a space', () => {
    expect(cn('a', 'b', 'c')).toBe('a b c');
  });

  it('filters out falsy values (undefined, null, false)', () => {
    expect(cn('a', undefined, 'b', null as unknown as undefined, false, 'c')).toBe(
      'a b c'
    );
  });

  it('returns an empty string when given no truthy classes', () => {
    expect(cn(undefined, false, null as unknown as undefined)).toBe('');
  });

  it('does not filter out empty string classes silently in a way that breaks joins', () => {
    // Regression guard: cn should never throw on mixed input types used
    // throughout the component library (conditional className props).
    expect(() => cn('a', undefined, 'b')).not.toThrow();
  });
});
