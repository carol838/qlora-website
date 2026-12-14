import { useId, useRef, useState, type FormEvent } from 'react'
import { trackEvent } from '../lib/analytics'
import { contactMailto } from '../lib/contact'
import { businessTypes, interests, fileName } from '../data/dispenserCatalog.json'

const control = 'mt-1 w-full min-w-0 rounded-xl border border-line bg-white px-3 py-2 text-base font-normal text-ink focus:outline-nordic'
const countries = 'AE AR AT AU BD BE BR CA CH CL CN CO CZ DE DK EG ES FI FR GB GR HK HU ID IE IL IN IT JP KE KR KW MA MX MY NG NL NO NZ OM PE PH PK PL PT QA RO SA SE SG TH TR TW US VN ZA'.split(' ')

type Access = { url: string; token: string; expires: number; test: boolean }

export default function DispenserCatalog({ className, location }: { className: string; location: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const id = useId()
  const request = useRef({ id: '', payload: '', time: 0 })
  const busy = useRef(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [access, setAccess] = useState<Access>()
  const [regions, setRegions] = useState<string[]>([])

  function track(event: 'catalog_request_open' | 'catalog_request_submit' | 'catalog_download') {
    trackEvent(event, { catalog_name: 'water_dispenser', catalog_version: '2027',
      source_page: window.location.pathname, download_location: location })
  }

  function open() {
    if (access && access.expires <= Date.now()) setAccess(undefined)
    if (!regions.length && Intl.DisplayNames) {
      const display = new Intl.DisplayNames(['en'], { type: 'region' })
      setRegions(countries.map(code => display.of(code) || code).sort())
    }
    dialog.current?.showModal()
    track('catalog_request_open')
  }

  async function download(grant: Access) {
    const response = await fetch(grant.url, {
      headers: { Authorization: 'Bearer ' + grant.token },
      referrerPolicy: 'no-referrer', cache: 'no-store', redirect: 'error',
    })
    if (response.status === 403) {
      setAccess(undefined)
      setError('Your download link expired. Please submit a new request.')
      return
    }
    if (!response.ok) throw new Error()
    const pdf = await response.blob()
    if (await pdf.slice(0, 5).text() !== '%PDF-') throw new Error()
    const link = document.createElement('a')
    link.href = URL.createObjectURL(pdf)
    link.download = fileName
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(link.href), 60000)
    if (!grant.test) track('catalog_download')
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current) return
    busy.current = true
    setLoading(true)
    setError('')
    let grant = access
    try {
      if (grant && grant.expires <= Date.now()) {
        setAccess(undefined)
        setError('Your download link expired. Please submit a new request.')
        return
      }
      if (!grant) {
        const fields = Object.fromEntries(new FormData(event.currentTarget))
        const campaign = Object.fromEntries([...new URLSearchParams(window.location.search)]
          .filter(([key]) => key.startsWith('utm_')).map(([key, value]) => [key, value.slice(0, 254)]))
        const payload = { ...fields, ...campaign, source: window.location.pathname }
        const serialized = JSON.stringify(payload)
        if (request.current.payload !== serialized || Date.now() - request.current.time >= 900000) {
          request.current = { id: crypto.randomUUID(), payload: serialized, time: Date.now() }
        }
        const response = await fetch('/api/catalog', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...payload, id: request.current.id }),
        })
        if (!response.ok) {
          if (response.status === 429) setError('Too many requests. Please try again in 15 minutes.')
          else if (response.status === 400) setError('Please check the required fields and your email address.')
          else setError('We could not process your request. Please retry in one minute.')
          return
        }
        const { url, token, requestId, test } = await response.json()
        if (url !== '/api/catalog-file' || !token || !requestId) throw new Error()
        grant = { url, token, expires: Date.now() + 900000, test }
        setAccess(grant)
        if (!test) track('catalog_request_submit')
      }
      await download(grant)
    } catch {
      setError(grant ? 'Download failed. Please retry below.' : 'Connection failed. Please try again.')
    } finally {
      busy.current = false
      setLoading(false)
    }
  }

  return <>
    <button type="button" className={className} onClick={open} aria-haspopup="dialog">Download 2027 Catalog</button>
    <dialog ref={dialog} aria-labelledby={id} className="m-auto max-h-[90dvh] w-[94vw] max-w-xl overflow-y-auto rounded-3xl bg-white p-5 text-left text-base font-normal normal-case leading-normal tracking-normal text-ink shadow-xl backdrop:bg-black/45 sm:p-8">
      <div className="flex items-start justify-between gap-3">
        <h2 id={id} className="text-2xl font-semibold">Download Product Catalog</h2>
        <button type="button" aria-label="Close" className="px-2 text-2xl" onClick={() => dialog.current?.close()}>×</button>
      </div>
      <p className="mt-2 text-nordic">QLORA Water Dispenser Solutions — 2027 Edition</p>
      <form onSubmit={submit} className="mt-4 space-y-4 text-sm" aria-busy={loading}>
        {!access && <>
          <p>Please complete the form below to access our latest product catalog.</p>
          <fieldset disabled={loading} className="grid min-w-0 gap-3 font-medium sm:grid-cols-2">
            <input hidden name="website" autoComplete="off" tabIndex={-1} />
            <label>Full Name *<input name="contact" autoComplete="name" required pattern=".*\S.*" maxLength={120} className={control} /></label>
            <label>Company Name *<input name="company" autoComplete="organization" required pattern=".*\S.*" maxLength={160} className={control} /></label>
            <label>Business Email *<input name="email" type="email" autoComplete="email" required maxLength={254} className={control} /></label>
            <label>Country / Region *<input name="country" list={id + '-regions'} required autoComplete="country-name" maxLength={100} pattern=".*\S.*" className={control} /></label>
            <datalist id={id + '-regions'}>{regions.map(name => <option key={name} value={name} />)}</datalist>
            <label className="min-w-0">Business Type *<select name="businessType" required className={control}><option value="">Select type</option>{businessTypes.map(type => <option key={type}>{type}</option>)}</select></label>
            <label>WhatsApp / Phone<input type="tel" autoComplete="tel" name="phone" maxLength={50} className={control} /></label>
            <label className="min-w-0 sm:col-span-2">Product Interest<select name="interest" className={control}><option value="">Select interest (optional)</option>{interests.map(item => <option key={item}>{item}</option>)}</select></label>
          </fieldset>
          <p>Your information will be used to process your catalog request in accordance with our <a className="text-nordic underline" href={'#' + id + '-privacy'}>Privacy Policy</a>.</p>
        </>}
        {error && <p role="alert" className="text-red-800">{error}</p>}
        {access && !loading && !error && <p role="status">Download started. You can download again for 15 minutes.</p>}
        <button className="button-primary w-full disabled:opacity-60" disabled={loading}>{loading ? 'Preparing download…' : access ? 'Download again' : 'Download Catalog'}</button>
        <div id={id + '-privacy'} tabIndex={-1} className="text-xs leading-5 text-ink/70">
          <strong>Privacy Policy for catalog requests</strong>
          <p>QLORA stores your submitted details, request time, source page and campaign tags in Supabase and sends them to our team via FormSubmit to handle your request. We use a temporary network identifier to limit abuse. This request does not subscribe you to marketing emails. <a className="underline" href={contactMailto}>Contact us</a> to request access or deletion.</p>
        </div>
      </form>
    </dialog>
  </>
}
