import type { ReactNode } from 'react'
import WhatsAppIcon from './WhatsAppIcon'
import { whatsappUrl } from '../lib/contact'

export default function ContactActions({ children, className = 'mt-10' }: { children?: ReactNode; className?: string }) {
  return (
    <div data-contact-actions className={`flex flex-wrap justify-center gap-3 ${className}`}>
      {children}
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-[#102518] transition-colors hover:bg-[#20bd5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        WhatsApp Carol
      </a>
    </div>
  )
}
