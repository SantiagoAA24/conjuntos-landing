import { Seo } from '@/components/Seo'
import { Button } from '@/components/ui'
import { site } from '@/content/site'

export function NotFound() {
  const page = site.pages.notFound

  return (
    <>
      <Seo
        title={page.seo.title}
        description={page.seo.description}
        path={page.path}
        noindex={page.seo.noindex}
      />
      <div className="container space-y-6 py-16">
        <h1 className="text-h1-mobile md:text-h1">{page.h1}</h1>
        <p className="max-w-xl text-lead text-ink-muted">{page.body}</p>
        <ul className="space-y-2 text-body text-ink">
          <li>{site.correo}</li>
          <li>{site.whatsapp}</li>
        </ul>
        <Button href={site.pages.home.path} variant="primary">
          {site.ui.volverAlInicioCta}
        </Button>
      </div>
    </>
  )
}
