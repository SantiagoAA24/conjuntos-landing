# Diseño del sistema — Landing de Propizona

La landing es un sitio estático publicado en Cloudflare Pages. La única pieza de backend es el endpoint que guarda las solicitudes de demo, que vive en la API FastAPI de la app (otro repositorio).

## Arquitectura

```mermaid
flowchart LR
  N[Navegador]
  P[Cloudflare Pages<br/>HTML prerenderizado, JS y CSS con hash<br/>cabeceras CSP y HSTS]
  A[API FastAPI existente<br/>POST /public/leads<br/>valida, descarta bots, limita intentos<br/>guarda y encola el aviso]
  D[(Postgres<br/>solicitud_demo)]
  R[(Redis<br/>límite de uso)]
  M[Correo<br/>aviso al equipo]
  N -- páginas --> P
  N -- POST + CORS --> A
  A --> D
  A --> R
  A --> M
```

Solo el formulario habla con la API; el resto de la landing es estático.

## Piezas

| Pieza | Dónde vive | Qué hace |
| --- | --- | --- |
| Landing (React prerenderizada) | Repositorio `propizona-landing`, publicada en GitHub Pages (dominio `propizona.com`) | Contenido, SEO y formulario |
| Endpoint `POST /public/leads` | Repositorio de la app (FastAPI) | Valida, descarta bots, limita intentos y guarda |
| Tabla `solicitud_demo` | Postgres de la app | Guarda cada solicitud con su consentimiento |
| Contador de límite | Redis de la app | Cuenta intentos por IP y por hora |
| Job de aviso | ARQ de la app | Envía el correo al equipo |

## Flujo de una solicitud

1. El visitante abre `/demo`; el HTML ya viene generado.
2. Llena el formulario y Zod valida en el navegador.
3. La landing envía un POST con JSON, incluido el campo trampa `sitio_web` vacío.
4. La API valida con Pydantic; si el campo trampa trae texto, responde 202 sin guardar nada.
5. Redis cuenta los intentos de esa IP; pasados 5 por hora o 20 por día, responde 429.
6. La API guarda la fila con la versión del consentimiento y un hash de la IP, nunca la IP.
7. Encola el aviso por correo y responde 202.
8. El navegador pasa a `/gracias`.

## Contrato de `POST /public/leads`

| Campo | Tipo | Regla |
| --- | --- | --- |
| `nombre` | texto | 2 a 120 caracteres |
| `correo` | correo | Válido; se guarda en minúsculas |
| `celular` | texto | 7 a 20; dígitos, espacios, + y - |
| `ciudad` | texto | 2 a 80 caracteres |
| `conjunto` | texto | 2 a 120 caracteres |
| `rol` | opción | `administrador`, `consejo`, `residente` u `otro` |
| `unidades_rango` | opción | `hasta_50`, `51_150`, `151_300` o `mas_300` |
| `mensaje` | texto | Opcional, hasta 1000 caracteres |
| `acepta_tratamiento` | booleano | Debe ser `true` |
| `sitio_web` | texto | Campo trampa; debe ir vacío |

Respuestas: `202 {"ok": true}` si se guardó (o si era un bot); `422` si algún campo no cumple; `429` con `Retry-After` si se pasó el límite.

## Estructura del repositorio

```text
propizona-landing/
├─ .cursor/rules/landing.mdc
├─ .github/workflows/landing-ci.yml
├─ docs/landing/            pantallas, SYSTEM_DESIGN.md, PLAN.md, tokens.json, COPY.md
├─ e2e/                     pruebas de Playwright
├─ public/                  _headers, _redirects, robots.txt, og.png, favicon
├─ scripts/check-placeholders.mjs
└─ src/
   ├─ assets/app/           capturas de la app en WebP
   ├─ components/
   │  ├─ ui/                Button, Pill, Card, IconCircle
   │  ├─ layout/            Layout, Nav, Footer
   │  └─ sections/          Hero, TrustBar, Problem, Solution, HowItWorks, Roles, Security, Pilot, Pricing, Faq, FinalCta
   ├─ content/              site.ts, home.ts, privacidad.ts
   ├─ lib/                  api.ts, schemas.ts, seo.ts
   ├─ routes/               Home, Demo, Gracias, Privacidad, NotFound
   ├─ styles/               tokens.css, index.css
   └─ main.tsx
```

## Reglas de arquitectura

- Los componentes no escriben texto: lo leen de `src/content/`.
- Ningún color, radio ni tamaño suelto: todo sale de los tokens de Tailwind (`docs/landing/tokens.json`).
- Las rutas son delgadas: arman secciones y no tienen lógica propia.
- Todo `fetch` pasa por `src/lib/api.ts`; el esquema Zod vive en `src/lib/schemas.ts`.
- Sin scripts, fuentes ni imágenes de terceros.
- El formulario no guarda nada en localStorage ni en cookies.

## Requisitos no funcionales

| Aspecto | Meta |
| --- | --- |
| Rendimiento | Lighthouse móvil ≥ 90; JavaScript del Inicio ≤ 150 KB comprimido |
| Accesibilidad | Cero violaciones de axe; Lighthouse 100; todo usable con teclado |
| SEO | HTML prerenderizado por página, sitemap, Open Graph y JSON-LD |
| Seguridad | CSP sin `unsafe-inline`, HSTS, sin terceros, CORS solo al dominio de la landing |
| Privacidad | Sin cookies ni analítica; IP solo como hash; consentimiento versionado |
| Disponibilidad | La landing sigue funcionando si la API cae; el formulario muestra el error y el contacto alterno |

## Entornos

| Entorno | Landing | API |
| --- | --- | --- |
| Local | `http://localhost:5173` | `http://localhost:8000` |
| Vista previa (por pull request) | URL `pages.dev` de Cloudflare | API de pruebas con ese origen permitido |
| Producción | `[DOMINIO]` | `api.[DOMINIO]` |

## Sistema visual

Los tokens (colores, tipografía, espaciado y radios) están en `tokens.json`, exportados del sistema de diseño Propizona. Tipografía DM Sans 400, 500 y 700. Sin sombras: tarjetas con borde de 1 px. Íconos de trazo redondeado de 2 px. Objetivos táctiles de al menos 44 px. Foco: contorno de 3 px en `accent` con desfase de 2 px.

## Riesgos y decisiones abiertas

- La hidratación de `vite-react-ssg` puede pedir scripts en línea: se resuelve con hashes en la CSP, no con `unsafe-inline`.
- Falta definir cuánto tiempo se conservan las solicitudes de demo (`[PERIODO DE CONSERVACIÓN]`).
- El endpoint de leads usa su propio límite de intentos hasta que el hito de producción de la app los unifique.
- Las capturas son diseños, no la app corriendo: reemplazarlas por reales antes de publicar.
