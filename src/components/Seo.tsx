import { Head } from 'vite-react-ssg'
import { site } from '@/content/site'

type SeoProps = {
  title: string
  description: string
  path: string
  noindex?: boolean
  jsonLd?: object
}

export function Seo({
  title,
  description,
  path,
  noindex = false,
  jsonLd,
}: SeoProps) {
  const canonical = `https://${site.dominio}${path === '/' ? '' : path}`
  const robots = noindex ? 'noindex, nofollow' : 'index, follow'

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:locale" content="es_CO" />
      <meta property="og:site_name" content={site.nombre} />

      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {jsonLd ? (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      ) : null}
    </Head>
  )
}
