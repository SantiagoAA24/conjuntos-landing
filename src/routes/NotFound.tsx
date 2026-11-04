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
        path="/"
        noindex={page.seo.noindex}
      />
      <div className="container space-y-6 py-16">
        <h1 className="text-h1-mobile md:text-h1">{page.h1}</h1>
        <Button href="/" variant="primary">
          {site.ui.volverAlInicioCta}
        </Button>
      </div>
    </>
  )
}
