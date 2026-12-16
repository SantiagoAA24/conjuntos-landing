# Despliegue en GitHub Pages

La landing se publica con dominio propio:

`https://propizona.com`

Con dominio custom, la ruta base es `/` (no `/propizona-landing/`).

La URL de proyecto (`https://<usuario>.github.io/propizona-landing/`) sigue existiendo como respaldo si no hay dominio custom; en ese caso la base sería `/propizona-landing/`.

## Variables de entorno en el build

| Variable | Local (default) | Producción (dominio propio) |
| --- | --- | --- |
| `VITE_BASE_PATH` | `/` | `/` |
| `VITE_SITE_URL` | `https://propizona.com` (sin barra final) | Igual |
| `VITE_API_URL` | `http://localhost:8000` | Origen HTTPS de la API de leads |

Ejemplo de build de producción:

```bash
VITE_BASE_PATH=/ \
VITE_SITE_URL=https://propizona.com \
VITE_API_URL=https://api.tu-dominio.com \
npm run build:prod
```

`build:prod` falla mientras queden marcadores en el HTML, `privacidadRevisada` sea `false`, o `VITE_SITE_URL` no sea `https://…` sin barra final.

## Dominio custom

1. En Hostinger (DNS): cuatro registros A de `@` a las IPs de GitHub Pages y CNAME de `www` a `<usuario>.github.io`.
2. En el repo: `public/CNAME` con `propizona.com` (incluido en el deploy).
3. Repo → Settings → Pages → Custom domain → `propizona.com` → Enforce HTTPS.
4. Variables de Actions: `VITE_BASE_PATH=/`, `VITE_SITE_URL=https://propizona.com`, `VITE_API_URL=…`.
5. En el backend, agrega el origen a `LANDING_ORIGINS` (por ejemplo `https://propizona.com`).

## GitHub Actions / Pages

1. Settings → Pages → Build and deployment: GitHub Actions.
2. El artefacto a publicar es `dist/` (incluye `.nojekyll`, `404.html` y `CNAME`).
3. Configura las variables anteriores en el entorno del workflow.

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

Cuando haya un host que sí permita cabeceras (p. ej. Cloudflare Pages), se puede reactivar el contenido de `_headers.inactive` como `_headers`.

## Comprobaciones locales con base path de proyecto

```bash
VITE_BASE_PATH=/propizona-landing/ \
VITE_SITE_URL=https://example.github.io/propizona-landing \
VITE_API_URL=http://localhost:8000 \
npm run build

npm run preview
# Abre http://127.0.0.1:4173/propizona-landing/

npm run test:e2e:pages
```

El preview debe servir `index.html`, `demo/`, `gracias/`, `privacidad/` y `404.html` bajo la base.
