import { MessageCircle } from 'lucide-react'
import { whatsappUrl } from '../fixtures.ts'

export function WhatsApp({ className }: { className: string }) {
  // O backdrop do cabeçalho contém o botão fixo na área reservada da barra.
  return <div className={'size-11 shrink-0 ' + className}>
    <a href={whatsappUrl} aria-label="Atendimento pelo WhatsApp" className="icon-button fixed text-accent hover:text-ink"><MessageCircle size={20} /></a>
  </div>
}
