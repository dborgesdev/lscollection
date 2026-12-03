import { Breadcrumb } from '../components/Breadcrumb.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { ProductDetails } from '../components/ProductDetails.tsx'
import { ProductGallery } from '../components/ProductGallery.tsx'
import { catalog } from '../services.ts'
import type { Product } from '../types.ts'

export function ProductPage({ product }: { product: Product }) {
  const category = catalog.categories().find(item => item.id === product.categoryIds[0])
  const related = catalog.list().filter(item => item.id !== product.id).sort((a, b) =>
    Number(b.collectionIds.some(id => product.collectionIds.includes(id))) - Number(a.collectionIds.some(id => product.collectionIds.includes(id))),
  ).slice(0, 4)
  return <>
    <Breadcrumb current={product.name} trail={[{ title: 'Roupas', href: '/loja/' }, ...(category ? [{ title: category.name, href: '/categoria/' + category.slug + '/' }] : [])]} />
    <div className="shell grid gap-7 pb-12 md:grid-cols-[1.15fr_1fr] lg:gap-12"><ProductGallery images={product.images} /><ProductDetails product={product} /></div>
    <section className="shell border-t border-line py-10"><h2 className="mb-5 text-3xl md:text-4xl">Você também pode gostar</h2><div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">{related.map(item => <ProductCard key={item.id} product={item} />)}</div></section>
  </>
}
