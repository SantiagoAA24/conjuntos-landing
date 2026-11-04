import { Hero, Problem, TrustBar } from '@/components/sections'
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
      <Hero />
      <TrustBar />
      <Problem />
    </>
  )
}
