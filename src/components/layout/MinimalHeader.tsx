import { Logo } from '@/components/layout/Logo'
import { site } from '@/content/site'

export function MinimalHeader() {
  return (
    <header className="border-b border-border-soft bg-surface">
      <div className="container flex min-h-[72px] items-center justify-between gap-4 py-3">
        <Logo />
        <a
          href="/"
          className="inline-flex min-h-touch items-center text-body text-ink hover:text-accent"
        >
          ← {site.ui.volverAlInicio}
        </a>
      </div>
    </header>
  )
}
