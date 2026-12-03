import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/bodoni-moda/wght.css'
import '@fontsource-variable/bodoni-moda/wght-italic.css'
import '@fontsource-variable/jost/wght.css'
import './styles.css'
import { App } from './App.tsx'
import { resolveRoute } from './routing.ts'

const root = document.getElementById('root')!
const url = location.pathname + location.search
if (location.search && resolveRoute(url).kind === 'catalog') {
  const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
  if (robots) robots.content = 'noindex,follow'
}
if (root.childElementCount && !(location.search && resolveRoute(url).kind === 'catalog')) hydrateRoot(root, <App url={url} />)
else createRoot(root).render(<App url={url} />)
