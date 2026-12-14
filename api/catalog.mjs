import { createHmac } from 'node:crypto'
import options from '../src/data/dispenserCatalog.json' with { type: 'json' }

const fields = ['contact', 'company', 'email', 'country', 'businessType', 'phone', 'interest', 'source']
const campaigns = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id']

function parseLead(body) {
  if (!body || body.website || !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(body.id)) return
  const lead = { project: 'QLORA', lead_source: 'catalog_download', catalog: 'Water Dispenser Solutions 2027', catalog_version: '2027' }
  for (const key of [...fields, ...campaigns]) {
    const value = body[key] ?? ''
    if (typeof value !== 'string' || value.length > 254 || /[\u0000-\u001f]/.test(value)) return
    lead[key] = value.trim()
  }
  if (!lead.contact || !lead.company || !lead.country || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(lead.email)) return
  if (!options.businessTypes.includes(lead.businessType) || !options.sources.includes(lead.source)) return
  if (lead.interest && !options.interests.includes(lead.interest)) return
  // Reserved, non-deliverable address for synthetic acceptance checks only.
  if (lead.email === 'catalog-qa@example.invalid' && lead.company === 'QLORA TEST') {
    lead.lead_source = 'catalog_download_test'
    lead.is_test = true
  }
  return lead
}

export default async function catalog(req, res) {
  res.setHeader('Cache-Control', 'private, no-store')
  res.setHeader('X-Robots-Tag', 'noindex, nofollow')
  if (req.method !== 'POST') return res.status(405).end()
  if (req.headers.origin !== 'https://www.qloratech.com') return res.status(403).end()
  if (!req.headers['content-type']?.startsWith('application/json')) return res.status(415).end()
  const lead = parseLead(req.body)
  if (!lead) return res.status(400).end()
  const { SUPABASE_URL: base, SUPABASE_SECRET_KEY: key } = process.env
  if (!base?.startsWith('https://') || !key?.startsWith('sb_secret_') || key === 'sb_secret_') {
    return res.status(503).end()
  }
  const id = req.body.id
  const ip = req.headers['x-vercel-forwarded-for'] || req.socket.remoteAddress
  const bucket = createHmac('sha256', key).update(ip).digest('hex')
  async function post(path, body) {
    const response = await fetch(base + path, {
      method: 'POST',
      redirect: 'error',
      headers: { apikey: key, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) throw new Error('Catalog service unavailable')
    return response.json()
  }

  try {
    const record = await post('/rest/v1/rpc/enqueue_catalog', { submission_id: id, details: lead, bucket })
    if (record.status === 'limited') return res.status(429).end()
    if (record.status !== 'saved' || !record.request_id) return res.status(400).end()
    const path = '/object/sign/catalogs/' + encodeURIComponent(options.fileName)
    const { signedURL } = await post('/storage/v1' + path, { expiresIn: 900 })
    if (!signedURL?.replaceAll(' ', '%20').startsWith(path + '?token=')) throw new Error('Missing authorization')
    const token = new URLSearchParams(signedURL.split('?')[1]).get('token')
    if (!token) throw new Error('Empty authorization')
    return res.status(200).json({ requestId: record.request_id, url: '/api/catalog-file', token, test: !!lead.is_test })
  } catch {
    return res.status(503).end()
  }
}
