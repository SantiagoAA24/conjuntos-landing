import { site } from '@/content/site'

export function MinimalFooter() {
  return (
    <footer className="bg-ink text-on-accent">
      <div className="container flex flex-col gap-3 py-6 text-small text-border-soft sm:flex-row sm:items-center sm:justify-between">
        <p>{site.footer.copyright(site.razonSocial, site.nit)}</p>
        <a href="/privacidad" className="underline hover:text-on-accent">
          {site.ui.politicaPrivacidad}
        </a>
      </div>
    </footer>
  )
}
