# Plan de implementación — Landing page (React)

Nov 3, 2026 · @Santiago Acevedo

La landing se construye en nueve pasos, cada uno en una conversación nueva de Cursor y con un commit propio, igual que el resto del proyecto.

> El diagrama de arquitectura de este plan está en `SYSTEM_DESIGN.md`.

## Resumen y decisiones

Son cuatro páginas (Inicio, Solicitar demo, Demo solicitada y Política de privacidad) y una sola pieza de backend: un endpoint público para guardar las solicitudes de demo. Las decisiones ya están tomadas para que Cursor no tenga que preguntar.

| Decisión | Elección | Por qué |
| --- | --- | --- |
| Base | Vite + React + TypeScript + React Router | Es tu stack y no necesitas un framework de servidor |
| SEO | `vite-react-ssg` (prerender a HTML estático) | Un SPA puro se indexa peor; así Google y las vistas previas ven el contenido |
| Estilos | Tailwind con los tokens de Conjuntos | Mismos colores, radios y tipografía que la app |
| Fuente | `@fontsource/dm-sans` (400, 500, 700) | Se sirve desde tu dominio: más rápido, sin Google Fonts y con CSP estricta |
| Íconos | `lucide-react` | Trazo redondeado de 2 px, como pide el sistema de diseño |
| Formulario | React Hook Form + Zod | Igual que la app |
| Backend | `POST /public/leads` en tu FastAPI | Reutiliza Postgres, ARQ y correo; no hay servicio nuevo |
| Hosting | Cloudflare Pages (estático) con `_headers` | Gratis, rápido en Colombia y con cabeceras de seguridad propias |
| Analítica | Ninguna en la v1 | Sin cookies no hay banner; si la quieres después, Plausible o Cloudflare Web Analytics |
| Contenido | Todo el texto en `src/content/` | Un solo lugar para cambiar precio, contacto y razón social |
| Marcadores | `[PRECIO]`, `[CORREO]`… se detectan en el build | El build de producción falla si queda alguno sin completar |
| Ubicación | Repositorio propio `conjuntos-landing` en GitHub | Se versiona y despliega aparte; solo comparte con la app el endpoint de leads |

### Cómo usar este plan

1. Haz un paso por conversación de Cursor y un commit por paso, con el mensaje que indica cada uno.
2. Pega el prompt tal cual y adjunta las imágenes que el paso pide.
3. Cuando Cursor te pregunte algo, tráelo aquí antes de decidir.
4. Al terminar cada paso me escribes "Paso N listo, vamos con N+1".

### Antes de empezar

- [ ] Descarga el zip de contexto (pantallas, diseño del sistema, plan y tokens); lo descomprimes en el Paso 0.
- [ ] Define el dominio de la landing y el de la API (por ejemplo `[DOMINIO]` y `api.[DOMINIO]`); se usan en los pasos 6 y 9.
- [ ] Haz el Paso 0 completo (proyecto, GitHub y contexto) antes de abrir Cursor.

Las capturas son los diseños, no la app corriendo. Cámbialas por capturas reales antes de publicar.

## Diseño del sistema

La landing es un sitio estático en Cloudflare Pages; la única pieza de backend es el endpoint que guarda las solicitudes de demo.

&#91;embedded content: arquitectura de la landing · 5 piezas\]

El navegador pide páginas ya generadas y solo el formulario llama a la API de la app, que valida, limita los intentos, guarda y avisa por correo.

### Piezas

| Pieza | Dónde vive | Qué hace |
| --- | --- | --- |
| Landing (React prerenderizada) | Repositorio propio `conjuntos-landing`, publicada en Cloudflare Pages | Muestra el contenido, el SEO y el formulario |
| Endpoint `POST /public/leads` | Repositorio de la app (FastAPI) | Valida, descarta bots, limita intentos y guarda |
| Tabla `solicitud_demo` | Postgres de la app | Guarda cada solicitud con su consentimiento |
| Contador de límite | Redis de la app | Cuenta los intentos por IP y por hora |
| Job de aviso | ARQ de la app | Envía el correo al equipo cuando llega una solicitud |

### Flujo de una solicitud

1. El visitante abre `/demo`; el HTML ya viene generado.
2. Llena el formulario y Zod valida en el navegador.
3. La landing envía un POST con JSON, incluido el campo trampa `sitio_web` vacío.
4. La API valida con Pydantic; si el campo trampa trae texto, responde 202 sin guardar nada.
5. Redis cuenta los intentos de esa IP; pasados 5 por hora o 20 por día, responde 429.
6. La API guarda la fila con la versión del consentimiento y un hash de la IP, nunca la IP.
7. Encola el aviso por correo y responde 202.
8. El navegador pasa a `/gracias`.

### Contrato de `POST /public/leads`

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

Respuestas: 202 `{"ok": true}` si se guardó (o si era un bot); 422 si algún campo no cumple; 429 con `Retry-After` si se pasó el límite.

### Estructura del repositorio

```text
conjuntos-landing/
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

### Reglas de arquitectura

- Los componentes no escriben texto: lo leen de `src/content/`.
- Ningún color, radio ni tamaño suelto: todo sale de los tokens de Tailwind.
- Las rutas son delgadas: arman secciones y no tienen lógica propia.
- Todo `fetch` pasa por `src/lib/api.ts`; el esquema Zod vive en `src/lib/schemas.ts`.
- Sin scripts, fuentes ni imágenes de terceros.
- El formulario no guarda nada en localStorage ni en cookies.

### Requisitos no funcionales

| Aspecto | Meta |
| --- | --- |
| Rendimiento | Lighthouse móvil ≥ 90; JavaScript del Inicio ≤ 150 KB comprimido |
| Accesibilidad | Cero violaciones de axe; Lighthouse 100; todo usable con teclado |
| SEO | HTML prerenderizado por página, sitemap, Open Graph y JSON-LD |
| Seguridad | CSP sin `unsafe-inline`, HSTS, sin terceros, CORS solo al dominio de la landing |
| Privacidad | Sin cookies ni analítica; IP solo como hash; consentimiento versionado |
| Disponibilidad | La landing sigue funcionando si la API cae; el formulario muestra el error y el contacto alterno |

### Entornos

| Entorno | Landing | API |
| --- | --- | --- |
| Local | `http://localhost:5173` | `http://localhost:8000` |
| Vista previa (por pull request) | URL `pages.dev` de Cloudflare | API de pruebas con ese origen permitido |
| Producción | `[DOMINIO]` | `api.[DOMINIO]` |

### Riesgos y decisiones abiertas

