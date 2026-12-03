import { useState } from 'react'
import { ArrowRight, Trash2 } from 'lucide-react'
import { formatMoney, money, productUrl } from '../commerce.ts'
import { catalog, checkoutHandoff, shipping, storeSettings } from '../services.ts'
import { useStore } from '../store.tsx'
import { Photo } from './Photo.tsx'
import { ShippingForm } from './ShippingForm.tsx'

export function CartContent({ compact = false }: { compact?: boolean }) {
  const { cart, update, notice, setNotice } = useStore()
  const [postcode, setPostcode] = useState('')
  const estimate = shipping.quote(postcode, cart.subtotal)
  const threshold = storeSettings.get().shippingPromotion.threshold.amountMinor
  const remaining = Math.max(0, threshold - cart.subtotal.amountMinor)
  if (!cart.lines.length) return <div className="border border-line p-6"><p className="text-lg">Sua sacola está vazia.</p><a className="button button-outline mt-5" href="/loja/">Explorar a loja <ArrowRight size={17} /></a></div>
  return <div className={compact ? '' : 'grid gap-8 lg:grid-cols-[1.4fr_1fr]'}>
    <ul className="divide-y divide-line border-y border-line">
      {cart.lines.map(line => {
        const product = catalog.list().find(item => item.id === line.productId)
        if (!product) return null
        const variation = product.variations.find(item => item.id === line.variationId)
        return <li key={line.key} className="flex gap-3 py-4 sm:gap-5">
          <a href={productUrl(product) + '/'} tabIndex={-1} aria-hidden="true" className="w-[72px] shrink-0 sm:w-24"><Photo image={{ ...product.images[0], sizes: '96px' }} className="aspect-[3/4] w-full object-cover" /></a>
          <div className="min-w-0 flex-1">
            <a className="font-medium" href={productUrl(product) + '/'}>{product.name}</a>
            <p className="text-sm text-muted">{Object.values(line.attributes).join(' · ')}</p>
            <p className="mt-1 text-sm font-medium">{formatMoney(line.unitPrice)} por peça</p>
            <div className="mt-2 flex items-center gap-2">
              <label className="sr-only" htmlFor={'qty-' + line.key}>Quantidade de {product.name} {Object.values(line.attributes).join(' ')}</label>
              <select id={'qty-' + line.key} value={line.quantity} onChange={event => update(line.key, Number(event.target.value))}>
                {Array.from({ length: variation?.maxQuantity ?? 99 }, (_, index) => index + 1).map(value => <option key={value}>{value}</option>)}
              </select>
              <button className="icon-button" type="button" aria-label={'Remover ' + product.name} onClick={() => update(line.key, 0)}><Trash2 size={17} /></button>
            </div>
          </div>
          <p className="text-sm font-semibold">{formatMoney(money(line.unitPrice.amountMinor * line.quantity))}</p>
        </li>
      })}
    </ul>
    <section className={'border border-line bg-sand/40 p-4 sm:p-6 ' + (compact ? 'mt-5' : '')}>
      <h2 className="text-3xl">Resumo</h2>
      <p className="mt-4 text-sm">{remaining ? 'Faltam ' + formatMoney(money(remaining)) + ' para o frete grátis.' : 'Sua sacola alcançou o frete grátis.'}</p>
      <progress className="mt-2 h-2 w-full accent-accent" max={threshold} value={Math.min(threshold, cart.subtotal.amountMinor)} aria-label="Progresso para frete grátis" />
      <dl className="mt-4 grid grid-cols-[1fr_auto] gap-2">
        <dt>Subtotal</dt><dd>{formatMoney(cart.subtotal)}</dd>
        {estimate && <><dt>Frete estimado</dt><dd>{estimate.price.amountMinor ? formatMoney(estimate.price) : 'Grátis'}</dd><dt className="font-semibold">Total estimado</dt><dd className="font-semibold">{formatMoney(money(cart.subtotal.amountMinor + estimate.price.amountMinor))}</dd></>}
      </dl>
      {!compact && <ShippingForm subtotal={cart.subtotal} onPostalCode={setPostcode} />}
      {compact ? <a href="/carrinho/" className="button mt-5 w-full">Ver sacola <ArrowRight size={17} /></a> :
        <button type="button" className="button mt-5 w-full" onClick={() => {
          const destination = checkoutHandoff.destination(cart)
          if (destination) window.location.assign(destination)
          else setNotice('A finalização da compra ainda não está disponível.')
        }}>Finalizar compra <ArrowRight size={17} /></button>}
      <p role="status" className="mt-2 text-sm">{!compact && notice}</p>
    </section>
  </div>
}
