import { canBuy, money, normalize, selectedVariation } from './commerce.ts'
import { categories, collections, products, settings } from './fixtures.ts'
import type { Cart, CartLine, Category, Collection, Money, Product, ShippingQuote, StoreSettings } from './types.ts'

export interface CatalogService {
  list(): Product[]
  categories(): Category[]
  collections(): Collection[]
  bySlug(slug: string): Product | undefined
}
export interface SettingsService { get(): StoreSettings }
export interface ShippingService { quote(postcode: string, subtotal: Money): ShippingQuote | undefined }
export interface CartService {
  read(lines: CartLine[]): Cart
  add(lines: CartLine[], product: Product, selection: Record<string, string>, quantity: number): CartLine[]
  update(lines: CartLine[], key: string, quantity: number): CartLine[]
}
export interface CheckoutHandoff { destination(cart: Cart): string | undefined }

export const catalog: CatalogService = {
  list: () => products, categories: () => categories, collections: () => collections,
  bySlug: slug => products.find(product => product.slug === slug),
}
export const storeSettings: SettingsService = { get: () => settings }
export const checkoutHandoff: CheckoutHandoff = { destination: () => storeSettings.get().checkoutUrl }
export const shipping: ShippingService = {
  quote(postcode, subtotal) {
    const digits = postcode.replace(/-/g, '')
    if (!/^[0-9]{8}$/.test(digits) || digits === '00000000') return undefined
    const rate = digits[0] === '0' || digits[0] === '1' ? 1590 : 2190 + Number(digits[0]) * 120
    return { id: 'standard', label: 'Entrega padrão', price: money(subtotal.amountMinor >= settings.shippingPromotion.threshold.amountMinor ? 0 : rate) }
  },
}

function reconcile(line: CartLine): CartLine[] {
  if (!line || !line.attributes || typeof line.attributes !== 'object') return []
  const product = products.find(candidate => candidate.id === line.productId)
  const variation = product && selectedVariation(product, line.attributes)
  if (!variation || !canBuy(variation) || variation.id !== line.variationId || !Number.isInteger(line.quantity) || line.quantity < 1) return []
  return [{ ...line, unitPrice: variation.price, quantity: Math.min(line.quantity, variation.maxQuantity ?? 99) }]
}
export const cartService: CartService = {
  read(lines) {
    const validLines = lines.flatMap(reconcile)
    const subtotal = money(validLines.reduce((total, line) => total + line.quantity * line.unitPrice.amountMinor, 0))
    return { lines: validLines, subtotal, total: subtotal }
  },
  add(lines, product, selection, quantity) {
    const variation = selectedVariation(product, selection)
    if (!variation || !canBuy(variation) || !Number.isInteger(quantity) || quantity < 1) return lines
    const key = JSON.stringify([variation.id, Object.entries(selection).sort()])
    const existing = lines.find(line => line.key === key)
    const line = { key, productId: product.id, variationId: variation.id, attributes: selection, quantity: quantity + (existing?.quantity ?? 0), unitPrice: variation.price }
    return [...lines.filter(item => item.key !== key), ...reconcile(line)]
  },
  update(lines, key, quantity) {
    return lines.flatMap(line => line.key === key ? reconcile({ ...line, quantity }) : [line])
  },
}
export function filteredProducts(items: Product[], params: URLSearchParams) {
  const query = normalize(params.get('q')?.trim() ?? '')
  const max = Number(params.get('max')) * 100
  const min = Number(params.get('min')) * 100
  const attributeFilters = [...params].filter(([key, value]) => key.startsWith('a.') && value)
  const result = items.filter(product =>
    (!query || normalize(product.name + ' ' + product.description).includes(query)) &&
    (!params.get('categoria') || product.categoryIds.includes(params.get('categoria') ?? '')) &&
    product.variations.some(variation =>
      (!min || variation.price.amountMinor >= min) &&
      (!max || variation.price.amountMinor <= max) &&
      (!params.has('disponivel') || canBuy(variation)) &&
      attributeFilters.every(([key, value]) => {
        const attribute = key.slice(2)
        return variation.attributes[attribute] === value ||
          (variation.attributes[attribute] === '' && product.attributes.some(entry => entry.id === attribute && entry.options.includes(value)))
      }),
    ),
  )
  const sort = params.get('ordem')
  if (sort === 'menor') result.sort((a, b) => a.priceRange.min.amountMinor - b.priceRange.min.amountMinor)
  if (sort === 'maior') result.sort((a, b) => b.priceRange.max.amountMinor - a.priceRange.max.amountMinor)
  if (sort === 'nome') result.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
  return result
}
