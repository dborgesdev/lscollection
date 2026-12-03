import { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { catalog } from '../services.ts'
import type { Product } from '../types.ts'

export function CatalogFilters({ items, search, path, categoryPage }: { items: Product[]; search: string; path: string; categoryPage: boolean }) {
  const [open, setOpen] = useState(false)
  const params = new URLSearchParams(search)
  const attributes = new Map<string, { name: string; options: Set<string> }>()
  for (const product of items) for (const attribute of product.attributes) {
    const entry = attributes.get(attribute.id) ?? { name: attribute.name, options: new Set<string>() }
    attribute.options.forEach(option => entry.options.add(option))
    attributes.set(attribute.id, entry)
  }
  const fields = <>
    <label className="filter-label">Buscar<input name="q" type="search" defaultValue={params.get('q') ?? ''} placeholder="Nome da peça" /></label>
    {!categoryPage && <label className="filter-label">Categoria<select name="categoria" defaultValue={params.get('categoria') ?? ''}><option value="">Todas</option>{catalog.categories().map(category => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>}
    {[...attributes].map(([id, attribute]) => <label key={id} className="filter-label">{attribute.name}<select name={'a.' + id} defaultValue={params.get('a.' + id) ?? ''}><option value="">Todas as opções</option>{[...attribute.options].map(option => <option key={option}>{option}</option>)}</select></label>)}
    <div className="grid grid-cols-2 gap-2"><label className="filter-label">Mín. (R$)<input type="number" name="min" min="0" step="0.01" defaultValue={params.get('min') ?? ''} /></label><label className="filter-label">Máx. (R$)<input type="number" name="max" min="0" step="0.01" defaultValue={params.get('max') ?? ''} /></label></div>
    <label className="flex gap-2 text-sm"><input type="checkbox" name="disponivel" value="1" defaultChecked={params.has('disponivel')} />Somente disponíveis</label>
    <label className="filter-label">Ordenar por<select name="ordem" defaultValue={params.get('ordem') ?? ''}><option value="">Seleção da loja</option><option value="menor">Menor preço</option><option value="maior">Maior preço</option><option value="nome">Nome</option></select></label>
    <button type="submit" className="button">Aplicar filtros</button>
    <a className="text-center text-sm underline" href={path}>Limpar filtros</a>
  </>
  return <aside>
    <button type="button" onClick={() => setOpen(true)} className="button button-outline md:hidden"><SlidersHorizontal size={16} /> Filtros e ordenação</button>
    <form method="get" action={path} className="hidden gap-4 border-t border-line pt-4 md:grid">{fields}</form>
    {open && <dialog ref={dialog => { if (dialog && !dialog.open) dialog.showModal() }} onCancel={() => setOpen(false)} className="drawer">
      <div className="flex items-center justify-between"><h2 className="text-3xl">Filtros</h2><button type="button" className="icon-button" aria-label="Fechar filtros" onClick={() => setOpen(false)}>✕</button></div>
      <form method="get" action={path} className="mt-5 grid gap-4">{fields}</form>
    </dialog>}
  </aside>
}
