import { Outlet } from 'react-router-dom'
import { Footer } from '@/components/layout/Footer'
import { MinimalFooter } from '@/components/layout/MinimalFooter'
import { MinimalHeader } from '@/components/layout/MinimalHeader'
import { Nav } from '@/components/layout/Nav'
import { site } from '@/content/site'

export type LayoutVariant = 'full' | 'minimal'

type LayoutProps = {
  variant: LayoutVariant
}

export function Layout({ variant }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-button focus:bg-accent focus:px-4 focus:py-3 focus:text-body focus:font-medium focus:text-on-accent"
      >
        {site.ui.saltarAlContenido}
      </a>

      {variant === 'full' ? <Nav /> : <MinimalHeader />}

      <main id="contenido" className="flex-1" tabIndex={-1}>
        <Outlet />
      </main>

      {variant === 'full' ? <Footer /> : <MinimalFooter />}
    </div>
  )
}
