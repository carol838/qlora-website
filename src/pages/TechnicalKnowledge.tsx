import { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ContactActions from '../components/ContactActions'
import { absoluteUrl, applySEO } from '../lib/seo'
import quickConnectGuide from '../data/quickConnectInlineFilterGuide.json'
import hydrogen from '../data/hydrogenGuide.json'
import koreanStyleGuide from '../data/koreanStyleWaterFilterGuide.json'

const technicalTopics = [
  {
    title: 'Filtration Basics',
    description: 'Understand common filtration technologies including sediment filtration, activated carbon, UF, RO, resin and specialty media.',
  },
  {
    title: 'Water Quality',
    description: 'Learn how sediment, chlorine, hardness, TDS, scale and other water conditions affect filtration decisions.',
  },
  {
    title: 'Application Guides',
    description: 'Explore filtration requirements for drinking water systems, coffee machines, refrigerators, RV systems and other applications.',
  },
  {
    title: 'Buyer Guides',
    description: 'Practical guidance on flow rate, capacity, micron ratings, OEM specifications and technical requirements.',
  },
]

const featuredGuides = [
  {
    slug: 'hydrogen-water-filter-cartridges',
    category: 'Technical Knowledge',
    title: hydrogen.headline,
    excerpt: 'Learn how hydrogen-generating filter media work and how U-type and I-type cartridge designs can be customized for multi-stage water purification systems.',
    href: hydrogen.path,
    image: hydrogen.hero.src,
    imageAlt: hydrogen.hero.alt,
  },
  {
    slug: 'korean-style-water-filter-guide',
    category: 'Inline Water Filters',
    title: koreanStyleGuide.headline,
    excerpt: koreanStyleGuide.description,
    href: koreanStyleGuide.path,
    image: koreanStyleGuide.images.hero.src,
    imageAlt: koreanStyleGuide.images.hero.alt,
  },
  {
    slug: 'quick-connect-inline-water-filters-guide',
    category: 'Inline Water Filters',
    title: quickConnectGuide.headline,
    excerpt: quickConnectGuide.description,
    href: quickConnectGuide.path,
    image: quickConnectGuide.images[0].src,
    imageAlt: quickConnectGuide.images[0].alt,
  },
  {
    slug: 'tankless-ro-vs-traditional-ro-systems',
    category: 'RO Systems',
    title: 'Tankless RO vs Traditional RO Systems',
    excerpt: 'Compare tankless and traditional RO platforms across installation, water delivery, maintenance, smart features and OEM market positioning.',
    href: '/technical-knowledge/tankless-ro-vs-traditional-ro-systems',
  },
  {
    slug: 'shower-filter-media-guide',
    category: 'Shower Filtration',
    title: 'Shower Filter Media Guide',
    excerpt: 'Understand common shower filter media, how 15-, 20- and 25-stage configurations differ, and what B2B buyers should consider when selecting a filtration setup.',
    href: '/technical-knowledge/shower-filter-media-guide',
    image: '/images/products/inline-shower-filter/filtration-structure.jpg',
    imageAlt: 'Inline shower filter media structure for multi-stage shower filtration',
  },
  {
    slug: 'water-dispenser-b2b-buyers-guide',
    category: 'Water Dispensers',
    title: 'Water Dispenser B2B Buyer’s Guide',
    excerpt: 'A practical guide to selecting water dispenser formats, functions, filtration and OEM configurations for different markets.',
    href: '/technical-knowledge/water-dispenser-b2b-buyers-guide',
    image: '/images/water-dispensers/water-dispensers-hero.png',
    imageAlt: 'QLORA water dispenser range for residential office and commercial markets',
  },
]

export default function TechnicalKnowledge() {
  useEffect(() => {
    applySEO({
      title: 'Water Filtration Technical Knowledge | QLORA',
      description: 'Explore practical water filtration knowledge covering filtration technologies, water quality, product selection, applications and OEM technical requirements.',
      path: '/technical-knowledge',
      image: absoluteUrl('/images/about-lab-hero.webp'),
      breadcrumbs: [{ name: 'Technical Knowledge', path: '/technical-knowledge' }],
      schemas: [{
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Water Filtration Technical Knowledge',
        description: 'Practical water filtration knowledge for product selection, system design and OEM projects.',
      }],
    })
  }, [])

  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden pt-20">
          <div className="shell grid min-h-[500px] items-center gap-12 py-12 lg:grid-cols-12 lg:py-16">
            <div className="lg:col-span-6">
              <p className="eyebrow">Resource center</p>
              <h1 className="display mt-6 max-w-xl">Technical Knowledge</h1>
              <p className="body-copy mt-7 max-w-xl">Practical water filtration knowledge for product selection, system design and OEM projects.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#technical-guides" className="button-primary">Explore Guides</a>
                <a href="/contact" className="button-secondary">Ask QLORA</a>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] bg-[#f4f2ec] p-4 shadow-soft sm:p-6">
                <img
                  src="/images/about-lab-hero.webp"
                  alt="Water filtration products and testing equipment in a clean laboratory"
                  className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  width="1200"
                  height="900"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="shell">
            <p className="body-copy mx-auto max-w-4xl text-center">
              Understanding filtration technology is essential when selecting the right product for a specific water condition or application. QLORA Technical Knowledge provides practical guidance on filtration methods, water quality, product specifications and application requirements to help buyers make better-informed decisions.
            </p>
          </div>
        </section>

        <section className="bg-mist py-14 md:py-20">
          <div className="shell">
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow">Technical topics</p>
              <h2 className="headline mt-5">Explore Technical Topics</h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {technicalTopics.map((topic) => (
                <article key={topic.title} className="rounded-[1.5rem] border border-line bg-white/65 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-soft">
                  <h3 className="text-xl font-medium tracking-tight">{topic.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-ink/60">{topic.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="technical-guides" className="scroll-mt-20 py-14 md:py-20">
          <div className="shell">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow">Practical guides</p>
                <h2 className="headline mt-5">Featured Technical Guides</h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-ink/55">A growing library for buyers comparing filtration methods, product specifications and application needs.</p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {featuredGuides.map((guide) => (
                <a key={guide.slug} href={guide.href} className="group block overflow-hidden rounded-[1.75rem] border border-line bg-white/70 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-soft">
                  {'image' in guide && guide.image ? (
                    <img
                      src={guide.image}
                      alt={'imageAlt' in guide && guide.imageAlt ? guide.imageAlt : guide.title}
                      className="mb-6 aspect-[4/3] w-full rounded-[1.25rem] bg-mist object-contain"
                      loading="lazy"
                      decoding="async"
                      width="800"
                      height="600"
                    />
                  ) : null}
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-nordic">{guide.category}</p>
                  <h3 className="mt-5 text-2xl font-medium leading-tight tracking-[-0.03em]">{guide.title}</h3>
                  <p className="mt-5 text-sm leading-6 text-ink/60">{guide.excerpt}</p>
                  <p className="mt-7 text-sm font-medium text-nordic transition group-hover:translate-x-1">Read Guide {'\u2192'}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-16 md:px-8 md:pb-20">
          <div className="mx-auto max-w-[1200px] overflow-hidden rounded-2xl bg-ink px-6 py-14 text-center text-white sm:px-10 md:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/50">Technical support</p>
            <h2 className="headline mx-auto mt-5 max-w-4xl">Not Sure Which Filtration Solution Fits Your Application?</h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/60">Tell us about your water conditions, application and technical requirements. We can help you evaluate suitable filtration options.</p>
            <ContactActions className="mt-9" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