- La hidratación de `vite-react-ssg` puede pedir scripts en línea: se resuelve con hashes en la CSP, no con `unsafe-inline` (Paso 9).
- Falta definir cuánto tiempo se conservan las solicitudes de demo: `[PERIODO DE CONSERVACIÓN]` en la política de privacidad.
- El endpoint de leads usa su propio límite de intentos hasta que H7 los unifique.

## Paso 0 — Inicializar el proyecto y conectarlo a GitHub (manual)

Este paso lo haces tú en la terminal, sin Cursor: al final tienes un proyecto que arranca, con el contexto de diseño dentro y subido a un repositorio nuevo en GitHub. Los comandos son para macOS con zsh.

### 1. Prepara Node y el proyecto

```bash
fnm install --lts
fnm use --install-if-missing lts-latest
node -v && npm -v

mkdir conjuntos-landing && cd conjuntos-landing
git init -b main
node -v | sed 's/^v//' > .node-version
```

El archivo `.node-version` hace que fnm use la misma versión cada vez que entres a la carpeta.

### 2. Crea el proyecto con Vite

```bash
npm create vite@latest . -- --template react-ts
npm install
```

Si Vite pregunta por la carpeta no vacía (solo tiene `.git` y `.node-version`), elige ignorar los archivos y continuar. Si te avisa que tu versión de Node es baja, vuelve al paso 1 y actualiza.

### 3. Instala las dependencias

```bash
npm i react-router-dom vite-react-ssg react-hook-form zod @hookform/resolvers lucide-react @fontsource/dm-sans
npm i -D tailwindcss@3 postcss autoprefixer prettier prettier-plugin-tailwindcss eslint-plugin-jsx-a11y vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event @playwright/test @axe-core/playwright
npx tailwindcss init --ts -p
npx playwright install chromium
```

Si npm marca un conflicto de dependencias entre React y `vite-react-ssg` o `react-router-dom`, mira qué versiones pide con `npm info vite-react-ssg peerDependencies` e instálalas. Si la plantilla de Vite trajo una versión de React más nueva de la que soporta `vite-react-ssg`, fíjala así: `npm i react@18 react-dom@18` y `npm i -D @types/react@18 @types/react-dom@18`.

### 4. Comprueba que arranca

```bash
npm run dev      # abre la URL que muestra y confirma que carga
npm run build    # debe terminar sin errores
```

Detén el servidor con Control + C. El `.gitignore` de la plantilla ya excluye `node_modules` y `dist`; agrega estas líneas al final:

```text
.env
.env.local
playwright-report/
test-results/
```

Crea también `.env.example` con una sola línea, `VITE_API_URL=http://localhost:8000`.

### 5. Agrega el contexto de diseño

Descomprime en la raíz el zip de contexto que te entrego (`conjuntos-landing-contexto.zip`). Trae `docs/landing/` (pantallas, diseño del sistema, plan, tokens y textos) y `.cursor/rules/landing.mdc`, que Cursor aplica solo en cada conversación.

```bash
unzip ~/Downloads/conjuntos-landing-contexto.zip -d .
ls docs/landing .cursor/rules
```

Convierte las capturas de la app a WebP para la carpeta de imágenes (necesitas `brew install webp` una sola vez):

```bash
mkdir -p src/assets/app
for f in docs/landing/app-screens/*.png; do cwebp -q 85 "$f" -o "src/assets/app/$(basename "${f%.png}").webp"; done
ls src/assets/app
```

### 6. Primer commit

```bash
git add -A
git status          # revisa que no haya .env ni node_modules
git commit -m "chore: proyecto base con Vite, React y TypeScript"
```

### 7. Crea el repositorio en GitHub y súbelo

Opción A, con la CLI de GitHub (la más rápida):

```bash
brew install gh          # solo si no la tienes
gh auth login            # elige GitHub.com, HTTPS o SSH y sigue el navegador
gh repo create conjuntos-landing --private --source=. --remote=origin --push
```

Opción B, desde el navegador:

1. Entra a github.com/new, llama al repositorio `conjuntos-landing` y elige Private.
2. No marques README, .gitignore ni licencia: el repositorio debe nacer vacío para no chocar con tu commit.
3. Copia la dirección que te muestra GitHub y conecta tu carpeta:

```bash
git remote add origin git@github.com:TU-USUARIO/conjuntos-landing.git
git push -u origin main
```

Si no tienes llave SSH configurada (`ssh -T git@github.com` falla), usa la dirección HTTPS: `https://github.com/TU-USUARIO/conjuntos-landing.git`.

### 8. Trabaja con ramas, una por paso

Cada paso del plan va en su rama y entra a `main` con un pull request; así tienes un commit limpio por paso y Cloudflare te da una vista previa por cada uno.

```bash
git switch -c feat/paso-1-tokens
# ... conversación de Cursor del Paso 1 ...
git add -A && git commit -m "feat(landing): proyecto base con tokens de Conjuntos y componentes ui"
git push -u origin feat/paso-1-tokens
gh pr create --fill
gh pr merge --squash --delete-branch
git switch main && git pull
```

Con "Squash and merge" cada paso queda como un solo commit en `main`, con el mensaje que indica el plan.

### 9. Abre el proyecto en Cursor

```bash
cursor .
```

En Cursor, abre Settings > Rules y confirma que aparece `landing`. Empieza cada conversación del Paso 1 en adelante adjuntando `docs/landing/SYSTEM_DESIGN.md` y las pantallas que pida ese paso.

**Listo cuando**

- `npm run dev` y `npm run build` funcionan en tu máquina.
- El repositorio `conjuntos-landing` existe en tu GitHub y `git remote -v` muestra `origin`.
- `git status` queda limpio y `main` en GitHub tiene tu primer commit.
- Cursor lista la regla `landing` y ve `docs/landing/` en el árbol de archivos.

**Commit:** `chore: proyecto base con Vite, React y TypeScript` (el del punto 6)

## Paso 1 — Proyecto base y tokens de diseño

Objetivo: un proyecto que compila, con los colores, radios y tipografía de Conjuntos ya configurados y una pantalla de prueba que los muestra.

**Prompt para Cursor**

