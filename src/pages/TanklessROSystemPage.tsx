import { useEffect } from 'react'
import Footer from '../components/Footer'
import ContactActions from '../components/ContactActions'
import Header from '../components/Header'
import { absoluteUrl, applySEO } from '../lib/seo'
import CatalogDownloadLink from '../components/CatalogDownloadLink'
import { getTanklessROHref, tanklessCommonConfigurations, tanklessROProducts, tanklessImageBase, type TanklessROProduct } from '../data/tanklessROProducts'

const applications = ['Residential Kitchen', 'Apartment', 'Under-Sink Installation', 'Home Drinking Water', 'OEM Drinking Water Projects']

const capacityComparison = [
  {
    capacity: '600 GPD',
    positioning: 'Residential direct-flow configuration for projects targeting a 600 GPD nominal capacity.',
    selection: 'Confirm the selected platform, filtration stages, dimensions and market-specific requirements before quotation.',
  },
  {
    capacity: '800 GPD',
    positioning: 'Higher nominal-capacity residential direct-flow configuration for projects with greater water-delivery requirements.',
    selection: 'Confirm the selected platform, filtration stages, dimensions and market-specific requirements before quotation.',
  },
]

const procurementChecklist = ['Branding and exterior direction', 'Selected platform and capacity configuration', 'Packaging and documentation requirements', 'Target-market installation and electrical requirements', 'Sample or evaluation request']
const tanklessInquirySubject = 'Tankless RO Systems OEM / Wholesale Inquiry'
const tanklessInquiryMessage = 'Hello QLORA, I would like to discuss a tankless RO OEM or wholesale project.\n\nPreferred capacity (600 or 800 GPD):\nTarget market:\nSelected platform or design direction:\nEstimated quantity:\nBranding, packaging or documentation requirements:\nSample or evaluation request:'
const tanklessInquiryHref = `/contact?subject=${encodeURIComponent(tanklessInquirySubject)}&message=${encodeURIComponent(tanklessInquiryMessage)}`

function ModelCard({ product, priority = false }: { product: TanklessROProduct; priority?: boolean }) {
  return (
    <a href={getTanklessROHref(product)} className="group flex h-full flex-col rounded-[2rem] border border-line bg-white/70 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-white/80 p-4">
        <img
          src={product.image}
          alt={product.imageAlt}
          className="h-full w-full object-contain"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : undefined}
        />
      </div>
      <div className="flex flex-1 flex-col pt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Tankless RO</p>
        <h3 className="mt-3 text-[clamp(1.35rem,2vw,1.7rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">{product.publicName}</h3>
        <p className="mt-4 text-sm font-medium text-ink/60">{product.dimension}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {product.cardTags.map((tag) => (
            <span key={tag} className="rounded-full border border-line bg-canvas/80 px-3 py-1.5 text-xs font-medium text-ink/55">{tag}</span>
          ))}
        </div>
        <span className="mt-auto pt-7 text-sm font-semibold text-accent transition group-hover:translate-x-1">View Details →</span>
      </div>
    </a>
  )
}

