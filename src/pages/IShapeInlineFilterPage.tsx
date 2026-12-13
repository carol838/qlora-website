import { useEffect } from 'react'
import Footer from '../components/Footer'
import ContactActions from '../components/ContactActions'
import koreanStyleGuide from '../data/koreanStyleWaterFilterGuide.json'
import Header from '../components/Header'
import { absoluteUrl, applySEO } from '../lib/seo'

const pagePath = '/products/i-shape-inline-filter'
const imageBase = '/images/products/i-shape-inline-filter'
const pageTitle = 'I-Shape Inline Water Filters | 315mm OEM Supplier | QLORA'
const pageDescription = 'QLORA supplies 315mm I-shape inline water filter cartridges for residential water purifiers. Available with 1/4" and 3/8" connections, flexible filter media configurations and OEM private label support.'
const inquirySubject = 'I-Shape Inline Filter Inquiry'
const inquiryMessage = 'I would like to discuss your I-Shape Inline Water Filter products, including dimensions, connection options, filter media configurations and OEM/private label requirements.'
const inquiryHref = `/contact?subject=${encodeURIComponent(inquirySubject)}&message=${encodeURIComponent(inquiryMessage)}`

const highlights = ['I-Shape Design', '315 mm Length', '1/4" & 3/8" Connections', 'OEM & Private Label Available']

const mediaOptions = [
  ['PP', 'Polypropylene Sediment Filter'],
  ['GAC', 'Granular Activated Carbon', 'Coconut-shell carbon'],
  ['CTO', 'Carbon Block Filter', 'Sintered coconut-shell carbon block'],
  ['T33', 'Post Carbon Filter', 'Coconut-shell activated carbon'],
  ['UF', 'Ultrafiltration Membrane'],
  ['RO', 'Reverse Osmosis Membrane'],
]

const oemOptions = [
  ['Private label branding', 'QLORA branding or customer-specific branding can be arranged for suitable OEM projects.'],
  ['Customized product labels', 'Current samples use factory labels; alternative label direction can be discussed for an OEM project.'],
  ['Media configuration selection', 'Available media can be selected according to the intended residential system and project requirements.'],
  ['Connection options', 'Confirmed 1/4-inch and 3/8-inch connection options support different water purifier designs.'],
  ['B2B supply support', 'Support is available for water purifier brands, manufacturers, distributors and replacement filter suppliers.'],
]

const ufStages = ['PP Sediment', 'GAC Pre Carbon', 'UF Membrane', 'Post Carbon']

const integrationOptions = [
  'Open-frame mounting plate configuration',
  'Optional protective enclosure',
  'Flexible OEM and private-label configurations',
]

const faqs = [
  ['What is an I-Shape Inline Water Filter?', 'It is a straight I-shape inline cartridge format designed for compatible residential water purification equipment and replacement filter programs.'],
  ['What is the overall length of the I-Shape filter?', 'The confirmed overall length of this I-shape model is 315 mm.'],
  ['Which connection sizes are available?', 'Available connection options are 1/4 inch and 3/8 inch. The appropriate size can be selected according to the customer’s water purifier design.'],
  ['Can different filter media be combined?', 'Different available media can be selected and combined according to the intended application, water quality requirements and system design. The final configuration must be confirmed for each project.'],
  ['Do you support OEM and private label branding?', 'Yes. Current samples use factory labels, while QLORA branding and customer-specific labels can be arranged for suitable OEM and private-label projects.'],
  ['Can I request a customized filter configuration?', 'Yes. Customers can discuss media and filtration configurations for their residential water purifier requirements. Final availability depends on the selected product and project requirements.'],
]

