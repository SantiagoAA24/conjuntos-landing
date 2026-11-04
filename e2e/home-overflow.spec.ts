import { expect, test } from '@playwright/test'

const viewports = [
  { width: 375, height: 812 },
  { width: 1280, height: 800 },
] as const

for (const viewport of viewports) {
  test(`Inicio sin scroll horizontal a ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')

    const overflow = await page.evaluate(() => {
      const root = document.documentElement
      return {
        scrollWidth: root.scrollWidth,
        innerWidth: window.innerWidth,
      }
    })

    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth)
  })
}
