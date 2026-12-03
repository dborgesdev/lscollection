import { useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { canBuy, formatMoney, matchingVariations, money, selectedVariation } from '../commerce.ts'
import { storeSettings } from '../services.ts'
import { useStore } from '../store.tsx'
import type { Product } from '../types.ts'
import { FavoriteButton, swatches } from './ProductCard.tsx'
import { ShippingForm } from './ShippingForm.tsx'

export function ProductDetails({ product }: { product: Product }) {
  const [selection, setSelection] = useState<Record<string, string>>({})
  const [quantity, setQuantity] = useState(1)
  const variation = selectedVariation(product, selection)
  const price = variation?.price ?? product.priceRange.min
  const sale = variation ?? product.variations.find(item => item.salePrice)
  const maximum = variation?.maxQuantity ?? 5
  const installments = storeSettings.get().installments
  const { add } = useStore()
  const complete = product.attributes.every(attribute => selection[attribute.id])
  const availability = !product.purchasable ? 'Esgotado' : !complete ? 'Selecione as opções da peça' : !variation ? 'Combinação indisponível' : !canBuy(variation) ? 'Variação esgotada' : variation.stockStatus === 'onbackorder' ? 'Disponível sob encomenda' : 'Em estoque'
  return <section className="min-w-0 border-t border-line pt-5 md:border-none md:pt-1">
    <p className="eyebrow">LS Collection</p><h1 className="mt-2 text-[clamp(2.55rem,5vw,4.7rem)] leading-[.98]">{product.name}</h1>
    <p className="mt-4 max-w-prose leading-relaxed text-muted">{product.description}</p>
    <div className="my-5 border-y border-line py-4" aria-live="polite">
      {sale?.salePrice && <s className="mr-2 text-muted">{formatMoney(sale.regularPrice)}</s>}
      <span className="text-xl font-semibold">{!variation && product.priceRange.min.amountMinor !== product.priceRange.max.amountMinor && 'A partir de '}{formatMoney(price)}</span>
      <p className="mt-1 text-sm">{installments}x de {formatMoney(money(Math.round(price.amountMinor / installments)))} sem juros</p>
    </div>
    {product.attributes.map(attribute => <fieldset key={attribute.id} className="mb-4">
      <legend className="mb-2 text-sm font-semibold">{attribute.name}{selection[attribute.id] && ' · ' + selection[attribute.id]}</legend>
      <div className="flex flex-wrap gap-2">{attribute.options.map(option => {
        const candidate = { ...selection, [attribute.id]: option }
        const exists = matchingVariations(product, candidate).length > 0
        const active = selection[attribute.id] === option
        return <button type="button" key={option} aria-pressed={active} aria-disabled={!exists} title={!exists ? 'Combinação indisponível' : undefined} className="flex min-h-11 min-w-11 items-center justify-center gap-2 border border-line px-2.5 text-sm aria-disabled:opacity-40 aria-pressed:border-ink aria-pressed:bg-sand" onClick={() => {
          if (!exists) return
          setSelection(active ? Object.fromEntries(Object.entries(selection).filter(([id]) => id !== attribute.id)) : candidate)
          setQuantity(1)
        }}>{attribute.id === 'cor' && swatches[option] && <span className="size-4 rounded-full border border-ink/30" style={{ background: swatches[option] }} />}{option}</button>
      })}</div>
    </fieldset>)}
    <p role="status" className="mb-3 text-sm text-muted">{availability}</p>
    <div className="flex flex-wrap items-end gap-2">
      <label className="filter-label">Quantidade<input className="w-[76px]" type="number" min={1} max={Math.max(1, maximum)} value={quantity} onChange={event => setQuantity(Math.max(1, Math.min(maximum, Math.trunc(Number(event.target.value)) || 1)))} /></label>
      <button type="button" className="button flex-1" disabled={!canBuy(variation)} onClick={() => add(product, selection, quantity)}><ShoppingBag size={18} /> Adicionar à sacola</button>
      <FavoriteButton className="border border-line" product={product} />
    </div>
    <ShippingForm subtotal={money(price.amountMinor * quantity)} />
  </section>
}