export default function IShapeInlineFilterPage() {
  useEffect(() => {
    applySEO({
      title: pageTitle,
      description: pageDescription,
      path: pagePath,
      image: absoluteUrl(`${imageBase}/i-shape-inline-filter-set.png`),
      breadcrumbs: [
        { name: 'Water Filtration', path: '/water-filtration' },
        { name: 'Inline Water Filters', path: '/products/inline-water-filters' },
        { name: 'I-Shape Inline Filter', path: pagePath },
      ],
      schemas: [{
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'I-Shape Inline Water Filter Cartridges',
        url: absoluteUrl(pagePath),
        description: pageDescription,
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: absoluteUrl(`${imageBase}/i-shape-inline-filter-set.png`),
        },
        about: {
          '@type': 'Thing',
          name: 'I-Shape Inline Water Filter Cartridge',
        },
      }],
    })
  }, [])

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header />
      <main className="overflow-x-hidden">
        <section className="pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="shell">
            <nav className="mb-10 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-ink/45" aria-label="Breadcrumb">
              <a href="/" className="transition hover:text-ink">Home</a><span>/</span>
              <a href="/water-filtration" className="transition hover:text-ink">Water Filtration</a><span>/</span>
              <a href="/products/inline-water-filters" className="transition hover:text-ink">Inline Water Filters</a><span>/</span>
              <span className="text-ink/70">I-Shape Inline Filter</span>
            </nav>

            <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
              <div>
                <p className="eyebrow">Residential inline filtration</p>
                <h1 className="mt-5 max-w-3xl text-5xl font-semibold tracking-[-0.05em] sm:text-6xl lg:text-7xl">I-Shape Inline Water Filter Cartridges</h1>
                <p className="mt-6 max-w-xl text-2xl font-medium leading-9 tracking-[-0.02em] text-ink/78">Versatile Inline Filter Solutions for Residential Water Purification Systems.</p>
                <p className="mt-6 max-w-xl text-base leading-7 text-ink/62">QLORA supplies I-shape inline filter cartridges for household water purification applications, offering multiple filter media configurations and connection options to support different system requirements.</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {highlights.map((item) => <span key={item} className="rounded-full border border-line bg-white/60 px-4 py-2 text-sm font-medium text-ink/65">{item}</span>)}
                </div>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  <a href={inquiryHref} data-quote-request className="button-primary">Request a Wholesale Quote</a>
                  <a href={inquiryHref} data-quote-request className="button-secondary">Discuss Your OEM Project</a>
                </div>
              </div>
              <div className="overflow-hidden rounded-[2rem] border border-line bg-white p-5 shadow-soft sm:p-8">
                <img src={`${imageBase}/i-shape-inline-water-filter.png`} alt="I-shape PP inline water filter cartridge with factory label" className="mx-auto aspect-square w-full object-contain" loading="eager" fetchPriority="high" decoding="async" width="1254" height="1254" />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-mist py-14 md:py-20">
          <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="eyebrow">Product overview</p>
              <h2 className="headline mt-5">I-Shape Inline Filters for Residential Water Purification</h2>
              <div className="mt-6 space-y-4 text-base leading-7 text-ink/64">
                <p>The straight I-shape cartridge structure is suited to compatible household water purification equipment and replacement filter programs.</p>
                <p>Manufacturers and filter suppliers can discuss different media configurations and confirmed 1/4-inch or 3/8-inch connections for system integration.</p>
                <p>QLORA supports OEM and private-label cooperation for residential water purifier brands, distributors and replacement filter suppliers.</p>
                <p>For a compact alternative structure, explore our <a href="/products/korean-style-inline-filter" className="font-semibold text-nordic underline decoration-nordic/30 underline-offset-4">Korean Style U-Shape Inline Filters</a>.</p>
                <p>Compare both cartridge layouts in the <a href={koreanStyleGuide.path} className="font-semibold text-nordic underline decoration-nordic/30 underline-offset-4">{koreanStyleGuide.shortTitle}</a>.</p>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-[2rem] border border-line bg-white p-4 shadow-soft sm:p-6">
                <img src={`${imageBase}/i-shape-inline-filter-set.png`} alt="Set of four I-shape inline filter cartridges with factory labels" className="aspect-square w-full object-contain" loading="lazy" decoding="async" width="1254" height="1254" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="shell">
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow">Technical reference</p>
              <h2 className="headline mt-5">Dimensions &amp; Connection Options</h2>
              <p className="body-copy mx-auto mt-6 max-w-2xl">Connection options can be selected according to the customer’s residential water purifier design. No additional dimensional specifications are implied.</p>
            </div>
            <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-[2rem] border border-line bg-white p-3 shadow-soft sm:p-5">
              <img src={`${imageBase}/i-shape-specifications.png`} alt="I-shape inline filter dimensions showing 315 millimeter length and 1/4-inch and 3/8-inch connection options" className="h-auto w-full rounded-[1.5rem] object-contain" loading="lazy" decoding="async" width="1448" height="1086" />
            </div>
            <dl className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-3">
              {[['Overall Length', '315 mm'], ['Connection Size', '1/4"'], ['Connection Size', '3/8"']].map(([label, value]) => (
                <div key={`${label}-${value}`} className="rounded-[1.5rem] border border-line bg-white/60 p-6 text-center shadow-sm">
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/42">{label}</dt>
                  <dd className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-accent">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-[#f1f0eb] py-14 md:py-20">
          <div className="shell">
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow">Available media options</p>
              <h2 className="headline mt-5">Flexible Filter Media Configurations</h2>
              <p className="body-copy mx-auto mt-6 max-w-2xl">Different filter media can be selected and combined according to the intended application, water quality requirements and system configuration.</p>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-ink/52">These are available media categories, not a fixed six-stage cartridge. Actual combinations depend on customer requirements, system design and final project confirmation.</p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {mediaOptions.map(([code, name, detail]) => (
                <article key={code} className="rounded-[1.5rem] border border-line bg-white/70 p-6 shadow-sm">
                  <p className="text-2xl font-semibold tracking-[-0.02em] text-accent">{code}</p>
                  <h3 className="mt-3 text-lg font-semibold">{name}</h3>
                  {detail && <p className="mt-2 text-sm leading-6 text-ink/55">{detail}</p>}
                </article>
              ))}
            </div>
            <div className="mt-10 overflow-hidden rounded-[2rem] border border-line bg-white p-3 shadow-soft sm:p-5">
              <img src={`${imageBase}/inline-filter-media-specifications.png`} alt="QLORA inline filter media and performance specifications reference" className="h-auto w-full rounded-[1.5rem] object-contain" loading="lazy" decoding="async" width="1672" height="941" />
            </div>
            <div className="mt-9 text-center"><a href={inquiryHref} data-quote-request className="button-primary">Discuss Your Filter Configuration</a></div>
          </div>
        </section>

        <section id="system-applications" className="bg-mist py-14 md:py-20" aria-labelledby="system-applications-title">
          <div className="shell space-y-12 md:space-y-16">
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <figure className="min-w-0 rounded-[2rem] border border-line bg-white p-3 shadow-soft sm:p-5">
                <img src={`${imageBase}/i-type-4-stage-under-sink-uf-system.webp`} alt="Four-stage under-sink UF water filtration system with I-type inline filter cartridges and alternating installation orientations." className="h-auto w-full rounded-[1.25rem] object-contain" loading="lazy" decoding="async" width="1448" height="1086" />
              </figure>
              <div className="min-w-0">
                <p className="eyebrow">System applications</p>
                <h2 id="system-applications-title" className="headline mt-5">Multi-Stage Installation &amp; Flow Direction</h2>
                <p className="body-copy mt-6">I-type inline water filter cartridges feature inlet and outlet connections at opposite ends, making them suitable for compact multi-stage under-sink water filtration systems.</p>
                <div className="mt-6 space-y-3 text-base leading-7 text-ink/70">
                  <h3 className="text-xl font-semibold text-ink">Flexible Multi-Stage Configuration</h3>
                  <p>A typical four-stage UF water filtration system combines sediment filtration, activated carbon filtration, ultrafiltration and post-carbon treatment.</p>
                  <p>The filtration media combination can be adapted to different water treatment requirements and OEM project needs.</p>
                  <h3 className="pt-3 text-xl font-semibold text-ink">Water Flow Direction &amp; Alternating Installation</h3>
                  <p>Each cartridge features a water flow direction arrow on its label to guide correct installation.</p>
                  <p>In multi-stage systems, alternating cartridges may be installed in opposite orientations, where permitted, to create a compact, serpentine water flow path. This arrangement helps reduce tubing length and simplify connections between filtration stages.</p>
                  <p>Inverted installation does not mean reversed water flow. Always follow the flow direction indicated on each cartridge and its permitted mounting orientation.</p>
                </div>
                <h3 id="uf-sequence-title" className="mt-6 text-xl font-semibold">Example Filtration Sequence</h3>
                <ol aria-labelledby="uf-sequence-title" className="mt-3 grid grid-cols-4 gap-3 sm:gap-5">
                  {ufStages.map((stage, index) => (
                    <li key={stage} className="relative flex min-w-0 flex-col items-center justify-center rounded-xl border border-line bg-white/80 px-1 py-2.5 text-center text-xs font-medium leading-4 text-ink sm:px-2">
                      <span className="text-nordic" aria-hidden="true">{index + 1}</span>
                      <span>{stage}</span>
                      {index < ufStages.length - 1 && <span aria-hidden="true" className="absolute left-full top-1/2 w-3 -translate-y-1/2 text-center text-nordic sm:w-5">→</span>}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="grid items-center gap-8 border-t border-line pt-10 md:pt-14 lg:grid-cols-2 lg:gap-12">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">Flexible System Integration Options</h3>
                <p className="body-copy mt-4">Multi-stage inline water filtration systems can be assembled on a simple mounting plate for direct under-sink installation or integrated into a compact protective enclosure for a clean, finished appearance.</p>
                <p className="body-copy mt-4">Flexible cartridge combinations and enclosure options can be discussed based on specific OEM and private-label project requirements.</p>
                <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-6 text-ink/70">
                  {integrationOptions.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                <p className="mt-4 text-sm leading-6 text-ink/70">Final enclosure selection depends on cartridge dimensions, connection layout and project requirements.</p>
              </div>
              <figure className="mx-auto w-full max-w-sm rounded-[2rem] border border-line bg-white p-3 shadow-soft sm:p-5">
                <img src={`${imageBase}/inline-water-filtration-system-black-enclosure.webp`} alt="Compact black enclosure option for multi-stage inline water filtration systems." className="h-auto w-full rounded-[1.25rem] object-contain" loading="lazy" decoding="async" width="1199" height="1312" />
              </figure>
            </div>

            <div className="rounded-[2rem] border border-line bg-white/70 px-6 py-9 text-center sm:px-10">
              <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">Build Your Own Filtration Configuration</h3>
              <p className="body-copy mx-auto mt-4 max-w-2xl">Looking for individual replacement cartridges or a customized multi-stage filtration system? Contact QLORA to discuss filtration media, connection types, system configurations and private-label requirements.</p>
              <a href={inquiryHref + '#inquiry-form'} data-quote-request className="button-primary mt-6">Discuss Your Filter Configuration</a>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="shell">
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow">B2B customization</p>
              <h2 className="headline mt-5">OEM &amp; Private Label Inline Filter Solutions</h2>
              <p className="body-copy mx-auto mt-6 max-w-2xl">Current samples use factory labels. QLORA branding and customer-specific labels can be arranged for suitable OEM projects after the product direction is confirmed.</p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
              {oemOptions.map(([title, copy]) => (
                <article key={title} className="rounded-[1.5rem] border border-line bg-white/60 p-6 shadow-sm">
                  <h3 className="text-lg font-semibold leading-7">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink/58">{copy}</p>
                </article>
              ))}
            </div>
            <div className="mt-9 text-center"><a href="/oem-private-label" className="button-secondary">Explore OEM &amp; Private Label Support</a></div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="mx-auto w-full max-w-[900px] px-5 sm:px-8">
            <p className="eyebrow">Buyer questions</p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.03em]">I-Shape Inline Filter FAQ</h2>
            <div className="mt-10 space-y-5">
              {faqs.map(([question, answer]) => (
                <details key={question} className="group rounded-xl border border-line bg-white/45 px-6 py-5 sm:px-8">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium"><span>{question}</span><span className="shrink-0 text-xl text-accent transition group-open:rotate-45" aria-hidden="true">+</span></summary>
                  <p className="mt-4 max-w-3xl text-base leading-7 text-ink/62">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-20 md:px-8 md:pb-24">
          <div className="mx-auto max-w-[1200px] overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-center text-white sm:px-10 md:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/50">Wholesale &amp; OEM inquiry</p>
            <h2 className="headline mx-auto mt-5 max-w-3xl">Looking for I-Shape Inline Filter Solutions?</h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/65">Contact QLORA to discuss your residential water filtration requirements, filter media combinations and OEM customization options.</p>
            <ContactActions className="mt-9">
              <a href={inquiryHref} data-quote-request className="contact-action-primary">Request a Wholesale Quote</a>
            </ContactActions>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