export default function TanklessROSystemPage() {
  useEffect(() => {
    applySEO({
      title: '600 & 800 GPD Tankless RO Systems | OEM Supplier | QLORA',
      description: 'Explore configurable 600 and 800 GPD tankless RO systems for residential water purification, with OEM branding and private-label supply options.',
      path: '/products/tankless-ro-system',
      image: absoluteUrl(tanklessROProducts[0].image),
      breadcrumbs: [
        { name: 'RO Systems', path: '/ro-systems' },
        { name: 'Tankless RO Systems', path: '/products/tankless-ro-system' },
      ],
      schemas: [{
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'QLORA Tankless RO Systems',
        url: absoluteUrl('/products/tankless-ro-system'),
        description: 'Configurable 600 and 800 GPD tankless RO systems for residential water purification, OEM branding and private-label supply projects.',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: tanklessROProducts.map((product, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: product.publicName,
            url: absoluteUrl(getTanklessROHref(product)),
          })),
        },
      }],
    })
  }, [])

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header />
      <main>
        <section className="pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="shell">
            <nav className="mb-10 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-ink/45" aria-label="Breadcrumb">
              <a href="/" className="transition hover:text-ink">Home</a>
              <span>/</span>
              <a href="/ro-systems" className="transition hover:text-ink">RO Systems</a>
              <span>/</span>
              <span className="text-ink/70">Tankless RO Systems</span>
            </nav>

            <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">Tankless RO Systems</p>
                <h1 className="mt-5 max-w-3xl text-5xl font-semibold tracking-[-0.05em] text-ink sm:text-6xl lg:text-7xl">
                  Tankless RO Systems
                </h1>
                <p className="mt-7 max-w-xl text-lg leading-8 text-ink/68">
                  Configurable tankless reverse osmosis systems for distributors, importers, water-treatment companies, private-label brands and OEM projects.
                </p>
                <p className="mt-4 max-w-xl text-base leading-7 text-ink/58">
                  Discuss slim-body, smart-display and TDS-monitoring designs, including 600 GPD and 800 GPD configurations within a broader supplier-supported capacity range.
                </p>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  <a href="#tankless-models" className="button-primary">Explore Models</a>
                  <a href={tanklessInquiryHref} data-quote-request className="button-secondary">Get Wholesale Quote</a>
                  <CatalogDownloadLink label="Download Catalog" pageType="tankless_ro" />
                </div>
                <p className="mt-4 text-sm leading-6 text-ink/50">For distributors, importers and private-label projects.</p>
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-[2rem] bg-white/55 shadow-soft">
                <img
                  src={`${tanklessImageBase}/tankless-ro-kitchen-hero.webp`}
                  alt="Tankless RO system installed under a modern kitchen sink"
                  className="h-full w-full object-cover object-[62%_54%] sm:object-[64%_54%] lg:object-[66%_54%]"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-18">
          <div className="shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Product family</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">Tankless RO Platforms for Flexible OEM Projects</h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-ink/64">
              QLORA tankless RO systems combine compact cabinet design with configurable filtration stages, capacity options and smart display interfaces for residential drinking water applications.
            </p>
          </div>
        </section>

        <section id="tankless-models" className="scroll-mt-24 py-14 md:py-20">
          <div className="shell">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Available models</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">Choose Your Tankless RO Platform</h2>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {tanklessROProducts.map((product, index) => <ModelCard key={product.qloraId} product={product} priority={index === 0} />)}
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="shell">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Capacity &amp; configuration</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">600 GPD, 800 GPD &amp; Flexible Project Options</h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-ink/62">
                600 GPD and 800 GPD are important configurations for many B2B project discussions, while additional capacities may be available according to the selected platform and project requirements.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {tanklessCommonConfigurations.map((item) => (
                <article key={item.label} className="rounded-[1.5rem] border border-line bg-white/55 p-6 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/35">{item.label}</p>
                  <h3 className="mt-4 text-xl font-semibold text-ink">{item.value}</h3>
                </article>
              ))}
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {capacityComparison.map((option) => (
                <article key={option.capacity} className="rounded-[1.75rem] border border-line bg-white/65 p-7 shadow-sm sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Nominal capacity</p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-[-0.03em]">{option.capacity}</h3>
                  <dl className="mt-6 space-y-5 text-sm leading-6">
                    <div>
                      <dt className="font-semibold text-ink">Application positioning</dt>
                      <dd className="mt-2 text-ink/60">{option.positioning}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-ink">Configuration check</dt>
                      <dd className="mt-2 text-ink/60">{option.selection}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
            <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-6 text-ink/50">
              600 GPD and 800 GPD are project configuration directions rather than a claim that every platform supports both. Final model, filter, installation and electrical specifications must be confirmed for the selected project.
            </p>
            <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-6 text-ink/55">
              Choosing between product formats? <a href="/technical-knowledge/tankless-ro-vs-traditional-ro-systems" className="font-semibold text-accent underline decoration-accent/30 underline-offset-4">Compare tankless and traditional RO systems</a> for different market requirements.
            </p>
          </div>
        </section>

        <section className="border-y border-line bg-white/40 py-14 md:py-20">
          <div className="shell grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Ownership planning</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">Filter Replacement &amp; Maintenance</h2>
            </div>
            <div className="space-y-5 text-base leading-7 text-ink/64 lg:col-span-7">
              <p>Cartridge format and replacement sequence depend on the selected tankless RO platform and filtration-stage configuration. Confirm the exact filter set before samples, packaging or replacement-stock planning.</p>
              <p>Available platforms include filter-life reminder interfaces, while display format and replacement procedure vary by model. Installation, flushing and maintenance instructions should follow the confirmed product documentation.</p>
              <p className="rounded-2xl border border-line bg-canvas/80 p-5 text-sm leading-6 text-ink/58">Universal cartridge compatibility and quick-change operation are not assumed across the product family.</p>
            </div>
          </div>
        </section>

        <section className="bg-mist py-14 md:py-20">
          <div className="shell">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">B2B supply support</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">Manufacturing &amp; Quality Control</h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-ink/64">From component assembly to system testing, tankless RO projects are supported by manufacturing and quality-control processes for B2B and private-label supply.</p>
              <div className="mt-8 grid gap-3 md:grid-cols-3">
                {[
                  ['Tankless RO Production', 'Flexible production support for different system configurations and OEM projects.'],
                  ['System Testing', 'Functional and water-flow testing during the production process.'],
                  ['Batch Supply', 'Production support for distributors, importers and private-label projects.'],
                ].map(([title, copy]) => (
                  <div key={title} className="rounded-[1.25rem] border border-line bg-white/65 p-5 shadow-sm">
                    <h3 className="text-base font-semibold text-ink">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink/58">{copy}</p>
                  </div>
                ))}
              </div>
              <figure className="mt-8 overflow-hidden rounded-[1.75rem] bg-white p-3 shadow-soft md:p-4">
                <img src="/images/factory/tankless-ro/tankless-ro-testing-line.webp" alt="Tankless RO systems on production testing line" className="h-auto w-full rounded-[1.25rem] object-contain" loading="lazy" decoding="async" width="1600" height="1200" />
              </figure>
            </div>
          </div>
        </section>
        <section className="py-14 md:py-20">
          <div className="shell">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {applications.map((item) => (
                <article key={item} className="rounded-[1.5rem] border border-line bg-white/45 p-6 text-center shadow-sm">
                  <h3 className="text-base font-semibold text-ink">{item}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="shell">
            <div className="grid items-center gap-8 rounded-[2rem] border border-line bg-white/55 p-6 shadow-soft md:p-10 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">OEM & Private Label</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">OEM Configuration Support</h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-ink/64">
                  Discuss filtration-stage configuration, capacity options, dual-water setup, color customization, private-label branding, manuals and packaging coordination for your market.
                </p>
                <ul className="mt-6 grid gap-2 text-sm leading-6 text-ink/62 sm:grid-cols-2" aria-label="Tankless RO procurement checklist">
                  {procurementChecklist.map((item) => (
                    <li key={item} className="flex gap-2"><span className="text-accent" aria-hidden="true">•</span>{item}</li>
                  ))}
                </ul>
                <p className="mt-5 text-sm leading-6 text-ink/52">Available options and evaluation steps depend on the selected platform and project requirements.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href="/oem-private-label" className="button-primary">OEM Service</a>
                  <a href={tanklessInquiryHref} data-quote-request className="button-secondary">Request Tankless RO Quote</a>
                </div>
              </div>
              <div className="overflow-hidden rounded-[1.5rem] bg-canvas shadow-sm">
                <img
                  src="/images/factory/tankless-ro/tankless-ro-batch-production.webp"
                  alt="Batch production of tankless RO systems for B2B supply"
                  className="h-auto w-full object-contain"
                  loading="lazy"
                  decoding="async"
                  width="1600"
                  height="1200"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="pb-20 pt-10 md:pb-24">
          <div className="shell">
            <div className="rounded-[2rem] bg-ink px-6 py-14 text-center text-white md:px-12 md:py-18">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/50">Tankless RO projects</p>
              <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.04em] md:text-5xl">Discuss Your Tankless RO OEM Project</h2>
              <ContactActions className="mt-8">
                <a href={tanklessInquiryHref} data-quote-request className="contact-action-primary">Request Tankless RO Quote</a>
              </ContactActions>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <a href="/ro-systems" className="text-sm font-medium text-white underline underline-offset-4 hover:text-white/80">Back to RO Systems</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}


