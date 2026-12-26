import { koreanFilterInquiryHref } from '../lib/contact'
import { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ContactActions from '../components/ContactActions'
import guide from '../data/koreanStyleWaterFilterGuide.json'
import { absoluteUrl, applySEO } from '../lib/seo'

const canonical = absoluteUrl(guide.path)
const socialImage = absoluteUrl(guide.images.hero.src)
const inlineFilters = '/products/inline-water-filters'
const linkClass = 'font-medium text-nordic underline underline-offset-4'

function GuideFigure({ asset, caption, fullSize = false }: {
  asset: typeof guide.images.hero
  caption?: string
  fullSize?: boolean
}) {
  return (
    <figure className="min-w-0 rounded-[2rem] border border-line bg-white p-3 shadow-soft sm:p-5">
      <img {...asset} className="h-auto w-full rounded-[1.25rem] object-contain" loading="lazy" decoding="async" />
      {(caption || fullSize) && (
        <figcaption className="mt-3 text-center text-sm leading-6 text-ink/65">
          {caption}
          {fullSize && <a href={asset.src} className={`block ${linkClass}`}>Open full-size diagram</a>}
        </figcaption>
      )}
    </figure>
  )
}

function ComparisonTable() {
  const [headers, ...rows] = guide.table
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white/70">
      <table className="w-full table-fixed text-left text-xs leading-5 sm:text-sm">
        <thead className="border-b border-line bg-mist">
          <tr>{headers.map((cell) => <th key={cell} scope="col" className="break-words p-2.5 sm:p-4">{cell}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([feature, uType, iType]) => (
            <tr key={feature} className="border-b border-line last:border-0">
              <th scope="row" className="break-words p-2.5 align-top font-medium sm:p-4">{feature}</th>
              <td className="break-words p-2.5 align-top sm:p-4">{uType}</td>
              <td className="break-words p-2.5 align-top sm:p-4">{iType}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function KoreanStyleWaterFilterGuide() {
  useEffect(() => {
    applySEO({
      title: guide.title,
      description: guide.description,
      path: guide.path,
      canonicalUrl: canonical,
      image: socialImage,
      type: 'article',
      breadcrumbs: [
        { name: 'Technical Knowledge', path: '/technical-knowledge' },
        { name: guide.shortTitle, path: guide.path },
      ],
      schemas: [{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: guide.headline,
        description: guide.description,
        image: socialImage,
        author: { '@type': 'Organization', name: 'QLORA' },
        publisher: { '@type': 'Organization', name: 'QLORA' },
        mainEntityOfPage: canonical,
      }],
    })
  }, [])

  return (
    <>
      <Header />
      <main className="pt-20">
        <article>
          <section className="shell py-14 md:py-20">
            <nav className="mb-10 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-ink/60" aria-label="Breadcrumb">
              <a href="/">Home</a><span aria-hidden="true">/</span>
              <a href="/technical-knowledge">Technical Knowledge</a><span aria-hidden="true">/</span>
              <span aria-current="page">{guide.shortTitle}</span>
            </nav>
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <div>
                <p className="eyebrow">Technical Knowledge</p>
                <h1 className="display mt-5">{guide.headline}</h1>
                {guide.intro.map((paragraph) => <p key={paragraph} className="body-copy mt-5">{paragraph}</p>)}
              </div>
              <figure className="min-w-0 rounded-[2rem] border border-line bg-white p-3 shadow-soft sm:p-5">
                <img {...guide.images.hero} className="h-auto w-full rounded-[1.25rem] object-contain" fetchPriority="high" decoding="async" />
                <figcaption className="mt-3 text-center text-sm text-ink/65">Illustrative U-type system layout. Confirm fittings and cartridge specifications for the selected model.</figcaption>
              </figure>
            </div>
          </section>

          {guide.sections.map(({ id, title, blocks }) => (
            <section key={id} id={id} className="shell py-8 md:py-12">
              <h2 className="headline mx-auto mb-6 max-w-3xl">{title}</h2>
              <div className={id === 'filtration-media' ? 'grid items-start gap-8 lg:grid-cols-2' : 'mx-auto max-w-3xl'}>
                {id === 'filtration-media' && <GuideFigure asset={guide.images.media} caption="Korean style U-type inline filter cartridges with different filtration media options." />}
                <div className="space-y-4 text-base leading-7 text-ink/70">
                  {blocks.map((block) => {
                    if ('heading' in block && block.heading) return <h3 key={block.heading} className="pt-2 text-xl font-semibold text-ink">{block.heading}</h3>
                    if ('items' in block && block.items) return <ul key={block.items[0]} className="list-disc space-y-1 pl-6">{block.items.map((item) => <li key={item}>{item}</li>)}</ul>
                    if (block.paragraph === 'RO Filtration System') return <h3 key={block.paragraph} className="text-xl font-semibold text-ink">Five-stage RO filtration example</h3>
                    if (block.paragraph === 'UF Filtration System') return <h3 key={block.paragraph} className="text-xl font-semibold text-ink">Four-stage UF filtration example</h3>
                    if (block.paragraph?.startsWith('PP Sediment →')) return <p key={block.paragraph}><strong className="text-ink">{block.paragraph.includes('RO Membrane') ? 'PP → UDF → CTO → RO → T33' : 'PP → UDF → UF → T33'}</strong><br />{block.paragraph}</p>
                    return <p key={block.paragraph}>{block.paragraph}</p>
                  })}
                  {id === 'u-type-vs-i-type' && (
                    <p>Compare QLORA’s <a className={linkClass} href="/products/korean-style-inline-filter">U-type inline filter</a> and <a className={linkClass} href="/products/i-shape-inline-filter">I-type inline filter</a>.</p>
                  )}
                  {id === 'sizes-and-connections' && <p>See the <a className={linkClass} href="/technical-knowledge/quick-connect-inline-water-filters-guide">Quick-Connect Inline Water Filters Guide</a> for fitting and compatibility checks.</p>}
                  {id === 'multi-stage' && <p>Confirm filtration sequence, membrane connections, operating pressure and wastewater arrangements for the selected system.</p>}
                  {id === 'oem' && <p>Explore QLORA’s <a className={linkClass} href="/oem-private-label">OEM and private-label support</a>.</p>}
                </div>
              </div>
              {id === 'u-type-vs-i-type' && (
                <div className="mx-auto mt-8 max-w-5xl space-y-7">
                  <GuideFigure asset={guide.images.comparison} fullSize />
                  <ComparisonTable />
                </div>
              )}
              {id === 'multi-stage' && <div className="mx-auto mt-8 max-w-5xl"><GuideFigure asset={guide.images.stages} fullSize /></div>}
            </section>
          ))}

          <section className="shell py-8 md:py-12">
            <div className="mx-auto max-w-3xl">
              <h2 className="headline">Frequently Asked Questions</h2>
              <div className="mt-6 space-y-4">
                {guide.faq.map(({ question, answer }) => (
                  <div key={question} className="rounded-2xl border border-line bg-white/70 p-5">
                    <h3 className="font-semibold">{question}</h3>
                    <p className="mt-2 leading-7 text-ink/70">{answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="shell py-12 md:py-20">
            <div className="rounded-[2rem] bg-ink px-6 py-14 text-center text-white sm:px-10 md:py-20">
              <h2 className="headline mx-auto max-w-3xl">Explore Korean Style Water Filter Solutions with QLORA</h2>
              <p className="mt-5">For systems with a twist-lock head, see the <a href="/products/twist-lock-water-filters" className="underline underline-offset-4">QL-FX10 twist-lock filter cartridge</a>.</p>
              <p className="mx-auto mt-6 max-w-2xl leading-7 text-white/70">QLORA provides inline water filtration solutions for water purifier brands, importers, distributors and wholesale buyers. Contact us to discuss your required cartridge dimensions, connection design and filtration configuration.</p>
              <ContactActions>
                <a href={inlineFilters} className="contact-action-secondary">Explore Inline Water Filters</a>
                <a href={koreanFilterInquiryHref + '#inquiry-form'} data-quote-request className="contact-action-primary">Request a Wholesale Quote</a>
              </ContactActions>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </>
  )
}
