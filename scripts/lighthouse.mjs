import { spawn } from 'node:child_process'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const port = 4173
const url = `http://127.0.0.1:${port}/`
const outDir = path.join(root, 'lighthouse-reports')

function run(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: root,
      stdio: ['ignore', 'pipe', 'pipe'],
      ...options,
    })
    let stdout = ''
    let stderr = ''
    child.stdout.on('data', (chunk) => {
      stdout += chunk
    })
    child.stderr.on('data', (chunk) => {
      stderr += chunk
    })
    child.on('error', reject)
    child.on('close', (code) => {
      resolve({ code: code ?? 1, stdout, stderr })
    })
  })
}

async function waitForServer(timeoutMs = 120_000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url)
      if (res.ok || res.status === 404) return
    } catch {
      // keep waiting
    }
    await new Promise((r) => setTimeout(r, 500))
  }
  throw new Error(`Preview no respondió en ${url}`)
}

await mkdir(outDir, { recursive: true })

const preview = spawn(
  'npx',
  ['vite', 'preview', '--host', '127.0.0.1', '--port', String(port)],
  { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] },
)

try {
  await waitForServer()

  const reportPath = path.join(outDir, 'mobile.json')
  const lh = await run(
    'npx',
    [
      '--yes',
      'lighthouse',
      url,
      '--only-categories=performance,accessibility,best-practices,seo',
      '--form-factor=mobile',
      '--screenEmulation.mobile=true',
      '--output=json',
      `--output-path=${reportPath}`,
      '--chrome-flags=--headless --no-sandbox --disable-gpu',
      '--quiet',
    ],
    { env: { ...process.env } },
  )

  if (lh.code !== 0) {
    console.error(lh.stdout)
    console.error(lh.stderr)
    throw new Error(`Lighthouse falló con código ${lh.code}`)
  }

  const report = JSON.parse(
    await import('node:fs/promises').then((fs) =>
      fs.readFile(reportPath, 'utf8'),
    ),
  )
  const scores = Object.fromEntries(
    Object.entries(report.categories).map(([key, value]) => [
      key,
      Math.round((value.score ?? 0) * 100),
    ]),
  )

  const summary = {
    url,
    scores,
    thresholds: {
      performance: 90,
      accessibility: 100,
    },
  }
  await writeFile(
    path.join(outDir, 'mobile-summary.json'),
    `${JSON.stringify(summary, null, 2)}\n`,
  )

  console.log('Lighthouse móvil')
  for (const [key, score] of Object.entries(scores)) {
    console.log(`- ${key}: ${score}`)
  }

  if (
    scores.performance < 90 ||
    scores.accessibility < 100
  ) {
    process.exitCode = 1
  }
} finally {
  preview.kill('SIGTERM')
}
