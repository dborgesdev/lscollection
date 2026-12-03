import type { Money, Product, Variation } from './types.ts'

export const money = (amountMinor: number): Money => ({ amountMinor, currency: 'BRL', minorUnit: 2 })
const formatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
export const formatMoney = (value: Money) => formatter.format(value.amountMinor / 100)
export const productUrl = (product: Product) => '/produto/' + product.slug
export function matchingVariations(product: Product, selection: Record<string, string>): Variation[] {
  return product.variations.filter(variation => Object.entries(selection).every(([id, value]) =>
    variation.attributes[id] === value || variation.attributes[id] === ''))
}
export function selectedVariation(product: Product, selection: Record<string, string>) {
  if (product.attributes.some(attribute => !selection[attribute.id])) return undefined
  return matchingVariations(product, selection).sort((a, b) =>
    Object.values(a.attributes).filter(value => !value).length -
    Object.values(b.attributes).filter(value => !value).length)[0]
}
export const canBuy = (variation?: Variation) => !!variation?.purchasable &&
  variation.stockStatus !== 'outofstock' && (variation.maxQuantity ?? 1) > 0
export const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
