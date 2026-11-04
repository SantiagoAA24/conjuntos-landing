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
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8">
          {trustItems.map((item) => (
            <li key={item.label} className="flex min-w-0 items-center gap-3">
              <IconCircle icon={item.icon} className="shrink-0" />
              <span className="min-w-0 break-words text-body text-ink">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
