export const SPRYKER_PATH = '/spryker-freelancer'

export const SPRYKER_OFFER_KEYS = ['development', 'upgrades', 'integrations', 'headless', 'performance', 'audit'] as const
export const SPRYKER_STACK_KEYS = ['spryker', 'backend', 'frontend', 'ai', 'infrastructure', 'quality'] as const
export const SPRYKER_AI_KEYS = ['context', 'agents', 'verification', 'quality'] as const
export const SPRYKER_FAQ_KEYS = ['rate', 'remote', 'start', 'contract', 'agencies', 'team', 'ai'] as const

type FaqKey = (typeof SPRYKER_FAQ_KEYS)[number]
type Translate = (key: string, values?: Record<string, string>) => string

/** The start-date answer quotes the CMS availability, or makes no claim without one. */
export function sprykerFaqAnswer(t: Translate, key: FaqKey, availability: string): string {
  if (key !== 'start') return t(`faq.${key}.answer`)

  return availability
    ? t('faq.start.answer', { availability: availability.replace(/[.!]+$/, '') })
    : t('faq.start.answerWithoutAvailability')
}
