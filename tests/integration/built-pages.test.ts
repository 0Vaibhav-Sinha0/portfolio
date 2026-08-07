import fs from 'fs';
import path from 'path';

/**
 * This is a build-output integration test rather than a unit test.
 *
 * Why: MarkdownContent.tsx uses remark/remark-gfm/remark-html, which are
 * ESM-only packages. next/jest's own source explicitly states "Custom
 * config can append to transformIgnorePatterns but not modify it" - its
 * default '/node_modules/' blanket-ignore rule always takes precedence,
 * so there is no supported way to get Jest to transform these packages
 * for a true unit test of the conversion pipeline in this project's
 * setup (Next.js 14.2 / next/jest). Discovered by actually trying it,
 * not assumed.
 *
 * Rather than mock the pipeline (which could silently drift from what
 * actually ships) or fight the framework further, this test checks the
 * REAL output of `npm run build` - the same static HTML a visitor
 * actually receives - for the exact bug this pipeline exists to fix:
 * the project detail page template used to ship literal placeholder
 * text like "[Project problem statement, context...]" because the real
 * case-study markdown was never wired up to render.
 *
 * Requires `npm run build` to have been run first (produces .next/).
 * Skips gracefully with a clear message if the build output isn't
 * present, rather than failing confusingly.
 */

const NEXT_BUILD_DIR = path.join(process.cwd(), '.next', 'server', 'app', 'projects');
const buildExists = fs.existsSync(NEXT_BUILD_DIR);

const describeOrSkip = buildExists ? describe : describe.skip;

describeOrSkip('built project pages — real content renders, no placeholders (requires npm run build)', () => {
  const projects = [
    { slug: 'production-rag', mustContain: ['NeMo Guardrails', 'Redis semantic cache'] },
    { slug: 'security-pipeline', mustContain: ['Scikit-learn', 'educational project'] },
    { slug: 'clinical-trials', mustContain: ['Missing Results', 'pgvector'] },
  ];

  it.each(projects)('$slug.html exists in the build output', ({ slug }) => {
    const filePath = path.join(NEXT_BUILD_DIR, `${slug}.html`);
    expect(fs.existsSync(filePath)).toBe(true);
  });

  it.each(projects)(
    '$slug.html contains real, project-specific content',
    ({ slug, mustContain }) => {
      const filePath = path.join(NEXT_BUILD_DIR, `${slug}.html`);
      const html = fs.readFileSync(filePath, 'utf-8');
      for (const phrase of mustContain) {
        expect(html).toContain(phrase);
      }
    }
  );

  it.each(projects)(
    '$slug.html contains none of the known placeholder strings from the old broken template',
    ({ slug }) => {
      const filePath = path.join(NEXT_BUILD_DIR, `${slug}.html`);
      const html = fs.readFileSync(filePath, 'utf-8');
      expect(html).not.toContain('[Project problem statement');
      expect(html).not.toContain('would be an SVG or image');
      expect(html).not.toContain('In full implementation');
      expect(html).not.toContain('[Detailed explanation');
      expect(html).not.toContain('[Specific lesson');
    }
  );

  it('every project page has exactly one h1', () => {
    for (const { slug } of projects) {
      const filePath = path.join(NEXT_BUILD_DIR, `${slug}.html`);
      const html = fs.readFileSync(filePath, 'utf-8');
      const h1Matches = html.match(/<h1[\s>]/g) || [];
      expect(h1Matches.length).toBe(1);
    }
  });

  it('every project page has the sourcing transparency line', () => {
    for (const { slug } of projects) {
      const filePath = path.join(NEXT_BUILD_DIR, `${slug}.html`);
      const html = fs.readFileSync(filePath, 'utf-8');
      expect(html).toContain('sourced from the repository');
    }
  });
});

if (!buildExists) {
  // eslint-disable-next-line jest/no-standalone-expect
  it('build output check skipped — run `npm run build` first to enable it', () => {
    expect(true).toBe(true);
  });
}
