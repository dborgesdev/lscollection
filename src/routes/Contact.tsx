import { MessageCircle, Phone } from 'lucide-react'
import { Breadcrumb } from '../components/Breadcrumb.tsx'
import { whatsappUrl } from '../fixtures.ts'
import { storeSettings } from '../services.ts'

export function Contact() {
  const { contact } = storeSettings.get()
  return <><Breadcrumb current="Contato" /><section className="grid bg-ink text-cream md:grid-cols-2">
    <div className="self-center px-[clamp(1rem,7vw,7rem)] py-14 md:py-20"><p className="eyebrow text-[#e3c39d]">LS Collection</p><h1 className="mt-3 text-[clamp(3rem,7vw,6.5rem)] leading-none">Contato</h1><p className="mb-6 mt-4">Fale com a LS Collection para tirar dúvidas sobre peças e atendimento.</p>
      <div className="flex flex-wrap gap-3"><a className="button button-gold" href={whatsappUrl}><MessageCircle size={17} /> WhatsApp</a><a className="button border border-cream/50 bg-transparent text-cream" href={'tel:' + contact.tel}><Phone size={16} /> {contact.phone}</a></div>
    </div>
    <img className="h-full max-h-[410px] w-full object-cover" src="/photos/texture.webp" width="1200" height="660" alt="" />
  </section></>
}