```text
El proyecto ya está inicializado a mano en la raíz de este repo (Vite, React, TypeScript, Tailwind 3, React Router, vite-react-ssg, React Hook Form, Zod, lucide-react, @fontsource/dm-sans, Vitest y Playwright). No reinstales nada ni cambies la estructura base.

Stack: Vite + React + TypeScript estricto + React Router 6 + Tailwind CSS 3 + Vitest + Testing Library. Gestor: npm. Node: la versión de fnm del repo.

Haz esto:
1. Verifica que el proyecto compile y activa `strict`, `noUncheckedIndexedAccess` y el alias `@` -> `src`.
2. Importa `@fontsource/dm-sans` en `src/main.tsx` (pesos 400, 500 y 700). No uses Google Fonts ni ningún CDN.
3. Confirma que `lucide-react` está instalado.
4. Configura Tailwind con estos tokens en `tailwind.config.ts` (sin sombras: los componentes usan borde de 1px):
   colores: ground #F3F7F5, surface #FFFFFF, ink #12302A, ink-muted #4A6159, accent #0E7C66, accent-pressed #0B6B58, accent-soft #DDF1EA, border #DCE6E2, border-soft #E3ECE8, border-strong #C9D8D2, warning-bg #FFF1D6, warning-ink #7A4B00, warning-ink-strong #5E3A00, success-bg #DDF4E6, success-ink #14633A, deep #1B3A32.
   borderRadius: sm 12px, button 16px, card 20px, card-lg 26px, pill 999px.
   fontFamily.sans: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif.
   container: máximo 1200px, padding horizontal 16px en móvil y 40px desde `md`.
   Tamaños de texto con interlineado: h1 56/62 (700) y 34/40 en móvil, h2 40/46 (700) y 28/34 en móvil, h3 22/28 (700), lead 20/30, body 16/24, small 14/20.
5. Define los mismos tokens como variables CSS en `src/styles/tokens.css` y úsalos desde `index.css` junto con las capas de Tailwind. Fondo del body: ground; texto: ink.
6. Estilo de foco global: contorno sólido de 3px en accent con desfase de 2px (`:focus-visible`).
7. Crea los componentes base en `src/components/ui/`: `Button` (variantes primary, secondary y onDark; altura 48 o 56px; radio button; si recibe `href` renderiza un `<a>`), `Pill` (neutral, accent, warning), `Card` (radio card, borde border, fondo surface) y `IconCircle` (círculo accent-soft con un ícono lucide, `aria-hidden`).
8. Crea una ruta temporal `/tokens` que muestre paleta, tipografía y los cuatro componentes, para validar a ojo.
9. Scripts en package.json: dev, build, preview, lint, typecheck, test. ESLint con reglas de React Hooks y jsx-a11y; Prettier.
10. Una prueba de Vitest por componente (renderiza y el Button con `href` es un enlace).
11. `README.md` con cómo correrlo.

Reglas: textos en español; sin emojis; sin `any`; ningún color suelto en JSX (siempre tokens); objetivos táctiles mínimos de 44px.
```

**Listo cuando**

- `npm run build`, `lint`, `typecheck` y `test` pasan sin advertencias.
- `/tokens` muestra los colores correctos y DM Sans cargada desde tu propio origen (pestaña Network sin peticiones a Google).
- Tabulando por la página se ve el contorno de foco verde.

**Commit:** `feat(landing): proyecto base con tokens de Conjuntos y componentes ui`

## Paso 2 — Rutas, layout y SEO base

Objetivo: las cuatro páginas existen, comparten cabecera y pie, y el build genera HTML estático por página con su título y descripción.

**Prompt para Cursor**

```text
En la raíz de este repo, adjunto `docs/landing/inicio.png`, `demo.png`, `gracias.png` y `privacidad.png` como referencia visual.

1. Instala `vite-react-ssg` y cámbialo por el arranque normal de Vite para que el build prerenderice cada ruta a HTML. Rutas: `/` (Home), `/demo` (Demo), `/gracias` (Gracias), `/privacidad` (Privacidad) y una 404 con enlace al inicio. Elimina la ruta temporal `/tokens` del bundle de producción (déjala solo en desarrollo).
2. `src/content/site.ts`: objeto único con nombre ("Conjuntos"), eslogan, dominio, y los marcadores que aún no tenemos, escritos exactamente así: `[PRECIO]`, `[CONDICIONES DEL PILOTO]`, `[CORREO]`, `[WHATSAPP]`, `[RAZÓN SOCIAL]`, `[NIT]`, `[PLAZO DE RESPUESTA]`, `[DOMINIO]`. Ningún componente escribe esos valores a mano: todos leen de aquí.
3. `components/layout/Layout.tsx` con `Nav`, `Footer` y un enlace "Saltar al contenido" (visible al enfocar). El `<main>` lleva `id="contenido"`.
   - Nav: logo (cuadro accent de 40px con ícono Building2 + "Conjuntos"), enlaces a anclas de Inicio (Producto, Cómo funciona, Seguridad, Piloto, Preguntas), "Ingresar" (enlace de texto, href temporal "#") y botón "Solicitar demo" hacia `/demo`. En móvil: solo logo + botón "Solicitar demo".
   - Footer: fondo ink, columnas Producto, Legal (Política de privacidad hacia `/privacidad`) y Contacto, y línea legal con razón social y NIT.
   - Las páginas Demo, Gracias y Privacidad usan una cabecera mínima (logo + "Volver al inicio") y el pie corto, como en los diseños.
4. SEO: componente `Seo` (usa el `<Head>` de vite-react-ssg) con `title`, `description`, `canonical` (de site.dominio), Open Graph y Twitter Card. Títulos en español, por ejemplo "Conjuntos — Administra tu conjunto en un solo lugar". Las páginas `/demo`, `/gracias` y `/privacidad` llevan descripción propia; `/gracias` lleva `noindex`.
5. `<html lang="es">`, favicon placeholder con el logo y `theme-color` accent.
6. Páginas con un `<h1>` provisional cada una; el contenido real llega en los pasos siguientes.
7. Pruebas: cada ruta renderiza su h1 y el enlace "Saltar al contenido" es el primer elemento enfocable.

No agregues librerías adicionales sin avisarme.
```

**Listo cuando**

- `npm run build` genera `dist/index.html`, `dist/demo/index.html`, `dist/gracias/index.html` y `dist/privacidad/index.html` con el `<title>` y la descripción de cada una ya escritos en el HTML (ver el archivo, sin ejecutar JavaScript).
- Cabecera y pie coinciden con los diseños en escritorio y móvil.
- Los marcadores aparecen entre corchetes en el pie y se cambian en un solo archivo.

**Commit:** `feat(landing): rutas, layout, SEO base y prerender`

## Paso 3 — Portada, confianza y problema

Objetivo: la parte de arriba del Inicio, idéntica al diseño y con el texto separado del código.

**Prompt para Cursor**

