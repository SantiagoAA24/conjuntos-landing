import { hero } from '@/content/home'
import { Button, Pill } from '@/components/ui'
import { cn } from '@/lib/cn'

export function Hero() {
  const [firstPhone, secondPhone] = hero.phones

  return (
    <section id="hero" aria-labelledby="hero-titulo" className="bg-ground">
      <div className="container grid items-center gap-10 py-12 lg:grid-cols-2 lg:gap-12 lg:py-16">
        <div className="flex flex-col items-center space-y-6 text-center lg:items-start lg:text-left">
          <Pill variant="accent">{hero.pill}</Pill>
          <h1
            id="hero-titulo"
            className="text-h1-mobile md:text-h1 text-ink"
          >
            {hero.h1}
          </h1>
          <p className="max-w-xl text-lead text-ink-muted">{hero.lead}</p>
          <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button
              href={hero.primaryCta.href}
              variant="primary"
              className="w-full sm:w-auto"
            >
              {hero.primaryCta.label}
            </Button>
            <Button
              href={hero.secondaryCta.href}
              variant="secondary"
              className="w-full sm:w-auto"
            >
              {hero.secondaryCta.label}
            </Button>
          </div>
          <p className="text-small text-ink-muted">{hero.footnote}</p>
        </div>

        <div className="flex max-w-full justify-center lg:justify-end">
          <div className="flex max-w-full items-start gap-4">
            <div
              className={cn(
                'w-full max-w-[260px] overflow-hidden rounded-[32px] border border-border lg:w-[250px]',
              )}
            >
              <img
                src={firstPhone.src}
                alt={firstPhone.alt}
                width={firstPhone.width}
                height={firstPhone.height}
                fetchPriority="high"
                className="block h-auto w-full"
              />
            </div>
            <div className="mt-14 hidden w-[250px] overflow-hidden rounded-[32px] border border-border lg:block">
              <img
                src={secondPhone.src}
                alt={secondPhone.alt}
                width={secondPhone.width}
                height={secondPhone.height}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
