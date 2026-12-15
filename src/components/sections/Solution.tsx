import { solution } from '@/content/home'
import { Card, IconCircle, Pill } from '@/components/ui'
import { SectionHeader } from './SectionHeader'

export function Solution() {
  return (
    <section
      id="producto"
      aria-labelledby="producto-titulo"
      className="bg-ground"
    >
      <div className="container space-y-10 py-16 lg:py-20">
        <SectionHeader
          id="producto-titulo"
          eyebrow={solution.eyebrow}
          title={solution.title}
          description={solution.description}
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {solution.features.map((feature) => (
            <Card
              key={feature.title}
              className="flex flex-row items-start gap-4 p-5 lg:flex-col"
            >
              <IconCircle icon={feature.icon} className="shrink-0" />
              <div className="space-y-2">
                <h3 className="text-h3 text-ink">{feature.title}</h3>
                <p className="text-body text-ink-muted">{feature.body}</p>
              </div>
            </Card>
          ))}
        </div>

        <Card className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:gap-6">
          <p className="shrink-0 text-body font-bold text-ink">
            {solution.activatable.label}
          </p>
          <div className="flex flex-wrap gap-2">
            {solution.activatable.items.map((item) => (
              <Pill key={item} variant="neutral">
                {item}
              </Pill>
            ))}
          </div>
          <p className="text-small text-ink-muted lg:ml-auto lg:shrink-0">
            {solution.activatable.footnote}
          </p>
        </Card>

        <Card className="flex flex-row items-start gap-4 p-5">
          <IconCircle icon={solution.appearance.icon} className="shrink-0" />
          <div className="space-y-2">
            <h3 className="text-h3 text-ink">{solution.appearance.title}</h3>
            <p className="text-body text-ink-muted">{solution.appearance.body}</p>
          </div>
        </Card>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {solution.shots.map((shot) => (
            <li key={shot.alt} className="min-w-0">
              <div
                className={
                  shot.width > shot.height
                    ? 'overflow-hidden rounded-card border border-border'
                    : 'mx-auto w-full max-w-[260px] overflow-hidden rounded-[32px] border border-border'
                }
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
