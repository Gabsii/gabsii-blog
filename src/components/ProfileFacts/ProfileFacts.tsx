import {
  RiMapPinLine,
  RiTranslate2,
  RiVerifiedBadgeLine,
  type RemixiconComponentType,
} from '@remixicon/react'
import { getLocale, getTranslations } from 'next-intl/server'

import Section from '@/components/Atoms/Section'
import { Link } from '@/i18n/navigation'
import { getAvailability } from '@/lib/availability'
import { cn } from '~/util/cn'

const ICON_FACTS: { key: 'certification' | 'workMode' | 'languages'; Icon: RemixiconComponentType }[] = [
  { key: 'certification', Icon: RiVerifiedBadgeLine },
  { key: 'workMode', Icon: RiMapPinLine },
  { key: 'languages', Icon: RiTranslate2 },
]

const TILE = 'bg-primary p-6 lg:p-8 flex flex-col'
const LABEL = 'font-suisse font-medium text-xs uppercase tracking-widest text-grey'

// Grid lines are the 1px gap over bg-secondary.
export default async function ProfileFacts(
  { className, linkToProfile = false }: { className?: string; linkToProfile?: boolean },
) {
  const locale = await getLocale()
  const [t, { text: availability }] = await Promise.all([
    getTranslations('ProfileFacts'),
    getAvailability(locale),
  ])

  return (
    <Section className={cn('py-12 lg:py-16 lg:px-0', className)} aria-labelledby="profile-facts-heading">
      <h2 id="profile-facts-heading" className="font-suisse font-medium text-sm uppercase tracking-widest text-grey mb-8">
        {t('heading')}
      </h2>

      <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-secondary border-2 border-secondary">
        {/* A <dl> group allows no nested wrappers, so mt-auto pushes the pill down. */}
        <div className={cn(TILE, 'md:col-span-2 lg:row-span-2')}>
          <dt className={LABEL}>{t('roleLabel')}</dt>
          <dd className="mt-4 font-piazzolla font-light text-3xl lg:text-5xl leading-tight">{t('role')}</dd>
          {availability && (
            <>
              <dt className="sr-only">{t('availabilityLabel')}</dt>
              {/* Static dot: the status may say "busy", so no "live" pulse. */}
              <dd className="mt-10 lg:mt-auto self-start inline-flex items-center gap-3 border-2 border-secondary rounded-full px-4 py-2 font-suisse text-sm">
                <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-secondary" />
                <span>
                  <span aria-hidden="true" className="text-grey">{t('availabilityLabel')}: </span>
                  {availability}
                </span>
              </dd>
            </>
          )}
        </div>

        <div className={cn(TILE, 'justify-between gap-6')}>
          <dt className={LABEL}>{t('experienceLabel')}</dt>
          <dd>
            <span className="block font-piazzolla font-light text-7xl lg:text-8xl leading-none">{t('experienceValue')}</span>
            <span className="mt-2 block font-suisse font-light text-sm">{t('experienceCaption')}</span>
          </dd>
        </div>

        {ICON_FACTS.map(({ key, Icon }) => (
          <div key={key} className={cn(TILE, 'gap-4')}>
            <dt className={cn(LABEL, 'flex flex-col gap-4')}>
              <Icon aria-hidden="true" className="size-7 text-secondary" />
              {t(`${key}Label`)}
            </dt>
            <dd className="font-piazzolla text-xl leading-snug">{t(key)}</dd>
          </div>
        ))}

        {/* Full width on tablets, else an empty dark cell is left next to it. */}
        <div className={cn(TILE, 'justify-between gap-6 md:col-span-2 lg:col-span-1')}>
          <dt className={LABEL}>{t('projectsLabel')}</dt>
          <dd>
            <span className="block font-piazzolla font-light text-7xl lg:text-8xl leading-none">{t('projectsValue')}</span>
            <span className="mt-2 block font-suisse font-light text-sm">{t('projectsCaption')}</span>
          </dd>
        </div>

        <div className={cn(TILE, 'md:col-span-2 lg:col-span-3 gap-4')}>
          <dt className={LABEL}>{t('stackLabel')}</dt>
          <dd>
            <ul className="flex flex-wrap gap-2">
              {(t.raw('stack') as string[]).map((item) => (
                <li key={item} className="font-suisse font-medium text-xs uppercase tracking-widest border border-secondary px-3 py-1">
                  {item}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>

      {linkToProfile && (
        <Link
          href="/spryker-freelancer"
          className="inline-block mt-6 font-suisse font-medium text-sm uppercase tracking-widest hover:underline"
        >
          {t('profileLink')} →
        </Link>
      )}
    </Section>
  )
}
