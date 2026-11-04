import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Card } from './Card'

describe('Card', () => {
  it('renderiza el contenido de la tarjeta', () => {
    render(<Card>Contenido de prueba</Card>)
    expect(screen.getByText('Contenido de prueba')).toBeInTheDocument()
  })
})
