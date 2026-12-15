import { Link } from 'react-router-dom'
import { security } from '@/content/home'
import { Card, IconCircle } from '@/components/ui'
import { SectionHeader } from './SectionHeader'

export function Security() {
  return (
    <section
      id="seguridad"
      aria-labelledby="seguridad-titulo"
      className="bg-surface"
    >
      <div className="container space-y-10 py-16 lg:py-20">
        <SectionHeader
          id="seguridad-titulo"
          eyebrow={security.eyebrow}
          title={security.title}
          description={security.description}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {security.items.map((item) => (
            <Card
              key={item.title}
              className="space-y-3 border-transparent bg-ground p-5"
            >
              <IconCircle icon={item.icon} />
              <h3 className="text-h3 text-ink">{item.title}</h3>
              <p className="text-body text-ink-muted">{item.body}</p>
            </Card>
          ))}
        </div>

        <p className="text-small text-ink-muted">
          {security.privacyBefore}
          <Link
            to={security.privacyHref}
            className="underline underline-offset-2 hover:text-ink"
          >
            {security.privacyLinkLabel}
          </Link>
        </p>
      </div>
    </section>
  )
}
