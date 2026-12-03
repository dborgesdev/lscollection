import { ArrowRight } from 'lucide-react'
import { Breadcrumb } from '../components/Breadcrumb.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { useStore } from '../store.tsx'

export function Favorites() {
  const { favorites } = useStore()
  return <><Breadcrumb current="Favoritos" /><section className="shell pb-12"><h1 className="mb-7 text-5xl">Favoritos</h1>
    {favorites.length ? <><h2 className="sr-only">Peças favoritas</h2><div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 lg:grid-cols-5">{favorites.map(product => <ProductCard key={product.id} product={product} />)}</div></> :
      <><p>Suas peças favoritas aparecem aqui.</p><a href="/loja/" className="button mt-5">Explorar a loja <ArrowRight size={17} /></a></>}
  </section></>
}
