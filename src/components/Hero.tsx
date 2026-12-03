import { ArrowRight } from 'lucide-react'
import { storeSettings } from '../services.ts'

export function Hero() {
  const { introduction } = storeSettings.get().homeContent
  return <section className="hero relative isolate flex min-h-[min(145vw,650px)] items-end overflow-hidden bg-espresso text-cream sm:min-h-[530px] sm:items-center lg:min-h-[clamp(530px,41vw,650px)]">
    <picture className="absolute inset-0 -z-20">
      <source media="(max-width: 639px)" srcSet="/photos/hero-mobile.webp" />
      <img className="hero-image h-full w-full object-cover object-[64%_top]" src="/photos/hero.webp"
        srcSet="/photos/hero-960.webp 960w, /photos/hero.webp 1600w" sizes="100vw" alt="" width="1600" height="700" fetchPriority="high" />
    </picture>
    <div className="hero-shade absolute inset-0 -z-10" />
    <div className="shell pb-11 pt-24 sm:py-20">
      <p className="eyebrow hero-copy text-[#eed5af]">Nova coleção</p>
      <h1 className="hero-copy mt-4 text-[clamp(2.75rem,7.4vw,6.2rem)] leading-[.94]">A elegância <em className="block">de ser você.</em></h1>
      <p className="hero-copy mt-5 max-w-[29ch] text-sm tracking-[.12em] uppercase sm:text-base">{introduction}</p>
      <a href="/loja/" className="button button-gold hero-copy mt-7">Conheça a coleção <ArrowRight size={17} /></a>
    </div>
  </section>
}