```text
En la raíz de este repo, adjunto `docs/landing/inicio.png` e `inicio-movil.png`. Implementa las tres primeras secciones de la página Inicio. Todo el texto va en `src/content/home.ts` (arreglos tipados) y los componentes solo lo pintan. Cada sección es un componente en `components/sections/` y un `<section>` con su `id`.

1. Hero (`Hero.tsx`), dos columnas desde `lg`, apiladas en móvil:
   - Pill accent: "Para propiedad horizontal en Colombia".
   - h1: "Tu conjunto, en un solo lugar: avisos, cobro, pago en línea y solicitudes."
   - Lead (ink-muted): "Deja atrás los grupos de WhatsApp y las hojas de Excel. Cada comunicado, cada pago y cada solicitud queda registrado, y todos ven lo que les corresponde."
   - Botones: "Solicitar demo" (primary, va a `/demo`) y "Ver cómo funciona" (secondary, ancla `#como`). Debajo, small: "Piloto de cuatro semanas con acompañamiento. Sin tarjeta para empezar."
   - Derecha: dos marcos de teléfono (250px de ancho, radio 32px, borde border, overflow oculto) con `src/assets/app/R2-1-Resumen.webp` y `R3-2-Detalle-de-comunicado.webp`; el segundo baja 56px. En móvil solo se muestra el primero, centrado a 260px. `alt` descriptivos en español, `width`/`height` explícitos, y `fetchpriority="high"` en la primera imagen.
2. Franja de confianza (`TrustBar.tsx`): fondo surface con bordes superior e inferior border-soft. Cuatro ítems con IconCircle: "Hecho para propiedad horizontal" (Building2), "Pagos con Wompi" (CreditCard), "Datos según Ley 1581 de 2012" (ShieldCheck), "Acompañamiento en el piloto" (Clock). Fila en `lg`, cuadrícula de 2 columnas en móvil.
3. Problema (`Problem.tsx`): eyebrow "El problema" (small, 700, accent-pressed), h2 "Administrar un conjunto no debería ser perseguir información.", párrafo "Hoy el cobro, los avisos y las solicitudes viven en lugares distintos. Nadie sabe con certeza qué se pagó, qué se leyó ni qué quedó pendiente." Tres tarjetas con fondo warning-bg (3 columnas en `lg`, 1 en móvil), cada una con etiqueta en warning-ink, título h3 en ink y texto en warning-ink-strong:
   - Administración / "Cobrar es perseguir." / "Excel, consignaciones y comprobantes que llegan por chat. Conciliar toma horas cada mes."
   - Residentes / "No sé cuánto debo." / "Avisos perdidos entre mensajes y la duda de si el pago realmente quedó registrado."
   - Consejo / "Informes a pedido." / "Para saber cómo va la cartera o las solicitudes hay que pedírselo a la administración y esperar."
4. Los h2 de sección son un `SectionHeader` reutilizable (eyebrow + h2 + párrafo opcional, ancho máximo 720px).
5. Pruebas: el Home tiene un solo h1 y los enlaces de los botones apuntan a `/demo` y `#como`.

Sin imágenes de stock, sin emojis, sin sombras. No inventes cifras ni testimonios.
```

**Listo cuando**

- Compara tu pantalla con `inicio.png` y `inicio-movil.png`: mismos espacios, colores y jerarquía.
- El texto contrasta bien: ink-muted sobre ground y warning-ink-strong sobre warning-bg.
- En móvil no hay scroll horizontal y los botones ocupan todo el ancho.

**Commit:** `feat(landing): portada, franja de confianza y sección del problema`

## Paso 4 — Solución, flujo, roles, seguridad, piloto y precio

Objetivo: el resto del Inicio, de "La solución" hasta el llamado final, con el texto en `content/` y sin repetir marcado.

**Prompt para Cursor**

```text
En la raíz de este repo, adjunto `docs/landing/inicio.png` e `inicio-movil.png`. Continúa la página Inicio con estas secciones, cada una en `components/sections/` y con el texto en `src/content/home.ts`. Los h2 usan `SectionHeader`. Las tarjetas usan `Card` + `IconCircle`; los íconos son de lucide-react.

1. Solución (`Solution.tsx`, id `producto`): eyebrow "La solución", h2 "Un solo lugar para comunicar, cobrar y dar respuesta.", p "Esto es lo que ya funciona hoy en la app, para residentes, administración y consejo." Cuadrícula de 6 tarjetas (3 columnas en `lg`, 1 en móvil con ícono a la izquierda):
   - Megaphone / Comunicados con lectura confirmada / Publica avisos por audiencia y sabe quién los leyó, sin perseguir a nadie.
   - CreditCard / Pago en línea / PSE, Nequi, Daviplata o tarjeta. El pago se aplica solo y llega el comprobante.
   - Table2 / Cobro mensual y cuotas extraordinarias / Genera el cobro de todo el conjunto de una vez, con mora calculada.
   - ListChecks / Cartera y conciliación / Estado de cuenta por unidad y cierre del mes con todo registrado.
   - Wrench / Solicitudes con seguimiento / Cada solicitud tiene estado, responsable y conversación. Nada se pierde en el chat.
   - CalendarCheck / Mantenimiento preventivo / Calendario con recordatorios para que lo importante no se venza.
   Debajo, una tarjeta horizontal "En construcción" con píldoras neutras: Reservas de zonas comunes, Visitantes y portería, Paquetes, Asambleas, y el texto small "Los verás en la app cuando estén listos."
2. Cómo funciona (`HowItWorks.tsx`, id `como`, fondo surface con bordes border-soft): izquierda eyebrow, h2 "Un mes completo, sin salir de la app." y cinco pasos numerados (círculo accent-pressed con el número): 1 Genera el cobro (La administración crea el cobro o lo reparte por coeficiente.), 2 Avisa (Cada residente recibe la notificación y ve su saldo.), 3 Paga en línea (PSE, Nequi, Daviplata o tarjeta.), 4 Se aplica solo (El pago llega a la deuda y el comprobante, al correo.), 5 Concilia y cierra (Resumen del mes y todo registrado.), y al final "Queda registrado quién pagó, cuánto, cuándo y por qué medio." Derecha: ventana de navegador (barra de 36px con tres puntos) con `A2-1-Cartera.webp`. En móvil la imagen del navegador se reemplaza por `R2-3-Comprobante.webp` en marco de teléfono.
3. Roles (`Roles.tsx`, id `roles`): eyebrow "Para cada persona", h2 "Cada quien ve lo que le corresponde." Tres tarjetas card-lg: Residente (Users), Administración (Building2), Consejo (Eye), cada una con una frase y cuatro viñetas con Check:
   - Residente — "Todo lo de su unidad en el celular.": Ve cuánto debe y paga en línea / Recibe comunicados y confirma lectura / Crea solicitudes y las sigue / Descarga sus comprobantes.
   - Administración — "Un panel para operar el conjunto.": Cobra y concilia con menos trabajo / Publica avisos por audiencia / Atiende solicitudes con responsable / Programa mantenimientos.
   - Consejo — "Información al día, sin pedirla.": Consulta la cartera cuando quiera / Ve el estado de las solicitudes / Accede al registro de actividad / Decide con datos.
   En móvil muestra solo icono, título y frase.
