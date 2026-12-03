import { money } from './commerce.ts'
import type { Category, Collection, Image, Product, StoreSettings, Variation } from './types.ts'

export const settings: StoreSettings = {
  contact: { phone: '(19) 99999-9999', tel: '+5519999999999', whatsapp: '5519999999999', message: 'Olá! Gostaria de saber mais sobre a LS Collection.' },
  shippingPromotion: { threshold: money(39900) },
  installments: 6,
  homeContent: {
    slogan: 'A elegância de ser você.',
    introduction: 'Moda feminina que valoriza sua essência em cada momento.',
    story: 'A LS Collection reúne peças que traduzem elegância, autenticidade e confiança. Uma seleção de moda feminina para valorizar seu estilo em diferentes momentos.',
  },
  navigation: [
    { label: 'Início', href: '/' },
    { label: 'Coleções', href: '/#colecoes' },
    { label: 'Roupas', href: '/loja/' },
    { label: 'Sobre nós', href: '/sobre/' },
    { label: 'Contato', href: '/contato/' },
  ],
}
export const whatsappUrl = 'https://wa.me/' + settings.contact.whatsapp + '?text=' + encodeURIComponent(settings.contact.message)
export const photo = (id: string, alt = '', width = 900, height = 1200): Image => ({
  id, url: '/photos/' + id + '.webp', alt, width, height,
})
export const collections: Collection[] = [
  { id: 'essencial', slug: 'ls-essencial', name: 'LS Essencial', description: 'Alfaiataria e atemporais', image: photo('essencial') },
  { id: 'casual', slug: 'ls-casual-chic', name: 'LS Casual Chic', description: 'Leveza e sofisticação', image: photo('casual') },
  { id: 'exclusive', slug: 'ls-exclusive', name: 'LS Exclusive', description: 'Momentos especiais', image: photo('exclusive') },
  { id: 'signature', slug: 'ls-signature', name: 'LS Signature', description: 'Seleção da Luciene', image: photo('signature') },
]
export const categories: Category[] = [
  ['blazers', 'Blazers'], ['camisas', 'Camisas'], ['calcas', 'Calças'], ['vestidos', 'Vestidos'],
  ['conjuntos', 'Conjuntos'], ['saias', 'Saias'], ['coletes', 'Coletes'],
].map(([slug, name]) => ({ id: slug, slug, name, description: 'Explore ' + name.toLowerCase() + ' na seleção da LS Collection.' }))

interface Sample {
  id: string; slug: string; name: string; category: string; collection: string; price: number
  description: string; colors: string[]; simple?: boolean; sale?: number; soldOut?: boolean
}
const samples: Sample[] = [
  { id: 'blazer', slug: 'blazer-alfaiataria-premium', name: 'Blazer Alfaiataria Premium', category: 'blazers', collection: 'essencial', price: 28990, colors: ['Preto', 'Bege'], description: 'Linhas precisas e presença na medida certa. Use com a calça de alfaiataria ou sobre uma peça leve.' },
  { id: 'camisa', slug: 'camisa-classica-elegance', name: 'Camisa Clássica Elegance', category: 'camisas', collection: 'casual', price: 21990, colors: ['Off-white', 'Bege'], description: 'Gola clássica e caimento leve para composições que vão do dia a dia a ocasiões especiais.' },
  { id: 'calca', slug: 'calca-alfaiataria-wide-leg', name: 'Calça Alfaiataria Wide Leg', category: 'calcas', collection: 'essencial', price: 24990, colors: ['Bege', 'Preto'], description: 'A cintura marcada e a perna ampla criam uma silhueta fluida, com pregas que deixam o movimento à mostra.' },
  { id: 'vestido', slug: 'vestido-midi-elegance', name: 'Vestido Midi Elegance', category: 'vestidos', collection: 'exclusive', price: 32990, colors: ['Preto', 'Marrom'], description: 'O comprimento midi e a fenda lateral equilibram a estrutura do vestido com liberdade de movimento.' },
  { id: 'tricot', slug: 'conjunto-tricot-premium', name: 'Conjunto Tricot Premium', category: 'conjuntos', collection: 'signature', price: 25990, colors: ['Bege', 'Off-white'], description: 'Duas peças em tom neutro para vestir juntas ou combinar com suas escolhas favoritas.' },
  { id: 'saia', slug: 'saia-midi-aurora', name: 'Saia Midi Aurora', category: 'saias', collection: 'casual', price: 20990, sale: 17990, colors: ['Marrom'], description: 'Forma fluida e comprimento midi. A saia acompanha o movimento da caminhada e combina com camisas, tops e blazers.' },
  { id: 'colete', slug: 'colete-alfaiataria-lina', name: 'Colete Alfaiataria Lina', category: 'coletes', collection: 'signature', price: 19990, simple: true, colors: ['Bege'], description: 'Decote em V e fechamento frontal por botões. Funciona sozinho ou sobreposto a uma camisa.' },
  { id: 'festa', slug: 'vestido-midi-noite', name: 'Vestido Midi Noite', category: 'vestidos', collection: 'exclusive', price: 35990, soldOut: true, colors: ['Marrom'], description: 'Ombro assimétrico e linhas alongadas em um tom profundo para momentos especiais.' },
]
export const products: Product[] = samples.map((item, index) => {
  const sizes = ['P', 'M', 'G', 'GG']
  const variants: Variation[] = item.colors.flatMap((color, colorIndex) =>
    (item.simple ? [''] : sizes.slice(0, colorIndex ? 3 : 4)).map((size, sizeIndex) => {
      const price = item.price + (item.id === 'blazer' && colorIndex ? 1000 : 0)
      const soldOut = item.soldOut || (item.id === 'blazer' && colorIndex === 0 && size === 'GG')
      return {
        id: item.id + '-' + colorIndex + '-' + sizeIndex,
        attributes: item.simple ? {} : { cor: color, tamanho: size } as Record<string, string>,
        price: money(item.sale ?? price), regularPrice: money(price), salePrice: item.sale ? money(item.sale) : undefined,
        stockStatus: soldOut ? 'outofstock' : 'instock', purchasable: !soldOut, maxQuantity: soldOut ? 0 : 5,
      }
    }))
  const prices = variants.map(variation => variation.price.amountMinor)
  return {
    id: item.id, slug: item.slug, name: item.name, description: item.description, shortDescription: item.description,
    images: [photo(item.id + '-1', item.name + ', vista frontal'), photo(item.id + '-2', item.name + ', vista lateral')],
    categoryIds: [item.category], collectionIds: [item.collection],
    attributes: item.simple ? [] : [{ id: 'cor', slug: 'cor', name: 'Cor', options: item.colors }, { id: 'tamanho', slug: 'tamanho', name: 'Tamanho', options: sizes }],
    variations: variants, priceRange: { min: money(Math.min(...prices)), max: money(Math.max(...prices)) },
    stockStatus: item.soldOut ? 'outofstock' : 'instock', purchasable: !item.soldOut, featured: index < 5,
  }
})
