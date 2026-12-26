import { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ContactActions from '../components/ContactActions'
import { absoluteUrl, applySEO } from '../lib/seo'
import product from '../data/fx10.json'

const assets = '/images/products/ql-fx10/'
const specs = [
  ['Connection type', 'Twist-lock'],
  ['Cartridge body diameter', 'Ø65 mm'],
  ['Overall height with filter head', '300 mm'],
  ['Filter head dimensions', '70 mm wide × 75 mm high'],
  ['Cartridge connector diameter', 'Ø42 mm'],
]
const faqs = [
  ['Will the QL-FX10 fit my existing filter head?', 'Fit depends on the connector profile, locking features, and seal positions. Please send a photo or drawing so we can review the fit before you order.'],
  ['Can I order the QL-FX10 in different media configurations?', 'Yes. Share the intended filtration stages and media requirements so we can confirm the available configurations for your project.'],
  ['Can I request a sample before placing a bulk order?', 'Contact us with your preferred configuration and filter head requirements to discuss sample availability.'],
]

function quote(oem = false) {
  const subject = oem ? 'QL-FX10 OEM Quote' : 'QL-FX10 Quote'
  const message = oem
    ? 'Please quote the QL-FX10 for my OEM project.\nApplication:\nPreferred media:\nQuantity:\nPackaging requirements:'
    : 'Please quote the QL-FX10 twist-lock cartridge and confirm the matching filter head.\nApplication:\nPreferred media:\nQuantity:'
  return '/contact?' + new URLSearchParams({ product: 'twist-lock-water-filters', subject, message }) + '#inquiry-form'
}

export default function FX10() {
  useEffect(() => {
    applySEO({
      ...product,
      image: absoluteUrl(product.image),
      breadcrumbs: [
        { name: 'Water Filtration', path: '/water-filtration' },
        { name: 'Inline Water Filters', path: '/products/inline-water-filters' },
        { name: 'QL-FX10', path: product.path },
      ],
    })
  }, [])

  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="relative overflow-hidden bg-[#e4ebf5] lg:flex lg:min-h-[76svh] lg:items-center">
          <div className="shell relative z-10 pt-12 lg:py-16">
            <div className="lg:w-[48%]">
              <h1 className="display">{product.headline}</h1>
              <p className="body-copy mt-5">A twist-lock cartridge for multi-stage water filtration systems. Choose the filter media for your application and confirm the matching filter head before ordering.</p>
              <a href={quote()} data-quote-request className="button-primary mt-7">Request a Quote</a>
            </div>
          </div>
          <img src={product.image} fetchPriority="high" alt="QL-FX10 cartridge with the twist-lock connector and sealing rings visible at the top" className="mt-4 h-[max(44svh,56.3vw)] w-full object-cover object-[95%_center] lg:absolute lg:inset-0 lg:mt-0 lg:h-full lg:object-contain lg:object-right" />
        </section>

        <section className="shell py-16">
          <h2 className="headline">Technical Specifications</h2>
          <div className="mt-9 grid items-center gap-8 lg:grid-cols-2">
            <a href={assets + 'ql-fx10-dimensions.png'}>
              <img className="w-full rounded-2xl" src={assets + 'ql-fx10-dimensions.png'} width="1536" height="1024" alt="QL-FX10 dimensions showing 300 mm overall height with the filter head installed" />
            </a>
            <table className="w-full table-fixed text-left text-sm sm:text-base">
              <thead className="bg-mist"><tr><th className="p-3">Specification</th><th className="p-3">QL-FX10</th></tr></thead>
              <tbody>{specs.map(([name, value]) => (
                <tr key={name} className="border-b border-line"><th scope="row" className="p-3 font-medium">{name}</th><td className="p-3">{value}</td></tr>
              ))}</tbody>
            </table>
          </div>
        </section>

        <section className="bg-mist py-16">
          <div className="shell grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="headline">Twist-Lock Connection & Mounting</h2>
              <p className="body-copy mt-5">The cartridge inserts into a matching filter head and twists to lock in place. The mounting bracket supports the head while allowing the cartridge to be removed for replacement.</p>
              <p className="body-copy mt-5">For an existing system, share a photo or drawing of the filter head and cartridge connector. We can review the connector profile and seal positions with you before sampling.</p>
              <a href={quote()} data-quote-request className="button-primary mt-7">Request a Quote</a>
            </div>
            <div className="grid grid-cols-[1fr_2fr] items-center gap-3">
              <img loading="lazy" className="w-full rounded-2xl" src={assets + 'ql-fx10-cartridge-with-mounting-head.webp'} alt="Single QL-FX10 cartridge fitted to its mounting head" />
              <img loading="lazy" className="w-full rounded-2xl" src={assets + 'ql-fx10-4-head-mounting-bracket.webp'} alt="Four filter heads mounted side by side on a shared bracket" />
            </div>
          </div>
        </section>

        <section className="shell py-16">
          <h2 className="headline">Filter Media & Applications</h2>
          <p className="body-copy mt-5 max-w-3xl">The QL-FX10 can be configured with different filter media according to the role of each stage. A typical under-sink ultrafiltration layout uses PP for sediment filtration, GAC for pre-carbon filtration, UF for membrane filtration, and T33 for post-carbon filtration.</p>
          <figure className="mt-8">
            <img loading="lazy" className="w-full rounded-3xl" src={assets + 'ql-fx10-4-stage-under-sink-application.webp'} alt="Replacing the fourth twist-lock cartridge in an under-sink filtration system" />
            <figcaption className="mt-4 text-center text-sm">Example four-stage under-sink configuration: PP → GAC → UF → T33.</figcaption>
          </figure>
        </section>
        <section className="shell pb-16">
          <h2 className="headline mb-6">Frequently Asked Questions</h2>
          {faqs.map(([question, answer]) => (
            <details key={question} className="border-b border-line py-5">
              <summary className="cursor-pointer font-semibold">{question}</summary>
              <p className="body-copy mt-3">{answer}</p>
            </details>
          ))}
        </section>
        <section className="bg-ink py-16 text-center text-white">
          <div className="shell">
            <h2 className="headline">OEM & Private Label</h2>
            <p className="mx-auto mt-6 max-w-2xl leading-7 text-white/75">Talk to us about filter media, private-label artwork, and packaging for your project. For a quotation, please include your target application, preferred media, expected order quantity, and any existing connector drawings or photos.</p>
            <ContactActions className="mt-8">
              <a href={quote(true)} data-quote-request className="contact-action-primary">Request an OEM Quote</a>
            </ContactActions>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
