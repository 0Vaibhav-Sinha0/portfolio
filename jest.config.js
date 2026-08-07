const nextJest = require('next/jest');

const createJestConfig = nextJest({
  dir: './',
});

/** @type {import('jest').Config} */
const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
  testPathIgnorePatterns: [
    '<rootDir>/node_modules/',
    '<rootDir>/.next/',
    '<rootDir>/tests/e2e/',
  ],
  // remark and its plugin ecosystem (remark-gfm, remark-html, unified,
  // etc.) ship as ESM-only packages. Jest's default transform ignores
  // everything under node_modules, so without this override any test
  // that imports the same markdown pipeline MarkdownContent.tsx uses
  // fails at parse time with "Cannot use import statement outside a
  // module" rather than a real assertion failure. Discovered by
  // actually running the suite, not by reading the code.
  transformIgnorePatterns: [
    '/node_modules/(?!(remark|remark-gfm|remark-html|remark-parse|remark-stringify|remark-rehype|rehype-|unified|unist-|mdast-|micromark|decode-named-character-reference|character-entities|property-information|hast-|space-separated-tokens|comma-separated-tokens|web-namespaces|zwitch|html-void-elements|trough|vfile|bail|is-plain-obj|trim-lines|ccount|escape-string-regexp|markdown-table|longest-streak)/)',
  ],
  collectCoverageFrom: [
    'components/**/*.{ts,tsx}',
    'lib/**/*.{ts,tsx}',
    '!**/*.d.ts',
    '!**/node_modules/**',
  ],
};

module.exports = createJestConfig(customJestConfig);
