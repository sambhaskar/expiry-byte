import './sync-payment-catalog.mjs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
const cwd = fileURLToPath(new URL('../apps/vite/', import.meta.url))
for (const script of ['node_modules/vite/bin/vite.js', 'scripts/prerender.mjs']) {
  const args = script.includes('/vite/') ? [script, 'build'] : [script]
  const result = spawnSync(process.execPath, args, { cwd, stdio: 'inherit', env: process.env })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}
await import('./stage-site.mjs')
