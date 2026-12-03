export interface Money { amountMinor: number; currency: 'BRL'; minorUnit: 2 }
export interface Image { id: string; url: string; alt: string; width: number; height: number; sizes?: string }
export interface Attribute { id: string; name: string; slug: string; options: string[] }
export type StockStatus = 'instock' | 'outofstock' | 'onbackorder'
export interface Variation {
  id: string
  attributes: Record<string, string>
  price: Money
  regularPrice: Money
  salePrice?: Money
  image?: Image
  stockStatus: StockStatus
  purchasable: boolean
  maxQuantity?: number
}
export interface Product {
  id: string
  slug: string
  name: string
  description: string
  shortDescription: string
  images: Image[]
  categoryIds: string[]
  collectionIds: string[]
  attributes: Attribute[]
  variations: Variation[]
  priceRange: { min: Money; max: Money }
  stockStatus: StockStatus
  purchasable: boolean
  featured: boolean
}
export interface Category { id: string; slug: string; name: string; description: string; image?: Image; parentId?: string }
export interface Collection extends Category { image: Image }
export interface CartLine { key: string; productId: string; variationId: string; attributes: Record<string, string>; quantity: number; unitPrice: Money }
export interface ShippingQuote { id: string; label: string; price: Money }
export interface Cart { lines: CartLine[]; subtotal: Money; shipping?: ShippingQuote; total: Money }
export interface StoreSettings {
  contact: { phone: string; tel: string; whatsapp: string; message: string }
  shippingPromotion: { threshold: Money }
  installments: number
  homeContent: { slogan: string; introduction: string; story: string }
  navigation: { label: string; href: string }[]
  checkoutUrl?: string
}
