import { Link } from 'react-router-dom'
import { Button } from '@/components/ui'
import { Logo } from '@/components/layout/Logo'
import { site } from '@/content/site'

export function Nav() {
  return (
    <header className="border-b border-border-soft bg-surface">
      <div className="container flex min-h-[72px] items-center justify-between gap-4 py-3">
        <Logo />

        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Principal"
        >
          {site.nav.links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-body text-ink hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {/* href temporal hasta definir el login de la app */}
          {/* eslint-disable-next-line jsx-a11y/anchor-is-valid -- placeholder hasta tener URL de ingreso */}
          <a
            href="#"
            className="hidden text-body text-ink hover:text-accent lg:inline"
          >
            {site.ui.ingresar}
          </a>
          <Button href={site.pages.demo.path} variant="primary">
            {site.ui.solicitarDemo}
          </Button>
        </div>
      </div>
    </header>
  )
}
