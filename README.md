# Conjuntos — landing

Landing pública de Conjuntos. Stack: Vite, React, TypeScript, Tailwind CSS 3, React Router 6, vite-react-ssg (prerender), Vitest y Playwright.

## Requisitos

- Node.js según [`.node-version`](.node-version) (recomendado con [fnm](https://github.com/Schniz/fnm))
- npm

```bash
fnm use
npm install
```

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Typecheck + prerender estático (`vite-react-ssg build`) |
| `npm run preview` | Vista previa del build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript sin emitir |
| `npm run test` | Pruebas unitarias (Vitest) |

## Tokens de diseño

En desarrollo, la ruta temporal [`/tokens`](http://localhost:5173/tokens) muestra la paleta, tipografía y los componentes base (`Button`, `Pill`, `Card`, `IconCircle`). No se incluye en el bundle de producción. La fuente DM Sans se sirve desde el propio origen (sin Google Fonts ni CDN).
