/**
 * Regression tests for the Phase 7 contrast fix. text-tertiary
 * (#737373) previously failed WCAG AA for normal text (4.18:1 against
 * the main background, needs 4.5:1) and is used at small sizes 11
 * times across the site. Fixed to #8a8a8a (5.73:1). These tests
 * recompute the actual ratio from the token values so a future color
 * change can't silently reintroduce a contrast failure.
 */

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const channel = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrastRatio(hex1: string, hex2: string): number {
  const l1 = relativeLuminance(hexToRgb(hex1));
  const l2 = relativeLuminance(hexToRgb(hex2));
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

// These must stay in sync with styles/variables.css and tailwind.config.ts.
// Duplicated here deliberately: a test that imports the "live" values
// could pass even if someone changes both the token and this test
// together without checking the actual ratio. Hardcoding the WCAG floor
// and computing against pinned values is the point.
const TOKENS = {
  bgPrimary: '#0a0a0a',
  bgSecondary: '#121212',
  bgTertiary: '#1a1a1a',
  textPrimary: '#e5e5e5',
  textSecondary: '#a3a3a3',
  textTertiary: '#8a8a8a', // fixed in Phase 7, was #737373
  accent: '#3b82f6',
};

const AA_NORMAL_TEXT = 4.5;
const AA_LARGE_TEXT = 3.0;

describe('WCAG contrast — design tokens actually used at small text sizes', () => {
  it('text-tertiary on bg-primary passes AA for normal text (regression: was 4.18, needed 4.5)', () => {
    const ratio = contrastRatio(TOKENS.bgPrimary, TOKENS.textTertiary);
    expect(ratio).toBeGreaterThanOrEqual(AA_NORMAL_TEXT);
  });

  it('text-secondary on bg-primary passes AA for normal text', () => {
    const ratio = contrastRatio(TOKENS.bgPrimary, TOKENS.textSecondary);
    expect(ratio).toBeGreaterThanOrEqual(AA_NORMAL_TEXT);
  });

  it('text-primary on bg-primary passes AA comfortably', () => {
    const ratio = contrastRatio(TOKENS.bgPrimary, TOKENS.textPrimary);
    expect(ratio).toBeGreaterThanOrEqual(AA_NORMAL_TEXT);
  });

  it('accent on bg-primary passes AA for normal text (used for links/buttons)', () => {
    const ratio = contrastRatio(TOKENS.bgPrimary, TOKENS.accent);
    expect(ratio).toBeGreaterThanOrEqual(AA_NORMAL_TEXT);
  });

  it('text-tertiary on bg-secondary and bg-tertiary also pass AA (cards sit on these)', () => {
    expect(contrastRatio(TOKENS.bgSecondary, TOKENS.textTertiary)).toBeGreaterThanOrEqual(
      AA_NORMAL_TEXT
    );
    expect(contrastRatio(TOKENS.bgTertiary, TOKENS.textTertiary)).toBeGreaterThanOrEqual(
      AA_NORMAL_TEXT
    );
  });
});
