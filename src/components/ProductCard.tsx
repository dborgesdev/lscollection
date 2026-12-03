import { Heart, ShoppingBag } from 'lucide-react'
import { formatMoney, money, productUrl } from '../commerce.ts'
import { storeSettings } from '../services.ts'
import { useStore } from '../store.tsx'
import type { Product } from '../types.ts'
import { Photo } from './Photo.tsx'

export const swatches: Record<string, string> = { Preto: '#211c18', Bege: '#c3a687', 'Off-white': '#efe6d8', Marrom: '#604032' }

export function FavoriteButton({ product, className = '' }: { product: Product; className?: string }) {
  const { favorites, toggleFavorite } = useStore()
  const active = favorites.some(item => item.id === product.id)
  return <button type="button" className={'icon-button favorite ' + className} aria-pressed={active}
    aria-label={(active ? 'Remover dos favoritos: ' : 'Favoritar: ') + product.name} onClick={() => toggleFavorite(product.id)}><Heart size={19} fill={active ? 'currentColor' : 'none'} /></button>
}
export function ProductCard({ product }: { product: Product }) {
  const installments = storeSettings.get().installments
  const variation = product.variations.find(item => item.salePrice)
  return <article className="relative min-w-0">
    <a href={productUrl(product) + '/'} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-sand">
        <Photo image={product.images[0]} className="h-full w-full object-cover" />
        <Photo image={{ ...product.images[1], alt: '' }} className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-200 [@media(hover:hover)]:group-hover:opacity-100" />
        {product.stockStatus === 'outofstock' && <span className="absolute bottom-2 left-2 bg-cream px-2 py-1 text-xs">Esgotado</span>}
      </div>
      <h3 className="mt-2 font-ui text-sm font-medium">{product.name}</h3>
    </a>
    <FavoriteButton product={product} className="absolute right-1 top-1 rounded-full bg-cream/95" />
    <div className="mt-1 flex flex-wrap items-baseline gap-x-2 text-sm font-semibold">
      {variation?.salePrice && <s className="font-normal text-muted">{formatMoney(variation.regularPrice)}</s>}
      <span>{product.priceRange.min.amountMinor !== product.priceRange.max.amountMinor && 'A partir de '}{formatMoney(product.priceRange.min)}</span>
    </div>
    <p className="text-xs text-muted">{installments}x de {formatMoney(money(Math.round(product.priceRange.min.amountMinor / installments)))}</p>
    <div className="mt-1 flex min-h-10 items-center justify-between">
      <div className="flex flex-wrap gap-1">{product.attributes.find(attribute => attribute.id === 'cor')?.options.map(color => <span key={color} title={color} className="size-3 rounded-sm border border-ink/30" style={{ background: swatches[color] }} />)}</div>
      <a className="icon-button bg-accent text-white" href={productUrl(product) + '/'} aria-label={'Ver opções de ' + product.name}><ShoppingBag size={16} /></a>
    </div>
  </article>
}
