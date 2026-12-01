import WhatsAppIcon from './WhatsAppIcon'
import { whatsappUrl } from '../lib/contact'

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with QLORA on WhatsApp"
      className="whatsapp-float fixed bottom-[18px] right-[18px] z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_rgba(37,211,102,0.28)] transition-shadow duration-300 hover:shadow-[0_16px_38px_rgba(37,211,102,0.38)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:transition-none md:bottom-7 md:right-7 md:h-14 md:w-14"
    >
      <WhatsAppIcon className="h-6 w-6 md:h-7 md:w-7" />
    </a>
  )
}
