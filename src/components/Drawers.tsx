import { useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'
import { storeSettings } from '../services.ts'
import { useStore } from '../store.tsx'
import { CartContent } from './CartContent.tsx'

export function Drawers() {
  const { drawer, setDrawer } = useStore()
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!drawer || !dialog) return
    const trigger = document.activeElement
    dialog.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = previous
      if (trigger instanceof HTMLElement) trigger.focus()
    }
  }, [drawer])
  if (!drawer) return null
  const title = drawer === 'cart' ? 'Sua sacola' : drawer === 'search' ? 'Buscar peças' : 'Menu'
  return <dialog ref={ref} className="drawer" aria-labelledby="drawer-title" onCancel={event => { event.preventDefault(); setDrawer(null) }} onClick={event => {
    if (event.target === event.currentTarget) {
      const bounds = event.currentTarget.getBoundingClientRect()
      if (event.clientX < bounds.left || event.clientX > bounds.right) setDrawer(null)
    }
  }}>
    <div className="mb-6 flex items-center justify-between gap-3"><h2 id="drawer-title" className="text-3xl">{title}</h2><button className="icon-button" aria-label="Fechar painel" onClick={() => setDrawer(null)}><X /></button></div>
    {drawer === 'cart' && <CartContent compact />}
    {drawer === 'search' && <form action="/loja/" method="get" className="grid gap-3"><label className="filter-label">O que você procura?<input name="q" type="search" required placeholder="Ex.: blazer" autoFocus /></label><button className="button" type="submit"><Search size={17} /> Buscar</button></form>}
    {drawer === 'menu' && <nav aria-label="Navegação móvel"><ul className="divide-y divide-line border-y border-line">
      {[...storeSettings.get().navigation, { label: 'Favoritos', href: '/favoritos/' }, { label: 'Sacola', href: '/carrinho/' }].map(item => <li key={item.href}><a href={item.href} onClick={() => setDrawer(null)} className="block py-4 text-lg">{item.label}</a></li>)}
    </ul></nav>}
  </dialog>
}
