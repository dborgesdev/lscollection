import { ArrowRight } from 'lucide-react'
import { storeSettings } from '../services.ts'
import { photo } from '../fixtures.ts'
import { Photo } from './Photo.tsx'

export function Story({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2'
  return <section className="grid min-h-[400px] bg-ink text-cream md:grid-cols-[.85fr_1.15fr]">
    <div className="relative isolate grid min-h-48 place-items-center overflow-hidden md:min-h-full">
      <Photo image={{ ...photo('texture', '', 1200, 660), sizes: '(max-width: 767px) 100vw, 45vw' }} className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/30" />
      <img src="/brand/ls-collection.png" width="888" height="618" className="w-[38%] max-w-[280px]" alt="LS Collection by Luciene Souza" loading="lazy" />
    </div>
    <div className="relative isolate flex items-center overflow-hidden px-[7%] py-14 lg:py-20">
      <Photo image={photo('story')} className="absolute right-0 top-0 -z-20 h-full w-[60%] object-cover object-center" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/95 to-ink/30" />
      <div className="max-w-[29rem]">
        <p className="eyebrow text-[#e3c39d]">Nossa história</p>
        <Heading className="mt-3 text-[clamp(2.5rem,4vw,3.9rem)] leading-[.98]">Mais que moda,<br /> uma essência.</Heading>
        <p className="mt-5 max-w-[38ch] leading-relaxed text-cream/90">{storeSettings.get().homeContent.story}</p>
        <a href={standalone ? '/loja/' : '/sobre/'} className="button button-gold mt-6">{standalone ? 'Conheça a coleção' : 'Conheça nossa história'} <ArrowRight size={17} /></a>
      </div>
    </div>
  </section>
}
