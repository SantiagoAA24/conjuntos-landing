import { Seo } from '@/components/Seo'
import { site } from '@/content/site'

export function Gracias() {
  const page = site.pages.gracias

  return (
    <>
      <Seo
        title={page.seo.title}
        description={page.seo.description}
        path={page.path}
        noindex={page.seo.noindex}
      />
      <div className="container py-16">
        <h1 className="text-h1-mobile md:text-h1">{page.h1}</h1>
      </div>
    </>
  )
}
