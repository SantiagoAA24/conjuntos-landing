import { expect, test } from '@playwright/test'
import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const basePath = '/conjuntos-landing'
const pages = ['/', '/demo/', '/gracias/', '/privacidad/'] as const
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')

async function walkHtml(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true })
  const files: string[] = []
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

test.describe('GitHub Pages base path', () => {
  test('el build genera las páginas esperadas bajo la base', async () => {
    const required = [
      'index.html',
      'demo/index.html',
      'gracias/index.html',
      'privacidad/index.html',
      '404.html',
      '.nojekyll',
    ]

    for (const rel of required) {
      const info = await stat(path.join(distDir, rel))
      expect(info.isFile(), rel).toBe(true)
    }

    const htmlFiles = await walkHtml(distDir)
    const absoluteWithoutBase =
      /(?:href|src)="\/(?!conjuntos-landing\/)[^"]*"/g

    for (const file of htmlFiles) {
      const html = await readFile(file, 'utf8')
      const bad = html.match(absoluteWithoutBase) ?? []
      expect(
        bad,
        `${path.relative(root, file)} tiene rutas absolutas sin base: ${bad.join(', ')}`,
      ).toEqual([])
    }
  })

  for (const pagePath of pages) {
    test(`navega ${pagePath}`, async ({ page }) => {
      const response = await page.goto(`${basePath}${pagePath}`)
      expect(response?.ok()).toBeTruthy()
      await expect(page.locator('h1').first()).toBeVisible()
    })
  }
})
