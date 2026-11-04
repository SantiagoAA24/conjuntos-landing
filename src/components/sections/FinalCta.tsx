import { finalCta } from '@/content/home'
import { Button } from '@/components/ui'
import { SectionHeader } from './SectionHeader'

export function FinalCta() {
  return (
    <section
      id="cta-final"
      aria-labelledby="cta-final-titulo"
      className="bg-accent-pressed"
    >
      <div className="container flex flex-col items-start gap-8 py-16 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:py-20">
        <SectionHeader
          id="cta-final-titulo"
          title={finalCta.title}
          description={finalCta.description}
          className="[&_h2]:text-on-accent [&_p]:text-on-accent/90"
        />
        <Button
          href={finalCta.cta.href}
          variant="onDark"
          size="lg"
          className="w-full shrink-0 sm:w-auto"
        >
          {finalCta.cta.label}
        </Button>
      </div>
    </section>
  )
}