4. Seguridad (`Security.tsx`, id `seguridad`, fondo surface): eyebrow "Confianza", h2 "La información de tu conjunto es de tu conjunto.", p "Manejamos datos personales y dinero de la comunidad. Por eso la seguridad y la transparencia son parte del producto, no un complemento." Cuatro tarjetas con fondo ground: Cada conjunto, aislado (Lock) / Un conjunto nunca ve datos de otro. · Datos personales protegidos (ShieldCheck) / Autorización explícita y tratamiento según la Ley 1581. · Acciones registradas (FileText) / Quedan guardadas las acciones sensibles, con quién y cuándo. · Acceso seguro (Shield) / Verificación en dos pasos para administradores. Al final, small con enlace a `/privacidad`: "Tratamiento de datos conforme a la Ley 1581 de 2012. Lee nuestra política de privacidad."
5. Piloto (`Pilot.tsx`, id `piloto`): eyebrow "Cómo empezar", h2 "Pruébalo en tu conjunto durante cuatro semanas.", p "Te acompañamos desde la configuración hasta el primer cobro, y decides con datos reales." Cuatro tarjetas con píldora de semana: Semana 1 Configuración (Cargamos unidades y residentes contigo y definimos los cobros.), Semana 2 Residentes entran (Invitamos a la comunidad y publicas los primeros comunicados.), Semana 3 Primer cobro (Generas el cobro del mes y los residentes pagan en línea.), Semana 4 Evaluación (Revisamos resultados juntos y decides cómo seguir.)
6. Precio (`Pricing.tsx`, id `precio`): tarjeta card-lg con h2 "Un precio claro, por unidad del conjunto." y "Sin letra pequeña. Las comisiones del medio de pago las define Wompi y se informan antes de activar los pagos." A la derecha, panel ground con `site.precio` en 40px y "por unidad al mes", tres líneas (Todos los módulos disponibles hoy / Acompañamiento en la puesta en marcha / Actualizaciones incluidas), botón "Hablemos de tu conjunto" a `/demo` y `site.condicionesPiloto` en small.
7. Llamado final (`FinalCta.tsx`, fondo accent-pressed, texto blanco): h2 "Lleva tu conjunto a un solo lugar.", p "Agenda una demo de 30 minutos y mira la app con los datos de tu propio conjunto." y botón blanco "Solicitar demo" (variante onDark).
8. Orden en Home: Hero, TrustBar, Problem, Solution, HowItWorks, Roles, Security, Pilot, Pricing, (FAQ queda para el siguiente paso), FinalCta.
9. Pruebas: Home renderiza las seis tarjetas de solución y los cuatro ítems en construcción; los enlaces del menú llevan a anclas existentes.

No agregues cifras, testimonios ni logos de clientes.
```

**Listo cuando**

- El scroll recorre las secciones en el orden del diseño y las anclas del menú funcionan.
- Ninguna sección repite marcado a mano: todo sale de `content/home.ts`.
- `[PRECIO]` y `[CONDICIONES DEL PILOTO]` aparecen tal cual hasta que los completes.

**Commit:** `feat(landing): solución, cómo funciona, roles, seguridad, piloto y precio`

## Paso 5 — Preguntas frecuentes y pasada responsive

Objetivo: un FAQ que se maneja con teclado y lector de pantalla, y una revisión de toda la página en tres anchos.

**Prompt para Cursor**

```text
En la raíz de este repo, adjunto `docs/landing/inicio.png` e `inicio-movil.png`.

1. FAQ (`Faq.tsx`, id `faq`, fondo surface, columna de 880px): h2 "Preguntas frecuentes" y cinco preguntas en `content/home.ts`. Usa el patrón de acordeón accesible: cada pregunta es un `<button>` dentro de un `<h3>`, con `aria-expanded` y `aria-controls`, y su respuesta en un `<div role="region" aria-labelledby>`. Solo una abierta a la vez; la primera abierta al cargar. Ícono Plus/Minus de lucide (aria-hidden). Alto mínimo 64px (56px en móvil). Teclado: Enter y Espacio alternan; Tab pasa de una pregunta a otra.
   Preguntas y respuestas (textuales):
   - ¿Qué necesita mi conjunto para empezar? / Una lista de unidades y residentes y los datos de cobro. Cargamos contigo el directorio y configuramos la app durante el piloto.
   - ¿Cómo pagan los residentes la administración? / En línea, con PSE, Nequi, Daviplata o tarjeta, a través de Wompi. El pago se aplica solo a la deuda y el residente recibe su comprobante por correo. Las comisiones las define Wompi.
   - ¿Mis datos están seguros? / Cada conjunto ve únicamente su información. Los datos personales se tratan conforme a la Ley 1581 de 2012, con autorización explícita del residente. No usamos biometría.
   - ¿Y las reservas, los visitantes, los paquetes y las asambleas? / Están en construcción y llegarán a la app por etapas. El piloto no depende de ellos: empiezas con comunicados, cobro, pagos y solicitudes.
   - ¿Cuánto cuesta y cuánto dura el piloto? / El piloto dura cuatro semanas con acompañamiento. El precio por unidad y las condiciones los conversamos en la demo: `site.precio` y `site.condicionesPiloto`.
2. Agrega al Home el FAQ entre Pricing y FinalCta.
3. Datos estructurados: genera un JSON-LD `FAQPage` a partir de las mismas preguntas y pónlo en el `<head>` del Home. Debe salir del mismo arreglo, nunca duplicado a mano.
4. Pasada responsive en 375, 768 y 1280px: sin scroll horizontal, nada recortado, objetivos táctiles ≥ 44px, el menú no se rompe, las imágenes no salen de su contenedor. Corrige lo que encuentres.
5. Pruebas: el FAQ abre una sola pregunta a la vez, `aria-expanded` cambia, el teclado funciona, y el JSON-LD contiene las cinco preguntas.
6. Prueba de Playwright (config mínima en `e2e/`): abre Inicio en 375px y en 1280px y verifica que `document.documentElement.scrollWidth` no supera el ancho de la ventana.
```

**Listo cuando**

- Puedes recorrer todo el FAQ solo con el teclado.
- `npm run test` y la prueba de Playwright pasan.
- Revisas el Inicio entero en tu teléfono real (usa la IP local del dev server) y se siente igual al diseño móvil.

**Commit:** `feat(landing): faq accesible, json-ld y pasada responsive`

## Paso 6 — Solicitud de demo: endpoint y formulario

Este paso tiene dos partes, cada una en su propia conversación de Cursor y con su propio commit: primero el backend, después el formulario.

### 6A — Endpoint público de leads (en la app FastAPI)

Objetivo: `POST /public/leads` guarda la solicitud, avisa al equipo y resiste el abuso básico.

**Prompt para Cursor**

```text
En el backend FastAPI existente (respeta las reglas del repo: routers en inglés, tablas en español, Pydantic v2, SQLAlchemy 2 async, Alembic, pytest).

