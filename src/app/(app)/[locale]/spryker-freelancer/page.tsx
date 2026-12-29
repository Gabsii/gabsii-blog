import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import AiPipeline from '@/components/AiPipeline/AiPipeline'
import Button from '@/components/Atoms/Button'
import CtaBand from '@/components/CtaBand/CtaBand'
import Section from '@/components/Atoms/Section'
import { BreadcrumbJsonLd, FaqJsonLd, ServiceJsonLd } from '@/components/JsonLd'
import ProfileFacts from '@/components/ProfileFacts/ProfileFacts'
import { Link } from '@/i18n/navigation'
import { getAvailability } from '@/lib/availability'
import { SITE_URL } from '@/lib/markdown/site'
import { localeAlternates, localePath, socialMetadata } from '@/lib/seo'

import {
  SPRYKER_AI_KEYS as AI_KEYS,
  SPRYKER_FAQ_KEYS as FAQ_KEYS,
  SPRYKER_OFFER_KEYS as OFFER_KEYS,
  SPRYKER_PATH as PATH,
  SPRYKER_STACK_KEYS as STACK_KEYS,
  sprykerFaqAnswer,
} from '@/lib/spryker'

export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> },
): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Meta' })

  return {
    title: t('sprykerTitle'),
    description: t('sprykerDescription'),
    alternates: localeAlternates(locale, PATH),
    ...socialMetadata(locale, PATH, {
      title: t('sprykerTitle'),
      description: t('sprykerDescription'),
    }),
  }
}

export default async function SprykerFreelancer(
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params
  setRequestLocale(locale)

  const [t, { text: availability }] = await Promise.all([
    getTranslations('Spryker'),
    getAvailability(locale),
  ])
  const pageUrl = `${SITE_URL}${localePath(locale, PATH)}`

  const offers = OFFER_KEYS.map((key) => ({
    key,
    title: t(`offers.${key}.title`),
    description: t(`offers.${key}.description`),
  }))
  const faqs = FAQ_KEYS.map((key) => ({
    question: t(`faq.${key}.question`),
    answer: sprykerFaqAnswer(t, key, availability),
  }))

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: 'Home', url: `${SITE_URL}${localePath(locale, '')}` },
        { name: t('breadcrumb'), url: pageUrl },
      ]} />
      <ServiceJsonLd
        url={pageUrl}
        services={offers.map((offer) => ({
          name: offer.title,
          description: offer.description,
          serviceType: 'Spryker Development',
        }))}
      />
      <FaqJsonLd items={faqs} />

      <Section className="mt-20 lg:mt-0 pt-16 lg:pt-32 pb-8 lg:pb-12">
        <p className="font-suisse font-medium text-sm uppercase tracking-widest text-grey mb-6">
          {t('eyebrow')}
        </p>
        <h1 className="font-piazzolla font-light text-5xl lg:text-8xl leading-none mb-8">
          {t('headline')}
        </h1>
        <p className="font-suisse font-light text-xl lg:text-2xl max-w-3xl leading-relaxed">
          {t('subheadline')}
        </p>
        <div className="mt-10 w-full lg:w-80">
          <Link href="/contact">
            <Button as="span">{t('ctaPrimary')} →</Button>
          </Link>
        </div>
      </Section>

      <ProfileFacts className="pt-0 lg:pt-0" />

      <Section className="py-16 lg:py-24">
        <h2 className="font-piazzolla font-light text-4xl lg:text-6xl mb-12">{t('offersHeadline')}</h2>
        <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 border-t-2 border-secondary">
          {offers.map((offer) => (
            <li key={offer.key} className="py-8 border-b border-secondary/20">
              <h3 className="font-suisse font-medium text-lg uppercase tracking-widest mb-3">{offer.title}</h3>
              <p className="font-suisse font-light leading-relaxed">{offer.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="pt-0 lg:pt-0 pb-16 lg:pb-24 lg:px-0">
        <h2 className="font-piazzolla font-light text-4xl lg:text-6xl mb-8">{t('ai.headline')}</h2>
        <p className="font-suisse font-light text-lg lg:text-xl max-w-3xl leading-relaxed mb-12">{t('ai.intro')}</p>
        <AiPipeline
          steps={AI_KEYS.map((key) => ({
            key,
            title: t(`ai.points.${key}.title`),
            description: t(`ai.points.${key}.description`),
          }))}
          final={{ title: t('ai.final.title'), description: t('ai.final.description') }}
        />
        <p className="mt-12 font-suisse font-light text-sm max-w-3xl leading-relaxed text-grey">{t('ai.note')}</p>
      </Section>

      <section className="bg-secondary text-primary">
        <Section as="div" className="py-16 lg:py-24">
          <h2 className="font-piazzolla font-light text-4xl lg:text-6xl mb-12">{t('stackHeadline')}</h2>
          <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {STACK_KEYS.map((key) => (
              <div key={key}>
                <dt className="font-suisse font-medium text-sm uppercase tracking-widest text-primary/60 mb-4">
                  {t(`stack.${key}.label`)}
                </dt>
                <dd>
                  <ul className="font-suisse font-light space-y-1">
                    {(t.raw(`stack.${key}.items`) as string[]).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      </section>

      <Section className="py-16 lg:py-24">
        <h2 className="font-suisse font-medium text-sm uppercase tracking-widest text-grey mb-6">
          {t('referenceLabel')}
        </h2>
        <p className="font-piazzolla font-light text-3xl lg:text-5xl leading-snug max-w-4xl mb-8">
          {t('referenceText')}
        </p>
        <Link href="/projects/shopflix" className="font-suisse underline underline-offset-4 hover:no-underline">
          {t('referenceLink')} →
        </Link>
      </Section>

      <Section className="py-16 lg:py-24">
        <h2 className="font-piazzolla font-light text-4xl lg:text-6xl mb-12">{t('faqHeadline')}</h2>
        <div className="flex flex-col gap-4">
          {faqs.map((faq) => (
            <details key={faq.question} className="group hard-lift border-2 border-secondary bg-primary">
              <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden px-5 py-4 flex items-center justify-between gap-6 font-suisse font-medium text-lg transition-colors duration-150 group-open:bg-secondary group-open:text-primary">
                <h3>{faq.question}</h3>
                <span aria-hidden="true" className="text-2xl leading-none transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="border-t-2 border-secondary px-5 py-5 font-suisse font-light leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <CtaBand headline={t('ctaHeadline')} text={t('ctaSubheadline')} cta={t('ctaPrimary')} />
    </>
  )
}
