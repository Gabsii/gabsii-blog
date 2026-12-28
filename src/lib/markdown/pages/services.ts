import { getTranslations } from 'next-intl/server'

import { getAvailability } from '@/lib/availability'

import { joinSections, type MarkdownDocument } from '../document'
import { canonicalPath, type MarkdownLocale } from '../routes'
import { SITE_URL } from '../site'

/** Matches the accordion order. */
const SERVICE_ORDER = [1, 4, 3, 2]

type Translator = Awaited<ReturnType<typeof getTranslations>>

function tags(t: Translator, key: string): string[] {
  const raw = t.raw(key)

  return Array.isArray(raw) ? raw.map(String) : []
}

export async function buildServicesDocument(locale: MarkdownLocale): Promise<MarkdownDocument> {
  const [t, { text: availability }] = await Promise.all([
    getTranslations({ locale, namespace: 'Services' }),
    getAvailability(locale),
  ])

  const services = SERVICE_ORDER.map((index) => {
    const serviceTags = tags(t, `service${index}Tags`)

    return joinSections(
      `### ${t(`service${index}Title`)}`,
      t(`service${index}Description`),
      serviceTags.length ? `**Stack:** ${serviceTags.join(', ')}` : null,
    )
  })

  const steps = [1, 2, 3, 4].map(
    (index) => `${index}. **${t(`step${index}Title`)}** — ${t(`step${index}Description`)}`,
  )

  return {
    title: t('heroHeadline'),
    description: (await getTranslations({ locale, namespace: 'Meta' }))('servicesDescription'),
    path: canonicalPath(locale, 'services'),
    locale,
    body: joinSections(
      `**${t('heroEyebrow')}**`,
      t('heroSubheadline'),
      `## ${t('servicesLabel')}`,
      ...services,
      `## ${t('processHeadline')}`,
      steps.join('\n'),
      `## ${t('testimonialLabel')}`,
      // The translated author string already carries its own em dash.
      `> ${t('testimonialQuote')}\n>\n> ${t('testimonialAuthor').replace(/^[—–-]\s*/, '— ')}`,
      `## ${t('ctaHeadline')}`,
      availability ? t('ctaSubheadline', { availability }) : t('ctaSubheadlineWithoutAvailability'),
      `[${t('ctaButton')}](${SITE_URL}${canonicalPath(locale, 'contact')})`,
    ),
  }
}
