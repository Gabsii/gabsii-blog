import Button from '@/components/Atoms/Button'
import Section from '@/components/Atoms/Section'
import { Link } from '@/i18n/navigation'

export default function CtaBand(
  { headline, text, cta, href = '/contact' }: { headline: string; text: string; cta: string; href?: string },
) {
  return (
    <section className="bg-secondary text-primary">
      <Section as="div" className="py-16 lg:py-32 flex flex-col lg:flex-row lg:items-end justify-between gap-12">
        <div>
          <h2 className="font-piazzolla font-light text-5xl lg:text-8xl leading-none mb-6">{headline}</h2>
          <p className="font-suisse font-light text-lg text-primary/70 max-w-xl leading-relaxed">{text}</p>
        </div>
        <div className="shrink-0 w-full lg:w-80">
          <Link href={href}>
            <Button as="span" isInverted>{cta} →</Button>
          </Link>
        </div>
      </Section>
    </section>
  )
}
