import { Seo } from '@/components/Seo'
import { site } from '@/content/site'

export function Home() {
  const page = site.pages.home

  return (
    <>
      <Seo
        title={page.seo.title}
        description={page.seo.description}
        path={page.path}
      />
      <div className="container py-16">
        <h1 className="text-h1-mobile md:text-h1">{page.h1}</h1>
      </div>
    </>
  )
}
