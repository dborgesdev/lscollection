import { ArrowRight } from 'lucide-react'
import { catalog } from '../services.ts'
import { ProductCard } from './ProductCard.tsx'

export function Featured() {
  return <section className="shell pb-12 lg:pb-17">
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div><p className="eyebrow">Peças em destaque</p><h2 className="mt-2 text-[clamp(2rem,4vw,3.35rem)] leading-none">Escolhas especiais para você.</h2></div>
      <a className="inline-flex items-center gap-2 py-2 text-xs font-semibold uppercase tracking-widest" href="/loja/">Ver todos <ArrowRight size={16} /></a>
    </div>
    <div className="grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-5">
      {catalog.list().filter(product => product.featured).map(product => <ProductCard key={product.id} product={product} />)}
    </div>
  </section>
}
