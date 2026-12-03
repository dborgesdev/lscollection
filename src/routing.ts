import { catalog } from './services.ts'

export function resolveRoute(url: string) {
  const parsed = new URL(url, 'https://local.invalid')
  const path = parsed.pathname.replace(/\/+$/, '') || '/'
  if (path === '/') return { kind: 'home' as const, path, title: 'LS Collection | Moda feminina', description: 'A elegância de ser você. Descubra as coleções e a seleção de moda feminina da LS Collection by Luciene Souza.' }
  if (path === '/loja') return { kind: 'catalog' as const, path, title: 'Loja de moda feminina', description: 'Explore o catálogo de moda feminina da LS Collection.', private: !!parsed.search }
  const [group, slug, ...rest] = path.slice(1).split('/')
  if (slug && rest.length === 0) {
    if (group === 'produto') {
      const product = catalog.bySlug(slug)
      if (product) return { kind: 'product' as const, path, title: product.name, description: product.shortDescription, product }
    }
    if (group === 'categoria' || group === 'colecao') {
      const entries = group === 'categoria' ? catalog.categories() : catalog.collections()
      const entry = entries.find(item => item.slug === slug)
      if (entry) return { kind: 'catalog' as const, path, title: entry.name, description: entry.description, entry, group, private: !!parsed.search }
    }
  }
  if (path === '/sobre') return { kind: 'about' as const, path, title: 'Sobre nós', description: 'Conheça a LS Collection by Luciene Souza e a seleção que traduz elegância e autenticidade.' }
  if (path === '/contato') return { kind: 'contact' as const, path, title: 'Contato', description: 'Fale com a LS Collection por telefone ou WhatsApp.' }
  if (path === '/favoritos') return { kind: 'favorites' as const, path, title: 'Favoritos', description: 'Veja suas peças favoritas.', private: true }
  if (path === '/carrinho') return { kind: 'cart' as const, path, title: 'Sua sacola', description: 'Revise as peças selecionadas e calcule a entrega.', private: true }
  return { kind: 'missing' as const, path, title: 'Página não encontrada', description: 'Explore a loja para encontrar sua próxima escolha.', private: true }
}
export type Route = ReturnType<typeof resolveRoute>
export const routeHref = (path: string) => path === '/' ? '/' : path.replace(/\/$/, '') + '/'
export const pagePaths = [
  '/', '/loja', '/sobre', '/contato', '/favoritos', '/carrinho',
  ...catalog.list().map(product => '/produto/' + product.slug),
  ...catalog.categories().map(category => '/categoria/' + category.slug),
  ...catalog.collections().map(collection => '/colecao/' + collection.slug),
]
