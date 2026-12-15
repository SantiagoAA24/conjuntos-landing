import type { RouteRecord } from 'vite-react-ssg'
import { Layout } from '@/components/layout'
import { Demo } from '@/routes/Demo'
import { Gracias } from '@/routes/Gracias'
import { Home } from '@/routes/Home'
import { NotFound } from '@/routes/NotFound'
import { Privacidad } from '@/routes/Privacidad'

const tokensRoute: RouteRecord[] = import.meta.env.DEV
  ? [
      {
        path: 'tokens',
        lazy: () => import('@/routes/Tokens'),
      },
    ]
  : []

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout variant="full" />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      ...tokensRoute,
    ],
  },
  {
    element: <Layout variant="minimal" />,
    children: [
      {
        path: 'demo',
        element: <Demo />,
      },
      {
        path: 'gracias',
        element: <Gracias />,
      },
      {
        path: 'privacidad',
        element: <Privacidad />,
      },
      {
        path: '404',
        element: <NotFound />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]
