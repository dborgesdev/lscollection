import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(process.env.STATIC_DIR || 'dist')
const port = Number(process.env.PORT || 4173)
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.xml': 'application/xml', '.txt': 'text/plain' }
export async function staticResponse(requestUrl) {
  try {
    const url = new URL(requestUrl, 'http://localhost')
    let file = resolve(root, '.' + decodeURIComponent(url.pathname))
    if ((file !== root && !file.startsWith(root + sep)) || url.pathname.split('/').some(part => part.startsWith('.'))) {
      return { status: 404 }
    }
    const entry = await stat(file).catch(() => undefined)
    if (entry?.isDirectory()) {
      if (!url.pathname.endsWith('/')) {
        return { status: 301, headers: { Location: url.pathname + '/' + url.search } }
      }
      file = resolve(file, 'index.html')
    }
    let body = await readFile(file).catch(() => undefined)
    let status = 200
    if (!body) {
      status = 404
      file = resolve(root, '404.html')
      body = await readFile(file)
    }
    const headers = { 'Content-Type': mime[extname(file)] ?? 'application/octet-stream' }
    if (url.search && /^\/(loja|categoria|colecao)(\/|$)/.test(url.pathname)) headers['X-Robots-Tag'] = 'noindex, follow'
    return { status, headers, body }
  } catch { return { status: 400 } }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  createServer(async (request, response) => {
    const { status, headers, body } = await staticResponse(request.url)
    response.writeHead(status, headers).end(request.method === 'HEAD' ? undefined : body)
  }).listen(port, '127.0.0.1', () => console.log('Prévia estática em http://localhost:' + port))
}
