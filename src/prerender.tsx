import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { renderToString } from 'react-dom/server'
import { App } from './App.tsx'
import { pagePaths, resolveRoute, routeHref } from './routing.ts'

const dist = resolve('dist')
const template = await readFile(resolve(dist, 'index.html'), 'utf8')
const site = new URL(process.env.SITE_URL || 'http://localhost:4173')
if (!['http:', 'https:'].includes(site.protocol) || site.pathname !== '/' || site.search || site.hash || site.username || site.password) {
  throw new Error('SITE_URL deve indicar somente a origem HTTP(S) do site.')
}
const indexable = process.env.SITE_INDEXABLE === 'true'
if (indexable && (!process.env.SITE_URL || site.protocol !== 'https:' || site.hostname === 'localhost')) {
  throw new Error('Configure SITE_URL com o domínio HTTPS confirmado para ativar a indexação.')
}

const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const absolute = (path: string) => new URL(path, site).href
const sitemap: string[] = []
for (const path of [...pagePaths, '/404']) {
  const route = resolveRoute(path)
  const canonical = absolute(routeHref(path))
  const robots = indexable && !('private' in route && route.private) ? 'index,follow' : 'noindex,follow'
  const title = route.kind === 'home' ? route.title : route.title + ' | LS Collection'
  const image = absolute(route.kind === 'product' ? route.product.images[0].url : '/photos/social.jpg')
  const tags = [
    '<title>' + escape(title) + '</title>',
    '<meta name="description" content="' + escape(route.description) + '">',
    '<meta name="robots" content="' + robots + '">',
    ...(route.kind === 'missing' ? [] : ['<link rel="canonical" href="' + escape(canonical) + '">']),
    '<link rel="icon" type="image/png" href="/brand/favicon.png">',
    ...Object.entries({ 'og:type': 'website', 'og:locale': 'pt_BR', 'og:site_name': 'LS Collection', 'og:title': title, 'og:description': route.description, 'og:image': image, ...(route.kind === 'missing' ? {} : { 'og:url': canonical }) })
      .map(([key, value]) => '<meta property="' + key + '" content="' + escape(value) + '">'),
    ...Object.entries({ 'twitter:card': 'summary_large_image', 'twitter:title': title, 'twitter:description': route.description, 'twitter:image': image })
      .map(([key, value]) => '<meta name="' + key + '" content="' + escape(value) + '">'),
    ...(route.kind === 'home' ? [
      '<link rel="preload" as="image" href="/photos/hero-mobile.webp" media="(max-width:639px)">',
      '<link rel="preload" as="image" href="/photos/hero.webp" imagesrcset="/photos/hero-960.webp 960w, /photos/hero.webp 1600w" imagesizes="100vw" media="(min-width:640px)">',
    ] : []),
  ]
  if (robots === 'index,follow') sitemap.push(canonical)
  const directory = resolve(dist, '.' + path)
  if (route.kind !== 'missing') await mkdir(directory, { recursive: true })
  const file = route.kind === 'missing' ? resolve(dist, '404.html') : resolve(directory, 'index.html')
  await writeFile(file, template.replace('<!--metadata-->', () => tags.join('\n')).replace('<!--app-->', () => renderToString(<App url={path} />)))
}
await writeFile(resolve(dist, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + sitemap.map(url => '<url><loc>' + escape(url) + '</loc></url>').join('') + '</urlset>\n')
await writeFile(resolve(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n' + (indexable ? 'Sitemap: ' + absolute('/sitemap.xml') + '\n' : ''))
console.log('HTML estático gravado para ' + pagePaths.length + ' rotas e página 404.')
