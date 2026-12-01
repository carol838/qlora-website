import WhatsAppIcon from './WhatsAppIcon'
import { contactEmail, contactMailto, whatsappUrl } from '../lib/contact'

export default function Footer() {
  const links = [
    ['RO Systems', '/ro-systems'],
    ['Water Dispensers', '/water-dispensers'],
    ['Water Filtration', '/water-filtration'],
    ['Shower Solutions', '/shower-solutions'],
    ['OEM Solutions', '/oem-private-label'],
    ['Technical Knowledge', '/technical-knowledge'],
    ['About', '/about'],
    ['Contact', '/contact'],
  ]

  return (
    <footer className="border-t border-line py-12">
      <div className="shell grid gap-10 text-center sm:text-left lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-4">
          <p className="text-lg font-semibold tracking-[0.22em]">QLORA</p>
          <p className="mt-2 text-xs text-ink/50">Better Water for Everyday Life</p>
          <div className="mt-4 flex flex-col items-center gap-3 text-xs text-ink/70 sm:items-start">
            <a href={contactMailto} className="break-all transition hover:text-ink">{contactEmail}</a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-semibold text-[#102518] transition-colors hover:bg-[#20bd5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              WhatsApp Carol
            </a>
          </div>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-5 gap-y-3 text-xs text-ink/50 sm:justify-start lg:col-span-6" aria-label="Footer navigation">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="transition hover:text-ink">{label}</a>
          ))}
        </nav>

        <p className="text-xs text-ink/45 lg:col-span-2 lg:text-right">&copy; 2026 QLORA</p>
      </div>
    </footer>
  )
}
