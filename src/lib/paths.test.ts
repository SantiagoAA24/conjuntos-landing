import { describe, expect, it } from 'vitest'
import { isInternalAppPath, withBase } from './paths'

describe('paths', () => {
  it('withBase respeta anclas y URLs absolutas', () => {
    expect(withBase('#como')).toBe('#como')
    expect(withBase('https://example.com/x')).toBe('https://example.com/x')
    expect(withBase('mailto:a@b.com')).toBe('mailto:a@b.com')
  })

  it('withBase antepone BASE_URL a rutas de la app', () => {
    expect(withBase('/demo')).toBe(`${import.meta.env.BASE_URL}demo`)
    expect(withBase('/')).toBe(import.meta.env.BASE_URL)
    expect(withBase('/#faq')).toBe(`${import.meta.env.BASE_URL}#faq`)
  })

  it('isInternalAppPath detecta rutas internas', () => {
    expect(isInternalAppPath('/demo')).toBe(true)
    expect(isInternalAppPath('/#producto')).toBe(true)
    expect(isInternalAppPath('#como')).toBe(false)
    expect(isInternalAppPath('https://example.com')).toBe(false)
  })
})
