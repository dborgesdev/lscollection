import type { ReactNode } from 'react'

export function Breadcrumb({ trail, current }: { trail?: { title: string; href: string }[]; current: ReactNode }) {
  return <nav aria-label="Caminho de navegação" className="shell py-5 text-sm text-muted">
    <ol className="flex flex-wrap items-center gap-2"><li><a href="/">Início</a></li>
      {trail?.map(item => <li key={item.href}><span aria-hidden="true" className="mr-2">›</span><a href={item.href}>{item.title}</a></li>)}
      <li aria-current="page"><span aria-hidden="true" className="mr-2">›</span>{current}</li>
    </ol>
  </nav>
}
