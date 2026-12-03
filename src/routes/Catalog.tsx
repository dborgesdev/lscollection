import { catalog, filteredProducts } from '../services.ts'
import type { Route } from '../routing.ts'
import { routeHref } from '../routing.ts'
import { ProductCard } from '../components/ProductCard.tsx'
import { Breadcrumb } from '../components/Breadcrumb.tsx'
import { CatalogFilters } from '../components/CatalogFilters.tsx'
import { CatalogIntro } from '../components/CatalogIntro.tsx'

export function Catalog({ route, search }: { route: Extract<Route, { kind: 'catalog' }>; search: string }) {
  const entry = 'entry' in route ? route.entry : undefined
  const group = 'group' in route ? route.group : undefined
  const items = catalog.list().filter(product => !entry || (group === 'categoria' ? product.categoryIds : product.collectionIds).includes(entry.id))
  const params = new URLSearchParams(search)
  const visible = filteredProducts(items, params)
  const query = params.get('q')?.trim()
  const title = query ? 'Busca por “' + query + '”' : route.title
  const href = routeHref(route.path)
  return <>
    <Breadcrumb current={route.title} trail={entry ? [{ title: 'Roupas', href: '/loja/' }] : undefined} />
    <CatalogIntro title={title} description={route.description} image={group === 'colecao' ? entry?.image : undefined} />
    <section className="shell grid gap-6 py-8 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8 lg:py-11">
      <CatalogFilters items={items} search={search} path={href} categoryPage={group === 'categoria'} />
      <div className="min-w-0">
        <nav className="mb-5 flex flex-wrap gap-x-4 gap-y-2 border-b border-line pb-4 text-sm" aria-label="Categorias">
          <a href="/loja/" aria-current={!entry ? 'page' : undefined}>Todas</a>
          {catalog.categories().map(category => <a key={category.id} href={'/categoria/' + category.slug + '/'} aria-current={group === 'categoria' && entry?.id === category.id ? 'page' : undefined}>{category.name}</a>)}
        </nav>
        <h2 className="mb-4 font-ui text-sm text-muted">{visible.length} {visible.length === 1 ? 'peça' : 'peças'}</h2>
        {visible.length ? <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3 xl:grid-cols-4">{visible.map(product => <ProductCard key={product.id} product={product} />)}</div> :
          <div className="border border-line px-5 py-12 text-center"><h2 className="text-3xl">Nenhuma peça encontrada</h2><a href={href} className="button button-outline mt-5">Limpar filtros</a></div>}
      </div>
    </section>
  </>
}
