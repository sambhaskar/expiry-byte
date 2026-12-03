import { createStore } from './store.mjs'
import { readSettings } from './config.mjs'
const store = createStore(readSettings().DATABASE_URL)
try { await store.migrate(); console.log('Payment order, receipt and webhook tables are ready.') }
catch { console.error('Database setup failed. Check database connectivity.'); process.exitCode = 1 }
finally { await store.close() }
