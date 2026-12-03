import { readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'

export function readSettings() {
  let local = {}
  try { local = parseEnv(readFileSync(new URL('../.env', import.meta.url), 'utf8').replace(/^\uFEFF/, '')) }
  catch (error) { if (error.code !== 'ENOENT') throw error }
  return { ...local, ...process.env }
}