Crea el endpoint público `POST /public/leads` para las solicitudes de demo de la landing. No requiere autenticación y no pertenece a ningún conjunto (no hay tenant).

1. Tabla `solicitud_demo` (migración Alembic): id (UUID), nombre, correo, celular, ciudad, conjunto, rol, unidades_rango, mensaje (nullable), consentimiento_version, consentimiento_en (timestamptz), ip_hash, estado (default 'nueva'), creado_en. CHECK para rol IN ('administrador','consejo','residente','otro'), unidades_rango IN ('hasta_50','51_150','151_300','mas_300') y estado IN ('nueva','contactada','descartada'). Índices por estado y creado_en.
2. Esquema Pydantic de entrada: nombre (2-120), correo (EmailStr, se guarda en minúsculas), celular (7-20, solo dígitos, espacios, + y -), ciudad (2-80), conjunto (2-120), rol, unidades_rango, mensaje (opcional, máx. 1000), `acepta_tratamiento` (debe ser true) y `sitio_web` (honeypot, opcional). Recorta espacios. `extra="forbid"`.
3. La versión del consentimiento la pone el servidor desde una constante `CONSENTIMIENTO_LEADS_VERSION = "2026-11"`, nunca el cliente.
4. Honeypot: si `sitio_web` trae texto, responde 202 igual que si hubiera funcionado, sin guardar nada ni enviar correo.
5. Límite de uso con Redis: máximo 5 solicitudes por hora y 20 por día por IP; al pasarse responde 429 con el formato de error del proyecto y cabecera `Retry-After`. Guárdalo como función reutilizable (H7 lo unificará con los demás límites).
6. No guardes la IP: guarda `ip_hash` = HMAC-SHA256(ip, secreto) con el secreto en una variable de entorno (`LEADS_IP_PEPPER`). Respeta `X-Forwarded-For` solo detrás del proxy configurado.
7. Tras guardar, encola un job ARQ `notificar_solicitud_demo` que envía un correo a `LEADS_NOTIFY_EMAIL` con los datos de la solicitud, usando el servicio de correo que ya exista. Si el correo falla, la solicitud igual queda guardada (reintento del job, sin afectar la respuesta).
8. Respuesta: 202 con `{"ok": true}`. Nada de datos personales en los logs ni en Sentry (filtra `correo`, `celular` y `nombre`).
9. CORS: agrega el origen de la landing (`LANDING_ORIGINS`, lista por entorno) a la lista permitida actual, solo métodos POST y OPTIONS para esta ruta. Nunca `*`.
10. Documenta la ruta en OpenAPI con el tag "público" y ejecuta `make gen-api` para que el contrato quede al día.
11. Pruebas pytest: guarda y responde 202; sin consentimiento da 422; correo inválido da 422; rol inválido da 422; honeypot responde 202 y no crea fila; la sexta solicitud de una IP en una hora da 429 con Retry-After; el correo se guarda en minúsculas; el job se encola; los logs no contienen el correo.
12. Variables nuevas en `.env.example`: `LEADS_NOTIFY_EMAIL`, `LEADS_IP_PEPPER`, `LANDING_ORIGINS`.
```

**Listo cuando**

- `pytest` y los linters pasan, y la migración sube y baja sin errores.
- Con `curl` a tu API local obtienes 202 y la fila aparece en `solicitud_demo`.
- Te llega el correo de aviso (o el job queda encolado si usas el correo falso de desarrollo).

**Commit:** `feat(api): endpoint público de solicitudes de demo`

### 6B — Formulario de demo (en la landing)

Objetivo: la página `/demo` envía la solicitud, valida en el navegador, maneja errores y pasa a `/gracias`.

**Prompt para Cursor**

```text
En la raíz de este repo, adjunto `docs/landing/demo.png`.

Implementa la página `/demo` con dos columnas desde `lg` (apiladas en móvil):
- Izquierda: pill "Demo de 30 minutos", h1 "Mira la app con los datos de tu conjunto.", p "Cuéntanos de tu conjunto y agendamos una demostración. Sin compromiso.", y "Qué pasa después" con tres pasos numerados: Te escribimos (Confirmamos fecha y hora según tu agenda.), Demo con tu caso (Recorremos la app con el ejemplo de tu conjunto.), Tú decides (Si te sirve, armamos el piloto de cuatro semanas.).
- Derecha: tarjeta card-lg con el formulario "Solicitar demo".

Formulario con React Hook Form + Zod (`src/lib/schemas.ts`, mismos límites que la API):
- Campos con `<label>` visible: Nombre completo, Correo electrónico, Celular o WhatsApp, Ciudad, Nombre del conjunto o edificio, ¿Algo que quieras contarnos? (opcional, textarea).
- Tu rol: grupo de opciones (inputs `radio` reales con aspecto de chip, alto 44px): Administrador/a, Consejo, Residente, Otro.
- Número de unidades: Hasta 50, 51 a 150, 151 a 300, Más de 300.
- Casilla obligatoria: "Autorizo el tratamiento de mis datos personales para contactarme sobre esta demo, conforme a la Ley 1581 de 2012. Responsable: [RAZÓN SOCIAL]. Conoce la política de privacidad." (el responsable sale de `site`, y "política de privacidad" enlaza a `/privacidad` en pestaña nueva).
- Campo trampa `sitio_web`: fuera de pantalla, `tabIndex={-1}`, `aria-hidden`, `autoComplete="off"`. Se envía tal cual.
- Mensajes de error en español, debajo de cada campo y enlazados con `aria-describedby`; al enviar con errores, el foco va al primer campo inválido.
- Envío: `POST ${import.meta.env.VITE_API_URL}/public/leads` con JSON (`src/lib/api.ts`, con timeout de 10 s). Mientras envía, el botón se desactiva y dice "Enviando…". Éxito (202): navega a `/gracias`. Error 429: mensaje "Hiciste varios intentos seguidos. Prueba de nuevo más tarde o escríbenos a [CORREO]." Error de red o 5xx: "No pudimos enviar tu solicitud. Intenta de nuevo o escríbenos a [CORREO]." El mensaje de error va en un `role="alert"`.
- No guardes nada del formulario en localStorage ni cookies.
- `.env.example` con `VITE_API_URL=http://localhost:8000`.
- Pruebas (Vitest + Testing Library, `fetch` simulado): muestra errores de validación; el envío correcto navega a `/gracias`; 429 y error de red muestran su mensaje; el campo trampa viaja vacío; el botón queda desactivado mientras envía.
- Prueba Playwright que llena el formulario con la API interceptada y llega a `/gracias`.
```

**Listo cuando**

- Con la API local corriendo, una solicitud real aparece en la base de datos y te llega el aviso.
- El formulario se puede completar solo con teclado y los errores se anuncian.
- Sin la API encendida, el mensaje de error aparece y el formulario conserva lo escrito.

**Commit:** `feat(landing): formulario de solicitud de demo`

## Paso 7 — Gracias y Política de privacidad

Objetivo: las dos páginas que faltan, con el texto legal separado y un seguro para que no se publique sin revisión de un abogado.

**Prompt para Cursor**

```text
En la raíz de este repo, adjunto `docs/landing/gracias.png` y `privacidad.png`.

