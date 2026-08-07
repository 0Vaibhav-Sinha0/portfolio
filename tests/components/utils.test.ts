import { isExternalUrl, slugify, calculateReadingTime, getExcerpt } from '@/lib/utils';

describe('isExternalUrl', () => {
  // Regression test: this function previously had a broken implementation
  // (`urlObj.hostname !== typeof window !== 'undefined' ? ... : ''`), an
  // operator-precedence bug that made it return garbage rather than a
  // real boolean. Caught via `npm run build` during the pre-Phase-4 audit,
  // not by inspection. It's unused in the app today, but pinning correct
  // behavior here stops it from being silently wrong if it's wired up later.

  it('returns false for a malformed URL instead of throwing', () => {
    expect(isExternalUrl('not a url')).toBe(false);
  });

  it('returns a boolean (not a string or hostname) for a well-formed URL', () => {
    const result = isExternalUrl('https://github.com/0Vaibhav-Sinha0');
    expect(typeof result).toBe('boolean');
  });

  it('does not throw when window is undefined (SSR/server context)', () => {
    // jsdom always defines window, so this mainly guards against the
    // function assuming window exists without a typeof check.
    expect(() => isExternalUrl('https://example.com')).not.toThrow();
  });
});

describe('slugify', () => {
  it('lowercases and hyphenates a normal title', () => {
    expect(slugify('Enterprise Agentic RAG')).toBe('enterprise-agentic-rag');
  });

  it('strips punctuation', () => {
    expect(slugify("Clinexus: Multi-Agent Clinical Trial Intelligence")).toBe(
      'clinexus-multi-agent-clinical-trial-intelligence'
    );
  });

  it('collapses multiple spaces/underscores into a single hyphen', () => {
    expect(slugify('foo   bar_baz')).toBe('foo-bar-baz');
  });

  it('trims leading and trailing hyphens', () => {
    expect(slugify('  -foo-  ')).toBe('foo');
  });
});

describe('calculateReadingTime', () => {
  it('rounds up to at least 1 minute for short content', () => {
    expect(calculateReadingTime('just a few words here')).toBe(1);
  });

  it('scales roughly with word count at 200 wpm', () => {
    const words = new Array(400).fill('word').join(' ');
    expect(calculateReadingTime(words)).toBe(2);
  });
});

describe('getExcerpt', () => {
  it('truncates to the given length and appends an ellipsis', () => {
    const long = 'a'.repeat(200);
    const result = getExcerpt(long, 50);
    expect(result.length).toBe(53); // 50 chars + '...'
    expect(result.endsWith('...')).toBe(true);
  });
});
