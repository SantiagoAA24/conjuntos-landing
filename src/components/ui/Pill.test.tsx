import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Pill } from './Pill'

describe('Pill', () => {
  it('renderiza el texto de la píldora', () => {
    render(<Pill>Pendiente</Pill>)
    expect(screen.getByText('Pendiente')).toBeInTheDocument()
  })
})
