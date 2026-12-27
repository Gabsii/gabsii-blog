import { withPayload } from '@payloadcms/next/withPayload'
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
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
