import WhatsAppIcon from './WhatsAppIcon'
import { whatsappUrl } from '../lib/contact'

const secondary = 'inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-medium transition hover:bg-white/10'

export default function ContactActions({ inquiryHref = '/contact' }: { inquiryHref?: string }) {
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-3">
      <a href={inquiryHref} className={secondary}>Request a Quote</a>
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-[#102518] transition-colors hover:bg-[#20bd5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        WhatsApp Carol
      </a>
      <a href={inquiryHref} className={secondary}>Inquiry Form</a>
    </div>
  )
}