1. Página `/gracias`: círculo de 72px en success-bg con ícono Check (success-ink), h1 "Recibimos tu solicitud.", p "Te escribiremos a tu correo en [PLAZO DE RESPUESTA] para acordar la fecha de la demo." (el plazo sale de `site`), tarjeta card-lg "Para aprovechar la demo, ten a la mano" con tres líneas con Check: "Cuántas unidades tiene el conjunto y cómo cobran hoy la administración." / "Cómo se comunican con los residentes (grupos de WhatsApp, cartelera, correo)." / "Las dudas del consejo o de la administración, para resolverlas en la demo." y botón secondary "Volver al inicio". Columna centrada de 760px. `noindex`. El h1 recibe el foco al cargar la página para que los lectores de pantalla la anuncien.
2. Página `/privacidad`: h1 "Política de privacidad", p "Cómo tratamos los datos personales de residentes, administradores y consejos, conforme a la Ley 1581 de 2012. Última actualización: [FECHA]." Debajo, un índice lateral "En esta página" (sticky en `lg`, oculto en móvil) con enlaces a las siete secciones, y las secciones como tarjetas con h2. Todo el texto en `src/content/privacidad.ts`, no en el componente. Secciones:
   - Responsable del tratamiento: [RAZÓN SOCIAL], NIT [NIT], domicilio en [CIUDAD]. Contacto para temas de datos personales: [CORREO].
   - Qué datos tratamos: "Solo los necesarios para operar el servicio en cada conjunto:" + viñetas (identificación y contacto: nombre, correo y celular; datos de la unidad: torre, apartamento y vínculo con el conjunto; datos de pagos y cartera de la unidad, y que los pagos con tarjeta o PSE los procesa Wompi y no guardamos datos de tarjetas; actividad en la app: comunicados leídos, solicitudes y registro de acciones sensibles).
   - Para qué los usamos: "Para prestar el servicio contratado por el conjunto y nada más:" + viñetas (enviar comunicados, notificaciones y recordatorios; gestionar cobro, pagos y conciliación; atender solicitudes y mantenimientos; garantizar la seguridad y dejar trazabilidad de acciones sensibles).
   - Sin biometría: "No usamos huella ni reconocimiento facial. El ingreso de visitantes se valida con código QR, tarjeta de proximidad o validación del guardia."
   - Tus derechos como titular: "Puedes ejercer en cualquier momento los derechos que reconoce la Ley 1581 de 2012:" + viñetas (conocer, actualizar y rectificar tus datos; solicitar prueba de la autorización; ser informado sobre el uso de tus datos; revocar la autorización y solicitar la supresión cuando proceda; presentar quejas ante la Superintendencia de Industria y Comercio).
   - Cómo ejercer tus derechos: "Escríbenos a [CORREO] indicando tu nombre, el conjunto y tu solicitud. Responderemos dentro de los plazos que fija la ley: [PLAZOS LEGALES]."
   - Seguridad y conservación: "Cada conjunto accede únicamente a su propia información. Los administradores usan verificación en dos pasos y las acciones sensibles quedan registradas. Conservamos los datos mientras dure el servicio y los plazos legales aplicables: [PERIODO DE CONSERVACIÓN]."
3. Seguro legal: en `site.ts` agrega `privacidadRevisada: false`. Mientras sea false, la página muestra arriba un aviso warning-bg: "Borrador para revisión legal. Un abogado debe revisarlo antes de publicarlo." Cuando sea true, el aviso desaparece. Los marcadores nuevos ([FECHA], [CIUDAD], [PLAZOS LEGALES], [PERIODO DE CONSERVACIÓN]) también viven en `site.ts`.
4. En el formulario de `/demo`, el enlace "política de privacidad" apunta a esta página.
5. Pruebas: /gracias muestra su h1 con foco y su `noindex`; /privacidad renderiza las siete secciones y el aviso solo cuando `privacidadRevisada` es false.
```

**Listo cuando**

- Las dos páginas coinciden con los diseños y el índice lateral lleva a cada sección.
- Cambiar `privacidadRevisada` a true quita el aviso sin tocar el componente.
- Pide a tu abogado que revise `content/privacidad.ts` antes del Paso 9.

**Commit:** `feat(landing): páginas gracias y privacidad con aviso de revisión legal`

## Paso 8 — SEO, accesibilidad y rendimiento

Objetivo: que Google y las redes entiendan la página, que sea usable para todos y que cargue rápido incluso con datos móviles.

**Prompt para Cursor**

```text
En la raíz de este repo.

SEO
1. Genera en el build `sitemap.xml` (solo `/`, `/demo` y `/privacidad`, con la URL de `site.dominio`) y agrega `public/robots.txt` que permita todo y apunte al sitemap. `/gracias` queda fuera y con noindex.
2. Open Graph y Twitter Card completas en todas las páginas, con `og:image` apuntando a `public/og.png` (1200x630; si no existe aún, deja un marcador visible en el README para que yo la añada) y `og:locale` es_CO.
3. JSON-LD `Organization` (nombre y URL) en el Home, además del `FAQPage` que ya existe.

Rendimiento
4. Todas las imágenes de `src/assets/app/` en WebP con `width`/`height`, `loading="lazy"` salvo la primera del hero, y `srcset` con dos tamaños cuando tenga sentido.
5. Presupuesto: el JavaScript del Home no debe superar 150 KB comprimido. Si se pasa, divide el código por ruta. Reporta el tamaño real al terminar.
6. Sin fuentes ni scripts de terceros. La fuente DM Sans se precarga (`<link rel="preload">` del peso 400 y 700, formato woff2).

