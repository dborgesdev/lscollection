import { ArrowRight } from 'lucide-react'
import { catalog } from '../services.ts'
import { Photo } from './Photo.tsx'

export function CollectionShowcase() {
  return <section id="colecoes" className="shell scroll-mt-24 py-12 lg:py-17">
    <div className="mb-7 text-center lg:mb-10">
      <p className="eyebrow">Nossas coleções</p>
      <h2 className="mt-2 text-[clamp(2rem,4vw,3.4rem)] leading-[1.08]">Estilo para cada momento da sua vida.</h2>
      <div className="mx-auto mt-4 h-px w-14 bg-accent" />
    </div>
    <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4">
      {catalog.collections().map(collection => <a key={collection.id} href={'/colecao/' + collection.slug + '/'} className="group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden bg-espresso px-2 pb-3 text-center text-white sm:px-5 sm:pb-6">
        <Photo image={collection.image} className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        <h3 className="font-ui text-[clamp(.72rem,1.65vw,1.15rem)] font-medium uppercase tracking-[.12em]">{collection.name}</h3>
        <p className="mt-0.5 text-xs sm:text-sm">{collection.description}</p>
        <span className="mx-auto mt-2 inline-flex items-center gap-1.5 border border-white/65 px-2 py-1.5 text-[10px] tracking-wider uppercase sm:mt-4 sm:px-4">Ver coleção <ArrowRight size={13} /></span>
      </a>)}
    </div>
  </section>
}
