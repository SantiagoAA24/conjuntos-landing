import { render } from '@testing-library/react'
import { Building2 } from 'lucide-react'
import { describe, expect, it } from 'vitest'
import { IconCircle } from './IconCircle'

describe('IconCircle', () => {
  it('renderiza el círculo con aria-hidden', () => {
    const { container } = render(<IconCircle icon={Building2} />)
    const circle = container.querySelector('[aria-hidden="true"]')
    expect(circle).toBeInTheDocument()
  })
})
