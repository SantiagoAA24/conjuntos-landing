import { render, screen, within } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { routes } from '@/App'
import { hero, howItWorks, roles, solution } from '@/content/home'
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
      await screen.findByRole('heading', { level: 1, name: hero.h1 }),
    ).toBeInTheDocument()
  })

  it('tiene un solo h1 en inicio', async () => {
    renderAt('/')
    await screen.findByRole('heading', { level: 1, name: hero.h1 })
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('enlaza los CTAs del hero a /demo y #como', async () => {
    renderAt('/')
    const heroSection = await screen.findByRole('region', { name: hero.h1 })

    expect(
      within(heroSection).getByRole('link', { name: hero.primaryCta.label }),
    ).toHaveAttribute('href', '/demo')
    expect(
      within(heroSection).getByRole('link', {
        name: hero.secondaryCta.label,
      }),
    ).toHaveAttribute('href', '#como')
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
    await screen.findByRole('heading', { level: 1, name: hero.h1 })

    const first = firstFocusable()
    expect(first).not.toBeNull()
    expect(first).toHaveAttribute('href', '#contenido')
    expect(first).toHaveTextContent(site.ui.saltarAlContenido)
  })

  it('renderiza los módulos base, los activables y las tres fases del recorrido', async () => {
    renderAt('/')
    await screen.findByRole('heading', { level: 1, name: hero.h1 })

    for (const feature of solution.features) {
      expect(
        screen.getByRole('heading', { level: 3, name: feature.title }),
      ).toBeInTheDocument()
    }

    expect(
      screen.getByRole('heading', {
        level: 3,
        name: solution.appearance.title,
      }),
    ).toBeInTheDocument()

    const producto = document.getElementById('producto')
    expect(producto).not.toBeNull()
    for (const item of solution.activatable.items) {
      expect(within(producto!).getByText(item)).toBeInTheDocument()
    }

    expect(solution.shots.length).toBeGreaterThanOrEqual(4)
    for (const shot of solution.shots) {
      const img = within(producto!).getByRole('img', { name: shot.alt })
      expect(img).toHaveAttribute('loading', 'lazy')
      expect(img).toHaveAttribute('width', String(shot.width))
      expect(img).toHaveAttribute('height', String(shot.height))
    }

    for (const phase of howItWorks.phases) {
      expect(
        screen.getByRole('heading', { level: 3, name: phase.title }),
      ).toBeInTheDocument()
      expect(phase.items).toHaveLength(
        phase.title === 'Base' ? 5 : 4,
      )
    }
    expect(
      howItWorks.phases.flatMap((phase) => phase.items),
    ).toHaveLength(13)
  })

  it('renderiza los cuatro perfiles de roles', async () => {
    renderAt('/')
    await screen.findByRole('heading', { level: 1, name: hero.h1 })

    expect(roles.cards).toHaveLength(4)

    const rolesSection = document.getElementById('roles')
    expect(rolesSection).not.toBeNull()

    for (const card of roles.cards) {
      expect(
        within(rolesSection!).getByRole('heading', {
          level: 3,
          name: card.title,
        }),
      ).toBeInTheDocument()
      expect(within(rolesSection!).getByText(card.summary)).toBeInTheDocument()
    }
  })

  it('enlaza el menú a anclas existentes', async () => {
    renderAt('/')
    await screen.findByRole('heading', { level: 1, name: hero.h1 })

    const nav = screen.getByRole('navigation', { name: 'Principal' })

    for (const link of site.nav.links) {
      const id = link.href.replace('/#', '')
      expect(document.getElementById(id)).not.toBeNull()
      expect(within(nav).getByRole('link', { name: link.label })).toHaveAttribute(
        'href',
        link.href,
      )
    }
  })
})
