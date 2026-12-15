import { createHash } from 'node:crypto'
import { copyFile, readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

/**
 * Post-build para GitHub Pages: CSP en meta, sitemap/robots, 404.html.
 * @param {string} distDir
 */
export async function postbuildPages(distDir) {
  const apiUrl = (process.env.VITE_API_URL || '').replace(/\/$/, '')
  const siteUrl = (process.env.VITE_SITE_URL || 'https://[DOMINIO]').replace(
    /\/$/,
    '',
  )

  await writeSitemap(distDir, siteUrl)
  await writeRobots(distDir, siteUrl)
  await ensureNoJekyll(distDir)
  await materialize404(distDir)
  await injectCspIntoHtmlFiles(distDir, apiUrl)
}

function sha256(content) {
  return createHash('sha256').update(content, 'utf8').digest('base64')
}

function buildCsp(html, apiUrl) {
  const hashes = new Set()
  const scriptRe = /<script\b[^>]*>([\s\S]*?)<\/script>/gi
  let match
  while ((match = scriptRe.exec(html)) !== null) {
    const body = match[1]
    if (body && body.trim().length > 0) {
      hashes.add(`'sha256-${sha256(body)}'`)
    }
  }

  const scriptSrc = ["'self'", ...hashes].join(' ')
  const connectParts = ["'self'"]
  if (apiUrl) {
    connectParts.push(apiUrl)
  }

  return [
    "default-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "style-src 'self'",
    `script-src ${scriptSrc}`,
    `connect-src ${connectParts.join(' ')}`,
    "form-action 'self'",
    "base-uri 'self'",
    "object-src 'none'",
  ].join('; ')
}

function injectCspMeta(html, apiUrl) {
  if (/http-equiv=["']Content-Security-Policy["']/i.test(html)) {
    return html
  }
  const csp = buildCsp(html, apiUrl)
  const meta = `<meta http-equiv="Content-Security-Policy" content="${csp}" />`
  return html.replace(/<head([^>]*)>/i, `<head$1>\n    ${meta}`)
}

async function walkHtml(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...(await walkHtml(full)))
    } else if (entry.name.endsWith('.html')) {
      files.push(full)
    }
  }
  return files
}

async function injectCspIntoHtmlFiles(distDir, apiUrl) {
  const files = await walkHtml(distDir)
  for (const file of files) {
    const html = await readFile(file, 'utf8')
    await writeFile(file, injectCspMeta(html, apiUrl), 'utf8')
  }
}

async function writeSitemap(distDir, siteUrl) {
  const paths = ['/', '/demo', '/privacidad']
  const body = paths
    .map((p) => {
      const loc = p === '/' ? siteUrl : `${siteUrl}${p}`
      return `  <url>\n    <loc>${loc}</loc>\n  </url>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`
  await writeFile(path.join(distDir, 'sitemap.xml'), xml, 'utf8')
}

async function writeRobots(distDir, siteUrl) {
  const text = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`
  await writeFile(path.join(distDir, 'robots.txt'), text, 'utf8')
}

async function ensureNoJekyll(distDir) {
  await writeFile(path.join(distDir, '.nojekyll'), '', 'utf8')
}

async function materialize404(distDir) {
  const nested = path.join(distDir, '404', 'index.html')
  const target = path.join(distDir, '404.html')
  try {
    await copyFile(nested, target)
  } catch {
    // Si no hay ruta /404 prerenderizada, no bloqueamos el build.
  }
}
