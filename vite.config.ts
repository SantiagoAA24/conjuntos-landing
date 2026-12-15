import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import react from '@vitejs/plugin-react'
import type { ViteReactSSGOptions } from 'vite-react-ssg'
import { loadEnv } from 'vite'
import { defineConfig } from 'vitest/config'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

function normalizeBase(value: string | undefined): string {
  if (!value || value.trim() === '') {
    return '/'
  }
  const withLeading = value.startsWith('/') ? value : `/${value}`
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, rootDir, '')
  const base = normalizeBase(
    process.env.VITE_BASE_PATH ?? env.VITE_BASE_PATH ?? '/',
  )

  const ssgOptions: ViteReactSSGOptions = {
    entry: 'src/main.tsx',
    dirStyle: 'nested',
    includedRoutes(paths) {
      const unique = new Set(
        paths
          .filter((p) => p !== '*' && !p.includes('*'))
          .map((p) => (p.startsWith('/') ? p : `/${p}`)),
      )
      unique.add('/404')
      return [...unique]
    },
    async onFinished() {
      const distDir = path.resolve(rootDir, 'dist')
      const mod = await import(
        pathToFileURL(path.resolve(rootDir, 'scripts/postbuild-pages.mjs')).href
      )
      await mod.postbuildPages(distDir)
    },
  }

  return {
    base,
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, 'src'),
      },
    },
    // vitest/config no tipa ssgOptions; vite-react-ssg lo lee en build
    ...({ ssgOptions } as object),
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      globals: true,
      exclude: ['**/node_modules/**', '**/dist/**', '**/e2e/**'],
    },
  }
})
