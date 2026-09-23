import { routing } from '@/i18n/routing'
import { SITE_URL } from '@/lib/markdown/site'

/** og:locale needs a territory, which the bare next-intl locale codes don't carry. */
export const OG_LOCALES: Record<string, string> = { en: 'en_US', de: 'de_AT' }

/**
 * `localePrefix: 'as-needed'` means the default locale (en) is served unprefixed,
 * every other locale lives under `/<locale>`.
 *
 * @param path a locale-less, leading-slash path (`/services`); `''` is the home page.
 */
export const localePath = (locale: string, path: string): string =>
  locale === routing.defaultLocale ? path || '/' : `/${locale}${path}`

/**
 * Self-referencing canonical plus the full hreflang set for a page.
 *
 * Google requires every page in an hreflang cluster to point its canonical at
 * itself — a `/de` page canonicalising to its English counterpart drops the
 * German URL from the index and voids the annotation.
 */
export const localeAlternates = (locale: string, path: string) => ({
  canonical: localePath(locale, path),
  languages: {
    ...Object.fromEntries(routing.locales.map((l) => [l, localePath(l, path)])),
    // shown to users whose language matches neither locale
    'x-default': localePath(routing.defaultLocale, path),
  },
})

/**
 * Next merges metadata one level deep only: a page that declares `openGraph` or
 * `twitter` replaces the layout's object outright instead of extending it. A page
 * that sets just a title and description that way silently drops `siteName`,
 * `og:locale`, `og:url`, `twitter:creator`, the `summary_large_image` card and —
 * because the inherited image hangs off the resolved parent object — the preview
 * image itself. Spread this rather than hand-rolling the two objects per page.
 *
 * A segment that uses it still needs its own `opengraph-image` file: the parent's
 * does not survive the override either.
 */
export const socialMetadata = (
  locale: string,
  path: string,
  {
    title,
    description,
    twitterDescription = description,
  }: { title: string; description: string; twitterDescription?: string },
) => ({
  openGraph: {
    type: 'website' as const,
    title,
    description,
    siteName: 'Gabsii',
    locale: OG_LOCALES[locale],
    alternateLocale: routing.locales
      .filter((l) => l !== locale)
      .map((l) => OG_LOCALES[l]),
    url: `${SITE_URL}${localePath(locale, path)}`,
  },
  twitter: {
    card: 'summary_large_image' as const,
    title,
    description: twitterDescription,
    creator: '@G4bsi',
  },
})
