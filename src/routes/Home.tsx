import {
  Faq,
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
import { faq } from '@/content/home'
import { site } from '@/content/site'
import { faqPageJsonLd } from '@/lib/faqJsonLd'

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.nombre,
  url: site.url,
} as const

export function Home() {
  const page = site.pages.home

  return (
    <>
      <Seo
        title={page.seo.title}
        description={page.seo.description}
        path={page.path}
        jsonLd={[organizationJsonLd, faqPageJsonLd(faq.items)]}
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
      <Faq />
      <FinalCta />
    </>
  )
}
