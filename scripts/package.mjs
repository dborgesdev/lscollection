import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
const definitive = process.argv.includes('--release')
const sha = git('rev-parse', 'HEAD')
const branch = git('branch', '--show-current')
const clean = !git('status', '--porcelain')
if (definitive) {
  if (!clean || branch !== 'main') throw new Error('O release exige a main aprovada, sincronizada e limpa.')
  const remote = git('ls-remote', 'origin', 'refs/heads/main').split(/\s+/)[0]
  if (sha !== remote) throw new Error('O commit local não corresponde à main remota.')
  if (process.env.LS_APPROVED_SHA !== sha || process.env.SITE_INDEXABLE !== 'true' || !process.env.SITE_URL) throw new Error('Configure o SHA aprovado, SITE_URL e SITE_INDEXABLE=true.')
  const pnpm = process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm'
  for (const step of ['typecheck', 'lint', 'test', 'build']) execFileSync(pnpm, [step], { stdio: 'inherit', shell: process.platform === 'win32' })
  if (!process.env.LS_QA_DIR) throw new Error('Configure LS_QA_DIR com o diretório da Fábrica QA.')
  const cli = resolve(process.env.LS_QA_DIR, 'dist/cli.js')
  const audit = [cli, 'audit', '--project', process.cwd(), '--static-dir', 'dist', '--profile', 'release', '--config', 'qa.config.json']
  execFileSync(process.execPath, audit, { stdio: 'inherit' })
  const sitemap = readFileSync(resolve('dist', 'sitemap.xml'), 'utf8')
  const indexableRoutes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].flatMap(([, url]) => ['--route', new URL(url).pathname])
  if (!indexableRoutes.length) throw new Error('O sitemap comercial está vazio.')
  execFileSync(process.execPath, [...audit, '--check', 'seo', '--production', ...indexableRoutes], { stdio: 'inherit' })
  if (git('status', '--porcelain')) throw new Error('A árvore mudou durante o build.')
}
for (const name of ['.htaccess', 'index.html', '404.html', 'robots.txt', 'sitemap.xml']) if (!existsSync(resolve('dist', name))) throw new Error('Arquivo ausente no build: ' + name)
const version = JSON.parse(readFileSync('package.json', 'utf8')).version
const label = definitive ? 'release-' + version + '-' + sha.slice(0, 12) : 'apresentacao'
const output = resolve('artifacts', label)
mkdirSync(output, { recursive: true })
const zip = resolve(output, 'ls-collection-' + label + '.zip')
execFileSync('tar', ['-a', '-c', '-f', zip, '-C', 'dist', '.'], { stdio: 'inherit' })
const hash = createHash('sha256').update(readFileSync(zip)).digest('hex')
const manifest = { project: 'LS Collection', version, sha, branch, clean, date: new Date().toISOString(), kind: definitive ? 'release' : 'preview', files: { ['ls-collection-' + label + '.zip']: hash } }
writeFileSync(resolve(output, definitive ? 'release.json' : 'preview.json'), JSON.stringify(manifest, null, 2) + '\n')
console.log(zip)
