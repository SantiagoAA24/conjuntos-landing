import { pilot } from '@/content/home'
import { Card, Pill } from '@/components/ui'
import { SectionHeader } from './SectionHeader'

export function Pilot() {
  return (
    <section id="piloto" aria-labelledby="piloto-titulo" className="bg-ground">
      <div className="container space-y-10 py-16 lg:py-20">
        <SectionHeader
          id="piloto-titulo"
          eyebrow={pilot.eyebrow}
          title={pilot.title}
          description={pilot.description}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pilot.weeks.map((week) => (
            <Card key={week.pill} className="space-y-3 p-5">
              <Pill variant="accent">{week.pill}</Pill>
              <h3 className="text-h3 text-ink">{week.title}</h3>
              <p className="text-body text-ink-muted">{week.body}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
