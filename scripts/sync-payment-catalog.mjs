import { readFile, writeFile } from 'node:fs/promises'
const source = new URL('../apps/vite/client/lib/template-catalog.json', import.meta.url)
const destination = new URL('../services/payments/catalog.json', import.meta.url)
const catalog = JSON.parse(await readFile(source, 'utf8'))
for (const product of catalog) {
  if (!/^[a-z0-9-]+$/.test(product.id) || !/^\d+\.\d+\.\d+$/.test(product.version) || !Number.isSafeInteger(product.priceInr) || product.priceInr < 1) throw new Error('Invalid payment catalogue entry.')
}
await writeFile(destination, JSON.stringify(catalog, null, 2) + '\n')
console.log('Payment catalogue synced with website prices.')
