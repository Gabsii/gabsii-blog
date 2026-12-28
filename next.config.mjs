import { withPayload } from '@payloadcms/next/withPayload'
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

// HSTS comes from Vercel. The CSP leaves out script-src: the inline theme script
// would need a nonce, and nonces force dynamic rendering on every route.
const SECURITY_HEADERS = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
  },
  {
    key: 'Content-Security-Policy',
    value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; upgrade-insecure-requests",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Cache optimized images for 31 days (Next 16 default: 4 hours). This cache
    // can't be purged, which is fine here: Payload gives every upload a new
    // filename, so a changed image gets a new URL.
    minimumCacheTTL: 2678400,
    // Next 16 rejects local image URLs with a query string unless the exact
    // query is listed here. Payload's S3 storage appends `?prefix=<env>/media/`
    // (see the `prefix` in payload.config.ts), and a document keeps the prefix
    // it was uploaded with, so both environments' values have to be allowed.
    localPatterns: [
      { pathname: '/**', search: '' },
      ...['production', 'development'].map((env) => ({
        pathname: '/api/media/file/**',
        search: `?${new URLSearchParams({ prefix: `${env}/media/` })}`,
      })),
    ],
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: SECURITY_HEADERS,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://eu-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://eu.i.posthog.com/:path*",
      },
      {
        source: "/ingest/decide",
        destination: "https://eu.i.posthog.com/decide",
      },
    ];
  },
  // This is required to support PostHog trailing slash API requests
  skipTrailingSlashRedirect: true,
}

export default withPayload(withNextIntl(nextConfig));
