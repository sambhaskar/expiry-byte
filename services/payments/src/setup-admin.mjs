import { randomBytes } from 'node:crypto'
import { readFile, writeFile, chmod } from 'node:fs/promises'
import { hashPassword } from './admin.mjs'
const envFile = new URL('../.env', import.meta.url)
let env = await readFile(envFile, 'utf8')
if (/^ADMIN_PASSWORD_HASH=/m.test(env)) { console.log('Admin access is already configured.'); process.exit(0) }
const password = randomBytes(18).toString('base64url')
const hash = await hashPassword(password)
env += `\nADMIN_EMAIL=hello@experibyte.com\nADMIN_PASSWORD_HASH=${hash}\n`
await writeFile(envFile, env, { mode: 0o600 })
await chmod(envFile, 0o600)
await writeFile(new URL('../.admin-access.txt', import.meta.url), `Local admin dashboard\nURL: http://localhost:5174/admin\nEmail: hello@experibyte.com\nPassword: ${password}\n\nPrivate local access file. Do not commit or share. Configure ADMIN_EMAIL and ADMIN_PASSWORD_HASH in your hosting environment before deploying.\n`, { mode: 0o600 })
console.log('Admin configured. Credentials saved privately in services/payments/.admin-access.txt.')
