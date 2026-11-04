import { problem } from '@/content/home'
import { Card } from '@/components/ui'
import { SectionHeader } from './SectionHeader'

export function Problem() {
  return (
    <section
      id="problema"
      aria-labelledby="problema-titulo"
      className="bg-ground"
    >
      <div className="container space-y-10 py-16 lg:py-20">
        <SectionHeader
          id="problema-titulo"
          eyebrow={problem.eyebrow}
          title={problem.title}
          description={problem.description}
        />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {problem.cards.map((card) => (
            <Card
              key={card.label}
              className="space-y-3 border-transparent bg-warning-bg p-6"
            >
              <p className="text-small font-bold uppercase text-warning-ink">
                {card.label}
              </p>
              <h3 className="text-h3 text-ink">{card.title}</h3>
              <p className="text-body text-warning-ink-strong">{card.body}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
