import { Link } from 'react-router-dom'
import { Button } from '@/components/ui'

export function HomePage() {
  return (
    <main className="container py-16">
      <h1 className="text-h1-mobile md:text-h1">Conjuntos</h1>
      <p className="mt-4 max-w-xl text-lead text-ink-muted">
        Landing en construcción. Usa la página de tokens para validar el sistema
        de diseño.
      </p>
      <div className="mt-8">
        <Button href="/tokens">Ver tokens</Button>
      </div>
      <p className="mt-4 text-small text-ink-muted">
        También puedes abrir{' '}
        <Link to="/tokens" className="text-accent underline">
          /tokens
        </Link>
        .
      </p>
    </main>
  )
}
