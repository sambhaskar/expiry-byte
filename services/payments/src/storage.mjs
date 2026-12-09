import { createHash, createHmac } from 'node:crypto'

const sha256 = value => createHash('sha256').update(value).digest('hex')
const hmac = (key, value) => createHmac('sha256', key).update(value).digest()
const encode = value => encodeURIComponent(value).replace(/[!'()*]/g, char => `%${char.charCodeAt(0).toString(16).toUpperCase()}`)

// AWS Signature V4 query-string signing (works for Cloudflare R2's S3 API). No SDK needed.
export function presignUrl({ method = 'GET', host, path, region = 'auto', accessKeyId, secretAccessKey, expires = 300, query = {}, now = new Date() }) {
  const stamp = now.toISOString().replace(/[:-]|\.\d{3}/g, '')
  const day = stamp.slice(0, 8)
  const scope = `${day}/${region}/s3/aws4_request`
  const params = {
    ...query,
    'X-Amz-Algorithm': 'AWS4-HMAC-SHA256',
    'X-Amz-Credential': `${accessKeyId}/${scope}`,
    'X-Amz-Date': stamp,
    'X-Amz-Expires': String(expires),
    'X-Amz-SignedHeaders': 'host',
  }
  const canonicalQuery = Object.keys(params).sort().map(key => `${encode(key)}=${encode(params[key])}`).join('&')
  const canonicalPath = path.split('/').map(encode).join('/')
  const canonical = [method, canonicalPath, canonicalQuery, `host:${host}\n`, 'host', 'UNSIGNED-PAYLOAD'].join('\n')
  const toSign = ['AWS4-HMAC-SHA256', stamp, scope, sha256(canonical)].join('\n')
  const key = hmac(hmac(hmac(hmac(`AWS4${secretAccessKey}`, day), region), 's3'), 'aws4_request')
  const signature = createHmac('sha256', key).update(toSign).digest('hex')
  return `https://${host}${canonicalPath}?${canonicalQuery}&X-Amz-Signature=${signature}`
}

const safeName = /^[a-z0-9][a-z0-9.-]{0,120}\.zip$/

export function createStorage(settings, fetchImpl = fetch) {
  const { R2_ACCOUNT_ID: account, R2_BUCKET: bucket, R2_ACCESS_KEY_ID: accessKeyId, R2_SECRET_ACCESS_KEY: secretAccessKey } = settings
  const configured = Boolean(account && bucket && accessKeyId && secretAccessKey)
  const host = configured ? `${account}.r2.cloudflarestorage.com` : ''
  function sign(method, file, expires, query) {
    if (!configured || !safeName.test(file)) throw new Error('Invalid storage request.')
    return presignUrl({ method, host, path: `/${bucket}/${file}`, accessKeyId, secretAccessKey, expires, query })
  }
  return {
    configured,
    // Short-lived, single-file link. Only hand out after payment has been verified server-side.
    downloadUrl(file, { expires = 300, filename = file } = {}) {
      return sign('GET', file, expires, { 'response-content-disposition': `attachment; filename="${filename.replace(/[^A-Za-z0-9._-]/g, '_')}"`, 'response-content-type': 'application/zip' })
    },
    // True only if the object exists in the private bucket (HEAD request, nothing downloaded).
    async exists(file) {
      try {
        const response = await fetchImpl(sign('HEAD', file, 60), { method: 'HEAD', signal: AbortSignal.timeout(8000) })
        return response.ok && Number(response.headers.get('content-length') || 0) > 0
      } catch { return false }
    },
  }
}
