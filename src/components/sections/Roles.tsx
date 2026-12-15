import { Check } from 'lucide-react'
import { roles } from '@/content/home'
import { Card, IconCircle } from '@/components/ui'
import { SectionHeader } from './SectionHeader'

export function Roles() {
  return (
    <section id="roles" aria-labelledby="roles-titulo" className="bg-ground">
      <div className="container space-y-10 py-16 lg:py-20">
        <SectionHeader
          id="roles-titulo"
          eyebrow={roles.eyebrow}
          title={roles.title}
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {roles.cards.map((card) => (
            <Card
              key={card.title}
              className="flex flex-row items-start gap-4 rounded-card-lg p-5 lg:flex-col lg:p-6"
            >
              <IconCircle icon={card.icon} className="shrink-0" />
              <div className="space-y-3">
                <div className="space-y-1">
                  <h3 className="text-h3 text-ink">{card.title}</h3>
                  <p className="text-body font-bold text-ink">{card.summary}</p>
                </div>
                <ul className="hidden space-y-2 lg:block">
                  {card.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-body text-ink-muted"
                    >
                      <Check
                        className="mt-0.5 shrink-0 text-accent-pressed"
                        size={18}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
