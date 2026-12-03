import { storeSettings } from '../services.ts'
import { whatsappUrl } from '../fixtures.ts'

export function Footer() {
  const { contact, navigation, homeContent } = storeSettings.get()
  return <footer className="border-t border-line bg-sand/50">
    <div className="shell grid gap-8 py-10 sm:grid-cols-3 lg:py-13">
      <div><a href="/"><img src="/brand/wordmark.webp" alt="LS Collection by Luciene Souza" width="144" height="100" className="w-28" loading="lazy" /></a><p className="mt-3 font-display text-2xl">{homeContent.slogan}</p></div>
      <nav aria-label="Navegação do rodapé"><h2 className="eyebrow mb-4">Explore</h2><ul className="grid gap-2 text-sm">{navigation.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul></nav>
      <div><h2 className="eyebrow mb-4">Atendimento</h2><ul className="grid gap-2 text-sm"><li><a href={'tel:' + contact.tel}>{contact.phone}</a></li><li><a href={whatsappUrl}>WhatsApp ↗</a></li><li><a href="/favoritos/">Favoritos</a></li><li><a href="/carrinho/">Sacola</a></li></ul></div>
    </div>
    <div className="border-t border-line"><div className="shell py-4 text-center text-xs"><a href="https://smartlocal.com.br" target="_blank" rel="noopener noreferrer">Desenvolvido por Douglas Borges - Smart Local</a></div></div>
  </footer>
}
