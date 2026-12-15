/** Une una ruta de la app con `import.meta.env.BASE_URL` (siempre con barra final). */
export function withBase(path: string): string {
  if (
    path.startsWith('#') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:') ||
    path.startsWith('http://') ||
    path.startsWith('https://')
  ) {
    return path
  }

  const base = import.meta.env.BASE_URL
  const normalized = path.startsWith('/') ? path.slice(1) : path
  return `${base}${normalized}`
}

export function isInternalAppPath(path: string): boolean {
  return path.startsWith('/') && !path.startsWith('//')
}
