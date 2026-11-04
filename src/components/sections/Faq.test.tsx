import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { faq } from '@/content/home'
import { faqPageJsonLd } from '@/lib/faqJsonLd'
import { Faq } from './Faq'

const [firstItem, secondItem] = faq.items

describe('Faq', () => {
  it('abre la primera pregunta al cargar y deja las demás cerradas', () => {
    render(<Faq />)

    const buttons = faq.items.map((item) =>
      screen.getByRole('button', { name: item.question }),
    )

    expect(buttons[0]).toHaveAttribute('aria-expanded', 'true')
    for (const button of buttons.slice(1)) {
      expect(button).toHaveAttribute('aria-expanded', 'false')
    }
  })

  it('abre solo una pregunta a la vez', async () => {
    const user = userEvent.setup()
    render(<Faq />)

    const first = screen.getByRole('button', { name: firstItem!.question })
    const second = screen.getByRole('button', { name: secondItem!.question })

    await user.click(second)

    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(second).toHaveAttribute('aria-expanded', 'true')
  })

  it('cierra la pregunta abierta al pulsarla de nuevo', async () => {
    const user = userEvent.setup()
    render(<Faq />)

    const first = screen.getByRole('button', { name: firstItem!.question })
    expect(first).toHaveAttribute('aria-expanded', 'true')

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'false')
  })

  it('alterna con Enter y Espacio', async () => {
    const user = userEvent.setup()
    render(<Faq />)

    const first = screen.getByRole('button', { name: firstItem!.question })
    first.focus()

    await user.keyboard('{Enter}')
    expect(first).toHaveAttribute('aria-expanded', 'false')

    await user.keyboard(' ')
    expect(first).toHaveAttribute('aria-expanded', 'true')
  })

  it('permite pasar de una pregunta a otra con Tab', async () => {
    const user = userEvent.setup()
    render(<Faq />)

    const first = screen.getByRole('button', { name: firstItem!.question })
    const second = screen.getByRole('button', { name: secondItem!.question })

    first.focus()
    await user.tab()
    expect(second).toHaveFocus()
  })
})

describe('faqPageJsonLd', () => {
  it('genera FAQPage con las cinco preguntas del mismo arreglo', () => {
    const jsonLd = faqPageJsonLd(faq.items)

    expect(jsonLd['@type']).toBe('FAQPage')
    expect(jsonLd.mainEntity).toHaveLength(5)
    expect(jsonLd.mainEntity.map((entity) => entity.name)).toEqual(
      faq.items.map((item) => item.question),
    )
    expect(jsonLd.mainEntity.map((entity) => entity.acceptedAnswer.text)).toEqual(
      faq.items.map((item) => item.answer),
    )
  })
})
