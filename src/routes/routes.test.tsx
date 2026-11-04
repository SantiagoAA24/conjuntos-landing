import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { routes } from '@/App'
import { site } from '@/content/site'

vi.mock('@/components/Seo', () => ({
  Seo: () => null,
}))

function renderAt(path: string) {
  const router = createMemoryRouter(routes, {
    initialEntries: [path],
  })

  return render(<RouterProvider router={router} />)
}

function firstFocusable(): HTMLElement | null {
  const candidates = document.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
  )

  return candidates[0] ?? null
}

describe('rutas', () => {
  it('renderiza el h1 de inicio', async () => {
    renderAt('/')
    expect(
      await screen.findByRole('heading', { level: 1, name: site.pages.home.h1 }),
    ).toBeInTheDocument()
  })

  it('renderiza el h1 de demo', async () => {
    renderAt('/demo')
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: site.pages.demo.h1,
      }),
    ).toBeInTheDocument()
  })

  it('renderiza el h1 de gracias', async () => {
    renderAt('/gracias')
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: site.pages.gracias.h1,
      }),
    ).toBeInTheDocument()
  })

  it('renderiza el h1 de privacidad', async () => {
    renderAt('/privacidad')
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: site.pages.privacidad.h1,
      }),
    ).toBeInTheDocument()
  })

  it('renderiza el h1 de 404', async () => {
    renderAt('/ruta-inexistente')
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: site.pages.notFound.h1,
      }),
    ).toBeInTheDocument()
  })

  it('pone "Saltar al contenido" como primer elemento enfocable', async () => {
    renderAt('/')
    await screen.findByRole('heading', { level: 1, name: site.pages.home.h1 })

    const first = firstFocusable()
    expect(first).not.toBeNull()
    expect(first).toHaveAttribute('href', '#contenido')
    expect(first).toHaveTextContent(site.ui.saltarAlContenido)
  })
})
