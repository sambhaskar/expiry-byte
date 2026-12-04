import test from 'node:test'
import assert from 'node:assert/strict'
import { randomBytes, randomUUID, createHmac } from 'node:crypto'
import { mkdtemp, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { createCashfree } from '../src/cashfree.mjs'
import { createPayments } from '../src/payments.mjs'
const live = { CASHFREE_ENV:'production', CASHFREE_CLIENT_ID:'example-live-client-id', CASHFREE_CLIENT_SECRET:'cfsk_ma_prod_example_only', FRONTEND_URL:'https://experibyte.com', PUBLIC_BACKEND_URL:'https://experibyte-payments.onrender.com', CHECKOUT_ENABLED:'true', PRODUCTION_LAUNCH_APPROVED:'true' }
const buyer = {name:'Test buyer',email:'example@example.com',phone:'9999999999',productIds:['sample']}
const product = {id:'sample',name:'Sample',version:'1.0.0',priceInr:2499,readyForSale:true}
function fixture(settings, records = new Map(), catalog = [product]) {
 let calls=0
 const store = {
  async ensureOrder(order) { const old=[...records.values()].find(row=>row.requestKey===order.requestKey);if(old)return old;const row={...order,status:'pending'};records.set(row.id,row);return row },
  async withPaymentSession(id, create) {const row=records.get(id);if(!row.paymentSessionId)row.paymentSessionId=(await create(row)).payment_session_id;return row},
  async getOrder(id){return records.get(id)},
  async markPaid(id){const row=records.get(id);row.status='paid';return row},
  async recordWebhook(){},
 }
 const cashfree={async createOrder(order){calls++;return {payment_session_id:'mock-session'}},async getOrder(id){return {order_id:id,order_status:'PAID',order_currency:'INR',order_amount:2499}}}
 return {service:createPayments({store,cashfree,catalog,settings}),records,get calls(){return calls},key:randomUUID(),token:randomBytes(32).toString('base64url')}
}
test('production adapter uses only the live API; rejects mixed credentials',async()=>{
 const calls=[]
 const gateway=createCashfree(live,async(url,options)=>{calls.push({url,options});return new Response(JSON.stringify({order_status:'ACTIVE'}),{status:200})})
 await gateway.getOrder('nonexistent-mock-order')
 assert.equal(calls[0].url,'https://api.cashfree.com/pg/orders/nonexistent-mock-order')
 await gateway.createOrder({id:'mock',requestKey:randomUUID(),amountPaise:249900,customer:{name:'Mock',email:'mock@example.com',phone:'9999999999'}})
 const sent=JSON.parse(calls[1].options.body)
 assert.equal(sent.order_amount,2499)
 assert.equal(sent.order_meta.notify_url,live.PUBLIC_BACKEND_URL+'/api/store/webhooks/cashfree')
 assert(!sent.order_note.includes('SANDBOX'))
 assert.throws(()=>createCashfree({...live,CASHFREE_CLIENT_ID:'TEST-example',CASHFREE_CLIENT_SECRET:'cfsk_ma_test_example'}),{status:503})
 assert.throws(()=>createCashfree({...live,CASHFREE_ENV:'sandbox'}),{status:503})
})
test('production cannot create a charge without launch approval, HTTPS or sale-ready files',async()=>{
 for(const options of [{PRODUCTION_LAUNCH_APPROVED:'false'},{CHECKOUT_ENABLED:'false'},{FRONTEND_URL:'http://localhost:5174'},{DOWNLOADS_DIR:''}]){
  const f=fixture({...live,...options})
  await assert.rejects(f.service.checkout(buyer,f.key,f.token),{status:503})
  assert.equal(f.calls,0);assert.equal(f.records.size,0);assert.equal((await f.service.configuration()).enabled,false)
 }
 const f=fixture(live,new Map(),[{...product,readyForSale:false}])
 await assert.rejects(f.service.checkout(buyer,f.key,f.token),{status:400});assert.equal(f.calls,0)
})
test('production checkout snapshots the environment and verifies payments with server prices',async()=>{
 const folder=await mkdtemp(path.join(tmpdir(),'experibyte-live-mock-'))
 try{
  await writeFile(path.join(folder,'sample-1.0.0.zip'),'mock artifact')
  const f=fixture({...live,DOWNLOADS_DIR:folder})
  const order=await f.service.checkout({...buyer,amount:1},f.key,f.token)
  assert.equal((await f.service.configuration()).enabled,true);assert.equal(order.mode,'production');assert.equal(order.amountPaise,249900);assert.equal(f.calls,1)
  assert.equal(f.records.get(order.orderId).mode,'production')
  assert.equal((await f.service.status(order.orderId,f.token)).status,'paid')
  assert.equal((await f.service.download(order.orderId,'sample',f.token)).name,'sample-1.0.0.zip')
 }finally{await rm(folder,{recursive:true})}
})
test('production rejects sandbox order tokens, retry keys and sandbox order webhook IDs',async()=>{
 const folder=await mkdtemp(path.join(tmpdir(),'experibyte-mode-mock-'))
 try{
  await writeFile(path.join(folder,'sample-1.0.0.zip'),'mock artifact')
  const sandbox=fixture({...live,CASHFREE_ENV:'sandbox',DOWNLOADS_DIR:folder})
  const order=await sandbox.service.checkout(buyer,sandbox.key,sandbox.token)
  const prod=fixture({...live,DOWNLOADS_DIR:folder},sandbox.records)
  await assert.rejects(prod.service.status(order.orderId,sandbox.token),{status:404})
  await assert.rejects(prod.service.download(order.orderId,'sample',sandbox.token),{status:404})
  await assert.rejects(prod.service.checkout(buyer,sandbox.key,sandbox.token),{status:409})
  const raw=Buffer.from(JSON.stringify({type:'PAYMENT_SUCCESS_WEBHOOK',data:{order:{order_id:order.orderId},payment:{payment_status:'SUCCESS',cf_payment_id:'123'}}}))
  const time=String(Date.now()),signature=createHmac('sha256',live.CASHFREE_CLIENT_SECRET).update(time).update(raw).digest('base64')
  await prod.service.webhook(raw,time,signature)
  assert.equal(sandbox.records.get(order.orderId).status,'pending');assert.equal(prod.calls,0)
 }finally{await rm(folder,{recursive:true})}
})
test('disabling new checkout does not remove access to an already paid order',async()=>{
 const folder=await mkdtemp(path.join(tmpdir(),'experibyte-paid-mock-'))
 try{
  await writeFile(path.join(folder,'sample-1.0.0.zip'),'mock artifact')
  const f=fixture({...live,DOWNLOADS_DIR:folder})
  const order=await f.service.checkout(buyer,f.key,f.token);await f.service.status(order.orderId,f.token)
  const stopped=fixture({...live,DOWNLOADS_DIR:folder,CHECKOUT_ENABLED:'false'},f.records)
  assert.equal((await stopped.service.status(order.orderId,f.token)).status,'paid')
  assert.equal((await stopped.service.download(order.orderId,'sample',f.token)).name,'sample-1.0.0.zip')
  await assert.rejects(stopped.service.checkout(buyer,stopped.key,stopped.token),{status:503})
 }finally{await rm(folder,{recursive:true})}
})

