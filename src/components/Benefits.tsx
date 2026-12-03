import { CreditCard, Truck } from 'lucide-react'
import { formatMoney } from '../commerce.ts'
import { storeSettings } from '../services.ts'

export function Benefits() {
  const settings = storeSettings.get()
  return <section aria-label="Benefícios da loja" className="border-b border-line bg-sand/50">
    <div className="shell grid grid-cols-2 divide-x divide-line py-5 sm:py-6">
      <div className="flex items-center justify-center gap-2 px-2 sm:gap-4"><Truck aria-hidden="true" className="shrink-0 text-accent" size={25} /><div><p className="text-xs font-semibold uppercase tracking-wider">Frete grátis</p><p className="text-xs">Acima de {formatMoney(settings.shippingPromotion.threshold)}</p></div></div>
      <div className="flex items-center justify-center gap-2 px-2 sm:gap-4"><CreditCard aria-hidden="true" className="shrink-0 text-accent" size={25} /><div><p className="text-xs font-semibold uppercase tracking-wider">Até {settings.installments}x sem juros</p><p className="text-xs">No cartão de crédito</p></div></div>
    </div>
  </section>
}
