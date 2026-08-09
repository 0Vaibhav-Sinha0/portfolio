/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // swcMinify was removed as a config option in Next.js 15 (SWC
  // minification is the default now, this key just emits a warning).
  poweredByHeader: false,
  
  /* Image optimization */
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  /* Headers for performance and security */
  async headers() {
    return [
      {
        // Next.js's own build output under /_next/static/* is
        // content-hashed (the filename changes when the content
        // changes), so it's genuinely safe to cache forever.
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },
      {
        // The previous config used source: '/:path*' here, which matches
        // every route on the site — including every HTML page. That
        // meant a visitor's browser (and any CDN edge) would cache the
        // About/Projects/Resume/etc. pages for a full year as
        // "immutable", so a future content update or bug fix wouldn't
        // actually reach anyone with a cached copy until the cache
        // expired, regardless of redeploying. Caught during a pre-
        // deploy audit by actually inspecting response headers from a
        // running server, not from reading the config file. Static
        // assets in /public (images, favicon, robots.txt) get a short
        // revalidate window instead — still cacheable, but not "trust
        // this forever".
        source: '/((?!_next/static).*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate'
          }
        ]
      },
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-cache, no-store, must-revalidate'
          }
        ]
      }
    ];
  },

  /* Redirects (for future domain migration) */
  async redirects() {
    return [];
  },

  /* Rewrites */
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: [],
    };
  },

  /* Environment variables */
  env: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio.example',
    NEXT_PUBLIC_GITHUB_URL: 'https://github.com/0Vaibhav-Sinha0',
  },

  /* Webpack configuration */
  webpack: (config, { isServer }) => {
    return config;
  },
};

module.exports = nextConfig;
