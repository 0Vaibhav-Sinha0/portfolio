/**
 * Regression test for a real pre-deploy bug: next.config.js documents
 * NEXT_PUBLIC_SITE_URL as the way to set a real production domain, but
 * lib/constants.ts's SITE_CONFIG.url was hardcoded to the placeholder
 * and ignored the env var entirely. Since SITE_CONFIG.url drives
 * metadataBase, the canonical link, and every Open Graph URL across the
 * site, this meant even setting the env var correctly on a real
 * deployment would have silently kept emitting the placeholder domain
 * everywhere. Caught during a pre-deploy audit, not by inspection.
 *
 * Jest modules are cached, so each test that needs a different env var
 * value must reset the module registry before re-importing.
 */

describe('SITE_CONFIG.url — respects NEXT_PUBLIC_SITE_URL', () => {
  const ORIGINAL_ENV = process.env.NEXT_PUBLIC_SITE_URL;

  afterEach(() => {
    if (ORIGINAL_ENV === undefined) {
      delete process.env.NEXT_PUBLIC_SITE_URL;
    } else {
      process.env.NEXT_PUBLIC_SITE_URL = ORIGINAL_ENV;
    }
    jest.resetModules();
  });

  it('falls back to the placeholder domain when the env var is unset', () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    jest.resetModules();
    const { SITE_CONFIG } = require('@/lib/constants');
    expect(SITE_CONFIG.url).toBe('https://portfolio.example');
  });

  it('uses the real domain from NEXT_PUBLIC_SITE_URL when it is set', () => {
    process.env.NEXT_PUBLIC_SITE_URL = 'https://vaibhavsinha.dev';
    jest.resetModules();
    const { SITE_CONFIG } = require('@/lib/constants');
    expect(SITE_CONFIG.url).toBe('https://vaibhavsinha.dev');
  });
});
