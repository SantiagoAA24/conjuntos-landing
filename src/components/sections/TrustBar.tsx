import { trustItems } from '@/content/home'
import { IconCircle } from '@/components/ui'

export function TrustBar() {
  return (
    <section
      id="confianza"
      aria-label="Razones para confiar"
      className="border-y border-border-soft bg-surface"
    >
      <div className="container py-8 lg:py-10">
        <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {trustItems.map((item) => (
            <li key={item.label} className="flex items-center gap-3">
              <IconCircle icon={item.icon} />
              <span className="text-body text-ink">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
