import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const paths = ['/', '/demo', '/gracias', '/privacidad'] as const
const viewports = [
  { width: 375, height: 812 },
  { width: 1280, height: 800 },
] as const

for (const viewport of viewports) {
  for (const path of paths) {
    test(`axe sin violaciones en ${path} a ${viewport.width}px`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport)
      await page.goto(path)

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa'])
        .analyze()

      expect(results.violations).toEqual([])
    })
  }
}
