import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { Button } from './Button'

describe('Button', () => {
  it('renderiza un botón por defecto', () => {
    render(<Button>Continuar</Button>)
    expect(screen.getByRole('button', { name: 'Continuar' })).toBeInTheDocument()
  })

  it('renderiza un enlace cuando recibe href', () => {
    render(
      <MemoryRouter>
        <Button href="/tokens">Ver tokens</Button>
      </MemoryRouter>,
    )
    const link = screen.getByRole('link', { name: 'Ver tokens' })
    expect(link).toBeInTheDocument()
    expect(link.tagName).toBe('A')
    expect(link).toHaveAttribute('href', '/tokens')
  })
})
