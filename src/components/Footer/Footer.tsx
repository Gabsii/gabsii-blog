import NextLink, { LinkProps } from 'next/link'

import { cn } from '~/util/cn'
import NewsletterForm from './NewsletterForm'
import TrackedEmailLink from '../TrackedEmailLink'
import { getTranslations } from 'next-intl/server';
import { FREELANCE_PROFILES } from '@/lib/profile';

const Link = ({ children, className, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & LinkProps) =>
  (<NextLink {...props} className={cn(`hover:underline`, className)}>{children}</NextLink>)

export default async function Footer() {
  // Parallelize translation fetches
  const [t, tGeneral] = await Promise.all([
    getTranslations('Footer'),
    getTranslations('General')
  ]);
  
  return (
    <footer
      className="relative text-secondary py-8 px-4 md:px-8 border-t-2 border-secondary font-piazzolla"
    >
      <section className='max-w-1200 mx-auto w-full grid grid-cols-4 gap-y-4 lg:gap-y-px gap-px pt-10 pb-24'>

        <div className="space-y-2 col-span-full lg:col-span-1 flex flex-col">
          <p className="font-bold mb-6">{t('thanksForReading')}</p>
          <Link href="/imprint" className='inline-block'>{t('imprint')}</Link>
          <Link href="/privacy" className='inline-block'>{t('dataPrivacy')}</Link>
        </div>

        <div className="col-span-full lg:col-span-1 flex flex-col">
          <h3 className="mb-6">{tGeneral('contact')}</h3>
          <TrackedEmailLink email="hello@gabsii.com" location="footer" />
          <h3 className="mt-8 mb-2">{t('freelanceProfiles')}</h3>
          <ul className="space-y-1">
            {FREELANCE_PROFILES.map((profile) => (
              <li key={profile.url}>
                <Link href={profile.url} rel="me noopener" target="_blank">{profile.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className='col-span-full lg:col-span-2'>
          <NewsletterForm />
        </div>

        <div className='col-span-2 lg:col-span-1 lg:mt-14'>© LUKAS GABSI {new Date().getFullYear()}</div>

        <div className='col-span-2 lg:col-span-1 lg:mt-14'>
          <Link href="https://www.linkedin.com/in/gabsii/">LI</Link>{' - '}
          <Link href="https://github.com/Gabsii/">GH</Link>{' - '}
          <Link href="https://www.instagram.com/not.gabsi/">IG</Link>{' - '}
          <Link href="https://x.com/G4bsi">TWT</Link>
        </div>
      </section>
    </footer >
  )
}
