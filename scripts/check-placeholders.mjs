import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')
const marker = /\[[A-ZÁÉÍÓÚÜÑ][A-ZÁÉÍÓÚÜÑ0-9\s./_-]*\]/u

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...(await walk(full)))
    } else if (/\.(html|txt|xml)$/i.test(entry.name)) {
      files.push(full)
    }
  }
  return files
}

async function loadPrivacidadRevisada() {
  try {
    const source = await readFile(path.join(root, 'src/content/site.ts'), 'utf8')
    const match = source.match(/privacidadRevisada\s*:\s*(true|false)/)
    if (!match) {
      return { present: false, value: false }
    }
    return { present: true, value: match[1] === 'true' }
  } catch {
    return { present: false, value: false }
  }
}

const findings = []
const files = await walk(distDir)

for (const file of files) {
  const text = await readFile(file, 'utf8')
  const matches = text.match(marker)
  if (matches) {
    findings.push(`${path.relative(root, file)}: ${[...new Set(matches)].join(', ')}`)
  }
}

const privacy = await loadPrivacidadRevisada()
if (!privacy.present || !privacy.value) {
  findings.push(
    'src/content/site.ts: privacidadRevisada debe ser true antes de publicar',
  )
}

if (findings.length > 0) {
  console.error('check-placeholders: marcadores o revisión legal pendientes')
  for (const line of findings) {
    console.error(`- ${line}`)
  }
  process.exit(1)
}

console.log('check-placeholders: ok')
