'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

type Service = {
  id: string
  title: string
  description: string
  tags: string[]
  detail?: { href: string; label: string }
}

export default function ServicesAccordion() {
  const t = useTranslations('Services')
  const [openId, setOpenId] = useState<string | null>(null)

  const services: Service[] = [
    {
      id: 'spryker-php',
      title: t('service1Title'),
      description: t('service1Description'),
      tags: t.raw('service1Tags') as string[],
      detail: { href: '/spryker-freelancer', label: t('sprykerLink') },
    },
    {
      id: 'headless-nextjs',
      title: t('service4Title'),
      description: t('service4Description'),
      tags: t.raw('service4Tags') as string[],
    },
    {
      id: 'consulting',
      title: t('service3Title'),
      description: t('service3Description'),
      tags: t.raw('service3Tags') as string[],
    },
    {
      id: 'creative-direction',
      title: t('service2Title'),
      description: t('service2Description'),
      tags: t.raw('service2Tags') as string[],
    },
  ]

  return (
    <ul className="w-full">
      {services.map((service, index) => {
        const isOpen = openId === service.id
        const panelId = `service-panel-${service.id}`
        return (
          <li key={service.id} className="border-t-2 border-secondary last:border-b-2">
            {/* The button carries the heading (ARIA accordion pattern): <h3> is flow
                content and cannot live inside a <button>. */}
            <h3>
              <button
                className="w-full flex items-center justify-between py-6 lg:py-8 text-left group cursor-pointer"
                onClick={() => setOpenId(isOpen ? null : service.id)}
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span className="flex items-baseline gap-6">
                  <span className="font-suisse font-medium text-grey text-sm tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {/* Whitespace-only nodes between flex items are not rendered, but they
                      keep the heading from reading as "01Web Development" to a parser. */}
                  {' '}
                  <span className="font-piazzolla font-light text-4xl lg:text-6xl group-hover:translate-x-2 transition-transform duration-300">
                    {service.title}
                  </span>
                </span>
                {' '}
                <motion.span
                  aria-hidden="true"
                  className="font-suisse text-2xl ml-4 shrink-0 text-grey"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  +
                </motion.span>
              </button>
            </h3>

            {/* Kept mounted rather than swapped in by AnimatePresence: unmounting the
                panel left every service description and stack tag out of the rendered
                HTML, so the page shipped its offerings to crawlers as three bare
                headings. `initial={false}` still opens from nothing on first paint. */}
            <motion.div
              id={panelId}
              inert={!isOpen}
              aria-hidden={!isOpen}
              initial={false}
              animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
              className="overflow-hidden"
            >
              <div className="pb-8 lg:pb-12 pl-12 lg:pl-20 grid lg:grid-cols-2 gap-8 lg:gap-16">
                <p className="font-suisse font-light text-lg leading-relaxed">
                  {service.description}
                </p>
                <div className="flex flex-col justify-between gap-8">
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-suisse font-medium text-xs uppercase tracking-widest border border-secondary px-3 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-x-8 gap-y-4">
                    {service.detail && (
                      <Link
                        href={service.detail.href}
                        className="font-suisse font-medium text-sm uppercase tracking-widest hover:underline w-fit"
                      >
                        {service.detail.label} →
                      </Link>
                    )}
                    <Link
                      href="/contact"
                      className="font-suisse font-medium text-sm uppercase tracking-widest hover:underline w-fit"
                    >
                      {t('letsWorkTogether')} →
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </li>
        )
      })}
    </ul>
  )
}
