import { Drawers } from './components/Drawers.tsx'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { Catalog } from './routes/Catalog.tsx'
import { Home } from './routes/Home.tsx'
import { ProductPage } from './routes/ProductPage.tsx'
import { About } from './routes/About.tsx'
import { CartPage } from './routes/CartPage.tsx'
import { Contact } from './routes/Contact.tsx'
import { Favorites } from './routes/Favorites.tsx'
import { Missing } from './routes/Missing.tsx'
import { resolveRoute } from './routing.ts'
import { StoreProvider } from './store.tsx'

function Page({ url }: { url: string }) {
  const route = resolveRoute(url)
  switch (route.kind) {
    case 'home': return <Home />
    case 'catalog': return <Catalog route={route} search={new URL(url, 'https://local.invalid').search} />
    case 'product': return <ProductPage product={route.product} />
    case 'about': return <About />
    case 'contact': return <Contact />
    case 'cart': return <CartPage />
    case 'favorites': return <Favorites />
    case 'missing': return <Missing />
  }
}
export function App({ url }: { url: string }) {
  return <StoreProvider>
    <Header path={resolveRoute(url).path} />
    <main id="conteudo" tabIndex={-1} className="min-h-[44vh]"><Page url={url} /></main>
    <Footer />
    <Drawers />
  </StoreProvider>
}
