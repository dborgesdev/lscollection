import { useState } from 'react'
import { Truck } from 'lucide-react'
import { shipping } from '../services.ts'
import { formatMoney } from '../commerce.ts'
import type { Money } from '../types.ts'

export function ShippingForm({ subtotal, onPostalCode }: { subtotal: Money; onPostalCode?: (postcode: string) => void }) {
  const [postcode, setPostcode] = useState('')
  const [submitted, setSubmitted] = useState('')
  const quote = shipping.quote(submitted, subtotal)
  return <form className="mt-6 border border-line p-4" onSubmit={event => { event.preventDefault(); setSubmitted(postcode || ' '); onPostalCode?.(postcode) }}>
    <label htmlFor="postcode" className="mb-2 flex items-center gap-2 text-sm font-medium"><Truck size={18} /> Calcule o frete estimado</label>
    <div className="flex flex-wrap gap-2"><input id="postcode" className="min-w-0 flex-1 basis-25" inputMode="numeric" autoComplete="postal-code" placeholder="00000-000" maxLength={9} value={postcode} onChange={event => { setPostcode(event.target.value); setSubmitted(''); onPostalCode?.('') }} /><button className="button button-outline" type="submit">Calcular</button></div>
    <p role="status" className="text-sm">{submitted && (quote ? quote.label + ' · ' + (quote.price.amountMinor ? formatMoney(quote.price) : 'Grátis') : 'Informe um CEP válido com oito dígitos.')}</p>
  </form>
}
