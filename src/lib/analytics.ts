type AnalyticsEvent = 'generate_lead' | 'whatsapp_click' | 'email_click' | 'catalog_download' | 'quote_request_click'
  | 'catalog_request_open' | 'catalog_request_submit'

const productGroups = [
  ['RO Systems', ['tankless-ro-system', 'under-sink-ro-system', 'slim-tankless-ro-system', 'smart-display-tankless-ro-system', 'tds-monitoring-tankless-ro-system', 'dual-tds-display-tankless-ro-system']],
  ['Inline Water Filters', ['i-shape-inline-filter', 'korean-style-inline-filter']],
  ['Shower Filtration', ['shower-filter', 'inline-shower-filter']],
  ['Water Dispensers', ['sparkling-water-dispenser', 'premium-water-dispenser-with-ice-maker', 'premium-bottom-loading-water-dispenser', 'modern-floor-standing-water-dispenser', 'countertop-hot-cold-water-dispenser', 'compact-countertop-water-dispenser']],
  ['Water Filtration', ['refrigerator-water-filter', 'coffee-machine-filter']],
] as const

const pageCategories: Record<string, string> = {
  '/ro-systems': 'RO Systems',
  '/water-dispensers': 'Water Dispensers',
  '/water-filtration': 'Water Filtration',
  '/products/inline-water-filters': 'Inline Water Filters',
  '/shower-solutions': 'Shower Filtration',
  '/technical-knowledge/korean-style-water-filter-guide': 'Inline Water Filters',
  '/technical-knowledge/quick-connect-inline-water-filters-guide': 'Inline Water Filters',
  '/technical-knowledge/shower-filter-media-guide': 'Shower Filtration',
  '/technical-knowledge/tankless-ro-vs-traditional-ro-systems': 'RO Systems',
  '/technical-knowledge/water-dispenser-b2b-buyers-guide': 'Water Dispensers',
}

export function trackEvent(name: AnalyticsEvent, details: Record<string, string>) {
  const pagePath = window.location.pathname.replace(/\/+$/, '') || '/'
  const slug = pagePath.match(/^\/(?:products|water-dispensers)\/([^/]+)$/)?.[1]
  const product = productGroups.find(([, slugs]) => slugs.some((value) => value === slug))
  const category = product?.[0] ?? pageCategories[pagePath]
  const analyticsWindow = window as typeof window & {
    gtag?: (command: 'event', event: AnalyticsEvent, parameters: Record<string, string>) => void
  }
  // No query, fragment, destination URL, form values, or link text enters the event payload.
  analyticsWindow.gtag?.('event', name, {
    ...details,
    page_path: pagePath,
    page_location: window.location.origin + pagePath,
    ...(category ? { product_category: category } : {}),
    ...(product && slug ? { product_name: slug.replace(/-/g, ' ') } : {}),
  })
}

function ctaLocation(anchor: HTMLAnchorElement) {
  if (anchor.closest('.whatsapp-float')) return 'floating'
  if (anchor.closest('[data-contact-actions]')) return 'bottom_cta'
  if (anchor.closest('footer')) return 'footer'
  if (anchor.closest('header')) return 'header'
  if (anchor.closest('form')) return 'inquiry_form'
  if (anchor.closest('section') === document.querySelector('main section')) return 'hero'
  if (window.location.pathname === '/contact') return 'contact_options'
  return 'content'
}

export function trackContactClick(event: MouseEvent) {
  if (event.type === 'auxclick' && event.button !== 1) return
  const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null
  if (!(anchor instanceof HTMLAnchorElement)) return
  const location = ctaLocation(anchor)
  const destination = new URL(anchor.href)

  if (destination.hostname === 'wa.me') {
    trackEvent('whatsapp_click', { cta_location: location, contact_method: 'whatsapp' })
  } else if (destination.protocol === 'mailto:') {
    trackEvent('email_click', { cta_location: location, contact_method: 'email' })
  } else if (anchor.hasAttribute('data-quote-request')) {
    trackEvent('quote_request_click', { cta_location: location, contact_method: 'inquiry_form' })
  } else if (anchor.dataset.catalogName) {
    trackEvent('catalog_download', {
      cta_location: location,
      catalog_name: anchor.dataset.catalogName,
      catalog_year: anchor.dataset.catalogYear ?? '',
      page_type: anchor.dataset.catalogPageType ?? '',
    })
  }
}
