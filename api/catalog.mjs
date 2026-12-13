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
  const { SUPABASE_URL: base, SUPABASE_SERVICE_ROLE_KEY: key } = process.env
  if (!base || !key) return res.status(503).end()
  const id = req.body.id
  const ip = req.headers['x-vercel-forwarded-for'] || req.socket.remoteAddress
  const bucket = createHmac('sha256', key).update(ip).digest('hex')
  async function post(path, body) {
    const response = await fetch(base + path, {
      method: 'POST',
      headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) throw new Error('Catalog service unavailable')
    return response.json()
  }

  try {
    const record = await post('/rest/v1/rpc/request_catalog', { request_id: id, details: lead, bucket })
    if (record.status === 'limited') return res.status(429).end()
    if (record.status === 'busy') return res.status(409).end()
    if (record.status === 'notify') {
      const mail = await fetch('https://formsubmit.co/ajax/carol.qloratech@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', Referer: 'https://www.qloratech.com/' },
        body: JSON.stringify({ _subject: '[QLORA] New Water Dispenser Catalog Request',
          ...lead, request_id: id, submitted_at: record.created_at }),
        signal: AbortSignal.timeout(10000),
      })
      if (!mail.ok || String((await mail.json()).success) !== 'true') throw new Error('Notification failed')
      const saved = await post('/rest/v1/rpc/catalog_notified', { request_id: id })
      if (saved !== true) throw new Error('Notification state unavailable')
    } else if (record.status !== 'sent') {
      return res.status(400).end()
    }

    const path = '/object/sign/catalogs/QLORA_Water_Dispenser_Catalog_2027_Final.pdf'
    const { signedURL } = await post('/storage/v1' + path, { expiresIn: 900 })
    if (!signedURL?.startsWith(path + '?token=')) throw new Error('Missing authorization')
    return res.status(200).json({ url: base + '/storage/v1' + signedURL })
  } catch {
    return res.status(503).end()
  }
}
