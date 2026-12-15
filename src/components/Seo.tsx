import { Head } from 'vite-react-ssg'
import { site } from '@/content/site'

type SeoProps = {
  title: string
  description: string
  path: string
  noindex?: boolean
  jsonLd?: object | readonly object[]
}

function absoluteUrl(path: string): string {
  if (path === '/' || path === '') {
    return site.url
  }
  return `${site.url}${path.startsWith('/') ? path : `/${path}`}`
}

export function Seo({
  title,
  description,
  path,
  noindex = false,
  jsonLd,
}: SeoProps) {
  const canonical = absoluteUrl(path)
  const ogImage = `${site.url}/og.png`
  const robots = noindex ? 'noindex, nofollow' : 'index, follow'
  const jsonLdItems = jsonLd
    ? Array.isArray(jsonLd)
      ? jsonLd
      : [jsonLd]
    : []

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
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content="es_CO" />
      <meta property="og:site_name" content={site.nombre} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {jsonLdItems.map((item, index) => (
        <script
          // Contenido estático por página; el índice fija el orden de los bloques.
          key={index}
          type="application/ld+json"
        >
          {JSON.stringify(item)}
        </script>
      ))}
    </Head>
  )
}
