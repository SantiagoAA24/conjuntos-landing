import { Building2, Check, Shield } from 'lucide-react'
import { Button, Card, IconCircle, Pill } from '@/components/ui'
import { site } from '@/content/site'

const palette = [
  { name: 'ground', className: 'bg-ground border border-border' },
  { name: 'surface', className: 'bg-surface border border-border' },
  { name: 'ink', className: 'bg-ink' },
  { name: 'ink-muted', className: 'bg-ink-muted' },
  { name: 'accent', className: 'bg-accent' },
  { name: 'accent-pressed', className: 'bg-accent-pressed' },
  { name: 'accent-soft', className: 'bg-accent-soft border border-border' },
  { name: 'border', className: 'bg-border' },
  { name: 'border-soft', className: 'bg-border-soft' },
  { name: 'border-strong', className: 'bg-border-strong' },
  { name: 'warning-bg', className: 'bg-warning-bg border border-border' },
  { name: 'warning-ink', className: 'bg-warning-ink' },
  {
    name: 'warning-ink-strong',
    className: 'bg-warning-ink-strong',
  },
  { name: 'success-bg', className: 'bg-success-bg border border-border' },
  { name: 'success-ink', className: 'bg-success-ink' },
  { name: 'deep', className: 'bg-deep' },
] as const

export function Component() {
  return (
    <div className="container space-y-16 py-12">
      <header className="space-y-3">
        <p className="text-small font-bold text-accent">Design system</p>
        <h1 className="text-h1-mobile md:text-h1">Tokens de {site.nombre}</h1>
        <p className="max-w-2xl text-lead text-ink-muted">
          Página temporal para validar paleta, tipografía y componentes base.
        </p>
      </header>

      <section className="space-y-6" aria-labelledby="paleta-titulo">
        <h2 id="paleta-titulo" className="text-h2-mobile md:text-h2">
          Paleta
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {palette.map((color) => (
            <div key={color.name} className="space-y-2">
              <div
                className={`h-16 w-full rounded-sm ${color.className}`}
                aria-hidden="true"
              />
              <p className="text-small font-medium text-ink">{color.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6" aria-labelledby="tipo-titulo">
        <h2 id="tipo-titulo" className="text-h2-mobile md:text-h2">
          Tipografía
        </h2>
        <div className="space-y-4">
          <p className="text-h1-mobile md:text-h1">Título h1 — DM Sans 700</p>
          <p className="text-h2-mobile md:text-h2">Título h2 — DM Sans 700</p>
          <p className="text-h3">Título h3 — DM Sans 700</p>
          <p className="text-lead">
            Lead: texto de apoyo a 20/30 para introducciones de sección.
          </p>
          <p className="text-body">
            Body: texto corrido a 16/24 para párrafos y contenido principal.
          </p>
          <p className="text-small text-ink-muted">
            Small: texto secundario a 14/20 para ayudas y metadatos.
          </p>
        </div>
      </section>

      <section className="space-y-6" aria-labelledby="componentes-titulo">
        <h2 id="componentes-titulo" className="text-h2-mobile md:text-h2">
          Componentes
        </h2>

        <Card className="space-y-6">
          <div className="space-y-3">
            <h3 className="text-h3">Button</h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">Primario</Button>
              <Button variant="secondary">Secundario</Button>
              <Button href="#componentes-titulo" variant="primary" size="lg">
                Enlace grande
              </Button>
            </div>
            <div className="rounded-card bg-deep p-4">
              <Button variant="onDark">Sobre fondo oscuro</Button>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-h3">Pill</h3>
            <div className="flex flex-wrap gap-3">
              <Pill variant="neutral">Neutral</Pill>
              <Pill variant="accent">Acento</Pill>
              <Pill variant="warning">Pendiente</Pill>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-h3">Card</h3>
            <Card className="max-w-md border-border-strong">
              <p className="text-body">
                Tarjeta con radio card, borde border y fondo surface.
              </p>
            </Card>
          </div>

          <div className="space-y-3">
            <h3 className="text-h3">IconCircle</h3>
            <div className="flex flex-wrap gap-3">
              <IconCircle icon={Building2} />
              <IconCircle icon={Shield} />
              <IconCircle icon={Check} />
            </div>
          </div>
        </Card>
      </section>
    </div>
  )
}
