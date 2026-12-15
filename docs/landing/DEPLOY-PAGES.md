# Despliegue en GitHub Pages

La landing se publica como sitio de proyecto en:

`https://<usuario>.github.io/conjuntos-landing/`

No usa dominio propio: la ruta base es `/conjuntos-landing/`.

## Variables de entorno en el build

| Variable | Local (default) | GitHub Pages |
| --- | --- | --- |
| `VITE_BASE_PATH` | `/` | `/conjuntos-landing/` |
| `VITE_SITE_URL` | `https://usuario.github.io/conjuntos-landing` (sin barra final) | Igual, con tu usuario |
| `VITE_API_URL` | `http://localhost:8000` | Origen HTTPS de la API de leads |

Ejemplo de build de producción:

```bash
VITE_BASE_PATH=/conjuntos-landing/ \
VITE_SITE_URL=https://TU-USUARIO.github.io/conjuntos-landing \
VITE_API_URL=https://api.tu-dominio.com \
npm run build:prod
```

`build:prod` falla mientras queden marcadores en el HTML, `privacidadRevisada` sea `false`, o `VITE_SITE_URL` no sea `https://…` sin barra final.

## GitHub Actions / Pages

1. Settings → Pages → Build and deployment: GitHub Actions (o carpeta `/docs` / branch, según tu workflow).
2. El artefacto a publicar es `dist/` (incluye `.nojekyll` y `404.html`).
3. Configura los secretos/variables anteriores en el entorno del workflow.
4. En el backend, agrega el origen de la landing a `LANDING_ORIGINS` (por ejemplo `https://TU-USUARIO.github.io`).

## Cabeceras de seguridad

GitHub Pages **no** permite un archivo `_headers` (eso es de Cloudflare Pages). El archivo de referencia está en `public/_headers.inactive` y no se publica como cabeceras reales.

En el build se inyecta una etiqueta:

```html
<meta http-equiv="Content-Security-Policy" content="…" />
```

con CSP sin `unsafe-inline`, hashes SHA-256 de los scripts en línea de hidratación/JSON-LD, y `connect-src` hacia `VITE_API_URL`.

Limitaciones de Pages (no se pueden aplicar vía meta):

- **HSTS** (`Strict-Transport-Security`): solo cabecera HTTP; Pages no la deja configurar.
- **frame-ancestors**: la CSP en `<meta http-equiv>` la ignora el navegador; no sustituye `X-Frame-Options` / CSP por cabecera.

Cuando haya dominio propio en un host que sí permita cabeceras (p. ej. Cloudflare Pages), se puede reactivar el contenido de `_headers.inactive` como `_headers`.

## Comprobaciones locales con base path

```bash
VITE_BASE_PATH=/conjuntos-landing/ \
VITE_SITE_URL=https://example.github.io/conjuntos-landing \
VITE_API_URL=http://localhost:8000 \
npm run build

npm run preview
# Abre http://127.0.0.1:4173/conjuntos-landing/

npm run test:e2e:pages
```

El preview debe servir `index.html`, `demo/`, `gracias/`, `privacidad/` y `404.html` bajo la base.
