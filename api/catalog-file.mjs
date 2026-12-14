import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import options from '../src/data/dispenserCatalog.json' with { type: 'json' }

const file = options.fileName

export default async function catalogFile(req, res) {
  res.setHeader('Cache-Control', 'private, no-store, max-age=0')
  res.setHeader('X-Robots-Tag', 'noindex, nofollow')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  if (req.method !== 'GET') return res.status(405).end()
  const token = /^Bearer ([\w.-]{20,4096})$/.exec(req.headers.authorization || '')?.[1]
  if (!token) return res.status(401).end()

  try {
    // Supabase verifies the signature, object path and expiration. No service key is forwarded.
    const url = new URL('/storage/v1/object/sign/catalogs/' + encodeURIComponent(file), process.env.SUPABASE_URL)
    url.searchParams.set('token', token)
    const upstream = await fetch(url, { redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(45000) })
    if (!upstream.ok || !upstream.body || !upstream.headers.get('content-type')?.startsWith('application/pdf')) {
      await upstream.body?.cancel()
      return res.status(upstream.status >= 500 ? 503 : 403).end()
    }
    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader('Content-Disposition', 'attachment; filename="' + file + '"')
    await pipeline(Readable.fromWeb(upstream.body), res)
  } catch {
    if (!res.headersSent && !res.destroyed) res.status(503).end()
    else res.destroy()
  }
}
