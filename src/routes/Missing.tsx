import { ArrowRight } from 'lucide-react'

export function Missing() {
  return <section className="shell py-20 text-center"><h1 className="text-[clamp(2.5rem,6vw,5rem)] leading-none">Página não encontrada</h1><a className="button mt-6" href="/loja/">Voltar à loja <ArrowRight size={17} /></a></section>
}
