import { cp, mkdir } from 'node:fs/promises'
const source = new URL('../apps/vite/dist/', import.meta.url)
const output = new URL('../dist/', import.meta.url)
await mkdir(output, { recursive: true })
await cp(source, output, { recursive: true, force: true })
console.log('Website staged in dist/ for hosting.')