import { getTranslations } from 'next-intl/server'

import { getAvailability } from '@/lib/availability'
import { PROFILE_FACT_KEYS } from '@/lib/profile'
import {
  SPRYKER_AI_KEYS,
  SPRYKER_FAQ_KEYS,
  SPRYKER_OFFER_KEYS,
  SPRYKER_STACK_KEYS,
  sprykerFaqAnswer,
} from '@/lib/spryker'

import { joinSections, type MarkdownDocument } from '../document'
import { canonicalPath, type MarkdownLocale } from '../routes'
import { SITE_URL } from '../site'

function list(raw: unknown): string[] {
  return Array.isArray(raw) ? raw.map(String) : []
}

export async function buildSprykerDocument(locale: MarkdownLocale): Promise<MarkdownDocument> {
  const [t, tMeta, tFacts, { text: availability }] = await Promise.all([
    getTranslations({ locale, namespace: 'Spryker' }),
    getTranslations({ locale, namespace: 'Meta' }),
    getTranslations({ locale, namespace: 'ProfileFacts' }),
    getAvailability(locale),
  ])

  const facts = PROFILE_FACT_KEYS.map(
    (key) => `- **${tFacts(`${key}Label`)}:** ${tFacts(key)}`,
  )
  if (availability) facts.push(`- **${tFacts('availabilityLabel')}:** ${availability}`)

  const offers = SPRYKER_OFFER_KEYS.map(
    (key) => `### ${t(`offers.${key}.title`)}\n\n${t(`offers.${key}.description`)}`,
  )

  const ai = SPRYKER_AI_KEYS.map(
    (key) => `### ${t(`ai.points.${key}.title`)}\n\n${t(`ai.points.${key}.description`)}`,
  )

  const stack = SPRYKER_STACK_KEYS.map(
    (key) => `- **${t(`stack.${key}.label`)}:** ${list(t.raw(`stack.${key}.items`)).join(', ')}`,
  )

  const faq = SPRYKER_FAQ_KEYS.map(
    (key) => `### ${t(`faq.${key}.question`)}\n\n${sprykerFaqAnswer(t, key, availability)}`,
  )

  return {
    title: t('headline'),
    description: tMeta('sprykerDescription'),
    path: canonicalPath(locale, 'spryker-freelancer'),
    locale,
    body: joinSections(
      `**${t('eyebrow')}**`,
      t('subheadline'),
      `## ${tFacts('heading')}`,
      facts.join('\n'),
      `## ${t('offersHeadline')}`,
      ...offers,
      `## ${t('ai.headline')}`,
      t('ai.intro'),
      ...ai,
      `### ${t('ai.final.title')}\n\n${t('ai.final.description')}`,
      t('ai.note'),
      `## ${t('stackHeadline')}`,
      stack.join('\n'),
      `## ${t('referenceLabel')}`,
      `${t('referenceText')} [${t('referenceLink')}](${SITE_URL}${canonicalPath(locale, 'projects/shopflix')})`,
      `## ${t('faqHeadline')}`,
      ...faq,
      `## ${t('ctaHeadline')}`,
      t('ctaSubheadline'),
      `[${t('ctaPrimary')}](${SITE_URL}${canonicalPath(locale, 'contact')})`,
    ),
  }
}
