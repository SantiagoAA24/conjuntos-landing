import { howItWorks } from '@/content/home'
import { SectionHeader } from './SectionHeader'

export function HowItWorks() {
  return (
    <section
      id="como"
      aria-labelledby="como-titulo"
      className="border-y border-border-soft bg-surface"
    >
      <div className="container grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-12 lg:py-20">
        <div className="space-y-8">
          <SectionHeader
            id="como-titulo"
            eyebrow={howItWorks.eyebrow}
            title={howItWorks.title}
          />

          <ol className="space-y-5">
            {howItWorks.steps.map((step) => (
              <li key={step.n} className="flex gap-4">
                <span
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-pill bg-accent-pressed text-small font-bold text-on-accent"
                  aria-hidden="true"
                >
                  {step.n}
                </span>
                <div className="space-y-1">
                  <p className="text-body font-bold text-ink">{step.title}</p>
                  <p className="text-body text-ink-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="text-body text-ink-muted">{howItWorks.footnote}</p>
        </div>

        <div className="flex max-w-full justify-center lg:justify-end">
          <div className="hidden w-full max-w-full overflow-hidden rounded-card border border-border lg:block">
            <div className="flex h-9 items-center gap-1.5 border-b border-border-soft bg-ground px-3">
              <span className="h-2.5 w-2.5 rounded-pill bg-border-strong" />
              <span className="h-2.5 w-2.5 rounded-pill bg-border-strong" />
              <span className="h-2.5 w-2.5 rounded-pill bg-border-strong" />
            </div>
            <img
              src={howItWorks.desktop.src}
              alt={howItWorks.desktop.alt}
              width={howItWorks.desktop.width}
              height={howItWorks.desktop.height}
              decoding="async"
              className="block h-auto w-full max-w-full"
            />
          </div>

          <div className="w-full max-w-[260px] overflow-hidden rounded-[32px] border border-border lg:hidden">
            <img
              src={howItWorks.mobile.src}
              alt={howItWorks.mobile.alt}
              width={howItWorks.mobile.width}
              height={howItWorks.mobile.height}
              decoding="async"
              className="block h-auto w-full max-w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
