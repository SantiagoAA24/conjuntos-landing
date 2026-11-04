import { pricing } from '@/content/home'
import { site } from '@/content/site'
import { Button, Card } from '@/components/ui'
import { SectionHeader } from './SectionHeader'

export function Pricing() {
  return (
    <section id="precio" aria-labelledby="precio-titulo" className="bg-surface">
      <div className="container py-16 lg:py-20">
        <Card className="grid gap-8 rounded-card-lg p-6 lg:grid-cols-2 lg:items-center lg:gap-12 lg:p-8">
          <SectionHeader
            id="precio-titulo"
            title={pricing.title}
            description={pricing.description}
          />

          <div className="space-y-5 rounded-card bg-ground p-6">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="text-[40px] font-bold leading-[46px] text-ink">
                {site.precio}
              </p>
              <p className="text-body text-ink-muted">{pricing.period}</p>
            </div>

            <ul className="space-y-2">
              {pricing.perks.map((perk) => (
                <li key={perk} className="text-body text-ink-muted">
                  {perk}
                </li>
              ))}
            </ul>

            <Button
              href={pricing.cta.href}
              variant="primary"
              size="lg"
              className="w-full"
            >
              {pricing.cta.label}
            </Button>

            <p className="text-small text-ink-muted">
              {site.condicionesPiloto}
            </p>
          </div>
        </Card>
      </div>
    </section>
  )
}
