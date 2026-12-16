# Propizona — landing

Landing pública de Propizona. Stack: Vite, React, TypeScript, Tailwind CSS 3, React Router 6, vite-react-ssg (prerender), Vitest y Playwright.

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build con prerender |
| `npm run preview` | Vista previa del `dist/` |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm run test` | Vitest |
| `npm run test:e2e` | Playwright (raíz) |
| `npm run test:e2e:pages` | Playwright con base path de GitHub Pages |
| `npm run build:prod` | Build + chequeo de marcadores |

En desarrollo, la ruta temporal [`/tokens`](http://localhost:5173/tokens) muestra la paleta, tipografía y los componentes base (`Button`, `Pill`, `Card`, `IconCircle`). No se incluye en el bundle de producción. La fuente DM Sans se sirve desde el propio origen (sin Google Fonts ni CDN).
