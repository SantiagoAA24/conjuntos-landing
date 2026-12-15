import { Link } from 'react-router-dom'
import { Logo } from '@/components/layout/Logo'
import { site } from '@/content/site'

export function Footer() {
  return (
    <footer className="bg-ink text-on-accent">
      <div className="container grid gap-10 py-12 md:grid-cols-4">
        <div className="space-y-3">
          <Logo tone="onDark" />
          <p className="text-small text-border-soft">{site.eslogan}</p>
        </div>

        <div>
          <h2 className="mb-3 text-small font-bold">{site.ui.producto}</h2>
          <ul className="space-y-2">
            {site.footer.producto.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  className="text-small text-border-soft hover:text-on-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-small font-bold">{site.ui.legal}</h2>
          <ul className="space-y-2">
            <li>
              <Link
                to={site.pages.privacidad.path}
                className="text-small text-border-soft hover:text-on-accent"
              >
                {site.ui.politicaPrivacidad}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-small font-bold">{site.ui.contacto}</h2>
          <ul className="space-y-2 text-small text-border-soft">
            <li>{site.correo}</li>
            <li>{site.whatsapp}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-deep">
        <div className="container py-4 text-small text-border-soft">
          {site.footer.copyright(site.razonSocial, site.nit)}
        </div>
      </div>
    </footer>
  )
}
