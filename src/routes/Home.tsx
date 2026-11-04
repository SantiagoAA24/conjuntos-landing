import {
  FinalCta,
  Hero,
  HowItWorks,
  Pilot,
  Pricing,
  Problem,
  Roles,
  Security,
  Solution,
  TrustBar,
} from '@/components/sections'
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
      <Solution />
      <HowItWorks />
      <Roles />
      <Security />
      <Pilot />
      <Pricing />
      <FinalCta />
    </>
  )
}
