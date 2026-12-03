import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { cartService, catalog } from './services.ts'
import type { CartLine, Product } from './types.ts'

type Drawer = 'menu' | 'search' | 'cart' | null
function useStoredList<T>(key: string) {
  const [list, setList] = useState<T[]>([])
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    const read = () => {
      try {
        const stored: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
        setList(Array.isArray(stored) ? stored : [])
      } catch { setList([]) }
    }
    read()
    setLoaded(true)
    const sync = (event: StorageEvent) => { if (event.key === key || event.key === null) read() }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [key])
  useEffect(() => {
    if (loaded) try { localStorage.setItem(key, JSON.stringify(list)) } catch { /* Storage may be disabled. */ }
  }, [key, list, loaded])
  return [list, setList] as const
}
function useStoreState() {
  const [lines, setLines] = useStoredList<CartLine>('ls-cart-v1')
  const [favorites, setFavorites] = useStoredList<string>('ls-favorites-v1')
  const [drawer, setDrawer] = useState<Drawer>(null)
  const [notice, setNotice] = useState('')
  const cart = cartService.read(lines)
  const favoriteProducts = catalog.list().filter(product => favorites.includes(product.id))
  return {
    cart, favorites: favoriteProducts, drawer, setDrawer, notice, setNotice,
    toggleFavorite: (id: string) => setFavorites(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id]),
    add: (product: Product, selection: Record<string, string>, quantity: number) => {
      setLines(current => cartService.add(cartService.read(current).lines, product, selection, quantity))
      setDrawer('cart')
    },
    update: (key: string, quantity: number) => setLines(current => cartService.update(cartService.read(current).lines, key, quantity)),
  }
}
const StoreContext = createContext<ReturnType<typeof useStoreState> | null>(null)
export function StoreProvider({ children }: { children: ReactNode }) {
  return <StoreContext.Provider value={useStoreState()}>{children}</StoreContext.Provider>
}
export function useStore() {
  const store = useContext(StoreContext)
  if (!store) throw new Error('StoreProvider ausente')
  return store
}