Accesibilidad
7. Instala `@axe-core/playwright` y agrega una prueba que corra axe sobre `/`, `/demo`, `/gracias` y `/privacidad` en 375 y 1280px; debe dar cero violaciones.
8. Revisa a mano: un solo h1 por página, orden lógico de títulos, `alt` en todas las imágenes de contenido, enlaces con texto que se entienda fuera de contexto, `prefers-reduced-motion` respetado, y que todo el sitio funcione solo con teclado.

Calidad del contenido
9. `scripts/check-placeholders.mjs`: recorre `dist/` y falla si encuentra marcadores como `[PRECIO]`, `[CORREO]` o cualquier texto entre corchetes en mayúsculas. También falla si `privacidadRevisada` es false. Se ejecuta en `npm run build:prod`, que es el que usará el despliegue; `npm run build` normal no lo ejecuta.
10. `npm run lighthouse`: ejecuta Lighthouse contra `npm run preview` en móvil y reporta las cuatro categorías.
```

**Listo cuando**

- Lighthouse móvil: Rendimiento ≥ 90, Accesibilidad 100, Buenas prácticas ≥ 95, SEO 100.
- La prueba de axe pasa en las cuatro páginas y los dos anchos.
- `npm run build:prod` falla mientras queden marcadores, y esa falla es la esperada.

**Commit:** `feat(landing): seo, accesibilidad, presupuesto de rendimiento y verificación de marcadores`

## Paso 9 — Despliegue, dominio y cabeceras de seguridad

Objetivo: la landing publicada en tu dominio con HTTPS, cabeceras de seguridad y una integración continua que no deja pasar errores.

**Prompt para Cursor**

```text
En la raíz de este repo y en `.github/workflows/`.

1. `public/_headers` (formato de Cloudflare Pages) con:
   - Para `/*`: Content-Security-Policy con default-src 'self'; img-src 'self' data:; font-src 'self'; style-src 'self'; script-src 'self'; connect-src 'self' https://api.[DOMINIO]; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'. Además X-Content-Type-Options: nosniff, Referrer-Policy: strict-origin-when-cross-origin, Permissions-Policy: camera=(), microphone=(), geolocation=() y Strict-Transport-Security de un año.
   - Para `/assets/*`: Cache-Control public, max-age=31536000, immutable.
   - Para las páginas HTML: Cache-Control public, max-age=0, must-revalidate.
   El dominio de la API sale de una variable al construir; no lo escribas a mano en el archivo.
2. Si la CSP bloquea los scripts en línea que genera vite-react-ssg para hidratar, resuélvelo con hashes SHA-256 calculados en el build (nunca con 'unsafe-inline') y explícame qué hiciste.
3. `public/_redirects`: de www al dominio sin www, con 301.
4. Workflow de GitHub Actions `landing-ci.yml`, en cada pull request y en `main`: instalar con `npm ci`, lint, typecheck, test, `npm run build`, axe con Playwright y el chequeo de presupuesto de JavaScript. Caché de npm.
5. `DEPLOY.md` con los pasos exactos para Cloudflare Pages: repositorio, directorio raíz vacío (la raíz del repositorio), comando `npm run build:prod`, directorio de salida `dist`, versión de Node, variable `VITE_API_URL` por entorno, rama de producción `main` y vistas previas por pull request.
6. Pantalla 404 final y verificación de que `/demo`, `/gracias` y `/privacidad` abren directo (sin pasar por el inicio) en el hosting.
7. Prueba el sitio ya construido con las cabeceras puestas: `npm run preview` no las aplica, así que usa `npx wrangler pages dev dist` y confirma en la consola del navegador que no hay violaciones de CSP en ninguna página ni al enviar el formulario.
```

**Lo que haces tú (fuera de Cursor)**

- [ ] Crear la cuenta de Cloudflare, conectar el repositorio y configurar el proyecto de Pages con los valores de `DEPLOY.md`.
- [ ] Apuntar el dominio a Pages (CNAME) y activar HTTPS.
- [ ] En el backend de producción: `LANDING_ORIGINS` con el dominio real de la landing, `LEADS_NOTIFY_EMAIL` y `LEADS_IP_PEPPER` (un valor aleatorio y largo).
- [ ] Completar todos los marcadores de `site.ts` y el contenido de `privacidad.ts` revisado por tu abogado, y poner `privacidadRevisada: true`.
- [ ] Reemplazar las capturas de diseño por capturas reales de la app y añadir `public/og.png`.
- [ ] Probar una solicitud real de punta a punta en producción y confirmar que te llega el aviso.

Las vistas previas por pull request usan otra URL: para que su formulario funcione en pruebas, agrega ese origen a `LANDING_ORIGINS` del entorno de pruebas del backend, nunca un comodín.

**Listo cuando**

- La landing abre en tu dominio con candado, y www redirige al dominio principal.
- Las cabeceras aparecen en la pestaña Network y la consola no muestra violaciones de CSP.
- `build:prod` pasa solo cuando los marcadores y la revisión legal están completos.

**Commit:** `chore(landing): cabeceras de seguridad, redirecciones, ci y guía de despliegue`

## Antes de publicar

El build de producción se niega a publicar mientras falte alguno de estos datos; todos viven en `src/content/site.ts` salvo el texto legal.

| Marcador | Qué va | Quién lo define |
| --- | --- | --- |
| `[PRECIO]` | Precio por unidad al mes | Tú |
| `[CONDICIONES DEL PILOTO]` | Costo, garantía o condiciones del piloto | Tú |
| `[RAZÓN SOCIAL]` y `[NIT]` | Datos de tu empresa o de ti como persona natural | Tú, con tu contador |
| `[CORREO]` y `[WHATSAPP]` | Canales de contacto y de derechos del titular | Tú |
| `[PLAZO DE RESPUESTA]` | Cuánto tardas en contestar una demo | Tú |
| `[DOMINIO]` | Dominio de la landing y de la API | Tú |
| `[FECHA]`, `[CIUDAD]`, `[PLAZOS LEGALES]`, `[PERIODO DE CONSERVACIÓN]` | Texto de la política de privacidad | Tu abogado |

Tres cosas más antes de compartir el enlace con clientes:

- La sección de seguridad menciona verificación en dos pasos para administradores y registro de acciones sensibles. Eso lo entrega el hito de producción (H7), así que no publiques la landing antes de tenerlo.
- Las pantallas que se ven son diseños. Cuando la app corra, cambia las capturas por reales.
- No hay cifras, testimonios ni logos de clientes porque todavía no existen. Cuando el piloto termine, la sección de confianza es el lugar para ponerlos con permiso del cliente.
