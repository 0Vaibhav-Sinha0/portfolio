import skillsData from '@/content/skills.json';

describe('content/skills.json — data integrity', () => {
  const { _source_note, ...categories } = skillsData as Record<
    string,
    string[] | string
  >;

  it('retains a _source_note documenting that this is sourced, not guessed', () => {
    // Regression guard: an earlier version of this file was a generic
    // 72-skill "AI engineer" list invented with no sourcing at all - the
    // same root problem as the fabricated projects. Rebuilt from actual
    // requirements.txt files across the 3 real repos. This note is the
    // one thing standing between "sourced" and "guessed again" for future
    // edits, so its presence is asserted directly.
    expect(typeof _source_note).toBe('string');
    expect((_source_note as string).length).toBeGreaterThan(20);
  });

  it('does not contain skills with zero evidence in the 3 real repos', () => {
    // These specific items were in the original fabricated skills.json
    // and were removed for lack of any evidence in requirements.txt or
    // READMEs across production-grade-rag, network-security, and
    // clinexus. If one reappears, it should be because it was verified
    // again — not silently pasted back in.
    const serialized = JSON.stringify(categories).toLowerCase();
    const shouldNotContain = [
      'gradcam',
      'kubernetes',
      'pinecone',
      'xgboost',
      'django',
      'gans',
      'vision-language',
    ];
    for (const term of shouldNotContain) {
      expect(serialized).not.toContain(term);
    }
  });

  it('every category is a non-empty array of non-empty strings', () => {
    for (const [key, value] of Object.entries(categories)) {
      expect(Array.isArray(value)).toBe(true);
      const arr = value as string[];
      expect(arr.length).toBeGreaterThan(0);
      for (const skill of arr) {
        expect(typeof skill).toBe('string');
        expect(skill.length).toBeGreaterThan(0);
      }
    }
  });

  it('has no duplicate skills within a single category', () => {
    for (const [key, value] of Object.entries(categories)) {
      const arr = value as string[];
      expect(new Set(arr).size).toBe(arr.length);
    }
  });
});
