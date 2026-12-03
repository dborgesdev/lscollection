import { Heart, Menu, Search, ShoppingBag } from 'lucide-react'
import { formatMoney } from '../commerce.ts'
import { storeSettings } from '../services.ts'
import { useStore } from '../store.tsx'
import { whatsappUrl } from '../fixtures.ts'
import { WhatsApp } from './WhatsApp.tsx'

export function Header({ path }: { path: string }) {
  const { cart, favorites, setDrawer } = useStore()
  const settings = storeSettings.get()
  const quantity = cart.lines.reduce((total, line) => total + line.quantity, 0)
  return <>
    <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
    <div role="region" aria-label="Condições da loja" className="bg-ink text-cream">
      <div className="shell flex min-h-9 items-center justify-center gap-8 text-center text-xs tracking-wide md:justify-between">
        <span>Frete grátis em compras acima de {formatMoney(settings.shippingPromotion.threshold)}</span>
        <div className="hidden items-center gap-7 md:flex"><span>Parcele em até {settings.installments}x sem juros</span><a href={whatsappUrl}>Atendimento ↗</a></div>
      </div>
    </div>
    <header className="sticky top-0 z-20 border-b border-line bg-cream/95 backdrop-blur">
      <div className="shell grid h-[68px] grid-cols-[1fr_auto_1fr] items-center md:h-[78px]">
        <div className="flex justify-self-start md:hidden">
          <button className="icon-button" onClick={() => setDrawer('menu')} aria-label="Abrir menu"><Menu size={22} /></button>
          <WhatsApp className="block" />
        </div>
        <a href="/" className="md:col-start-1 md:row-start-1 md:justify-self-start" aria-label="LS Collection, início"><img src="/brand/wordmark.webp" width="144" height="100" className="h-[54px] w-auto md:h-[64px]" alt="LS Collection by Luciene Souza" /></a>
        <nav aria-label="Navegação principal" className="hidden items-center gap-5 text-xs font-medium uppercase tracking-[.12em] md:flex lg:gap-8">
          {settings.navigation.map(link => <a key={link.href} href={link.href} aria-current={link.href === path || link.href === path + '/' ? 'page' : undefined}>{link.label}</a>)}
        </nav>
        <div className="flex items-center justify-self-end">
          <button className="icon-button" aria-label="Abrir busca" onClick={() => setDrawer('search')}><Search size={20} /></button>
          <a className="icon-button hidden md:inline-flex" href="/favoritos/" aria-label={'Favoritos (' + favorites.length + ')'}><Heart size={20} /></a>
          <a className="icon-button relative" href="/carrinho/" aria-label={'Sacola (' + quantity + ')'} onClick={event => { if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) { event.preventDefault(); setDrawer('cart') } }}>
            <ShoppingBag size={20} />{quantity > 0 && <span className="absolute right-0 top-0 grid min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] text-white">{quantity}</span>}
          </a>
          <WhatsApp className="hidden md:block" />
        </div>
      </div>
    </header>
  </>
}
