const { chromium } = require(process.argv[2])
const assert = require('node:assert/strict')
const fs = require('node:fs/promises')
const origin = process.env.LS_TEST_ORIGIN || 'http://localhost:4173'
const product = '/produto/blazer-alfaiataria-premium/'
const artifacts = 'artifacts/browser'
const must = (condition, message) => assert.ok(condition, message)

async function run() {
  await fs.mkdir(artifacts, { recursive: true })
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    const { staticResponse } = await import('./serve.mjs')
    const openPage = async options => {
      const page = await browser.newPage(options)
      if (process.env.LS_TEST_TRANSPORT === 'intercept') {
        await page.route(origin + '/**', async route => route.fulfill(await staticResponse(route.request().url())))
      }
      return page
    }
    const errors = []
    for (const width of [320, 375, 768, 1024, 1440]) {
      const page = await openPage({ viewport: { width, height: width >= 1024 ? 900 : 812 } })
      page.on('pageerror', error => errors.push(error.message))
      await page.goto(origin, { waitUntil: 'domcontentloaded' })
      const animation = await page.locator('.hero-image').evaluate(async image => {
        const playing = image.getAnimations()[0]
        if (!playing) return null
        const initial = getComputedStyle(image).transform
        await playing.finished
        return { initial, final: getComputedStyle(image).transform }
      })
      must(animation && animation.initial !== animation.final, 'Hero should animate at ' + width)
      for (const path of ['/', product, '/loja/', '/sobre/', '/contato/']) {
        await page.goto(origin + path, { waitUntil: 'networkidle' })
        must(await page.locator('h1').count() === 1, 'Single H1 on ' + path)
        must(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Overflow on ' + path + ' at ' + width)
        if ([375, 1440].includes(width) && ['/', product].includes(path)) {
          await page.evaluate(async () => {
            const images = [...document.images]
            images.forEach(image => { image.loading = 'eager' })
            await Promise.all(images.map(image => image.decode()))
          })
          await page.screenshot({ path: artifacts + '/' + (path === '/' ? 'home' : 'produto') + '-' + width + '.png', fullPage: true })
        }
      }
      await page.close()
    }
    const page = await openPage({ viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' })
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(origin)
    must(await page.locator('.hero-image').evaluate(image => getComputedStyle(image).animationDuration === '0s'), 'Reduced motion')
    await page.getByRole('button', { name: 'Abrir menu' }).click()
    must(await page.getByRole('dialog').isVisible(), 'Mobile menu opens')
    await page.keyboard.press('Escape')
    must(!(await page.getByRole('dialog').count()), 'Escape dismisses menu')
    must(await page.getByRole('button', { name: 'Abrir menu' }).evaluate(element => element === document.activeElement), 'Focus should return to the menu button')
    await page.getByRole('button', { name: 'Abrir busca' }).click()
    await page.getByRole('searchbox').fill('blazer')
    await page.getByRole('button', { name: 'Buscar', exact: true }).click()
    await page.getByRole('heading', { name: 'Busca por “blazer”' }).waitFor()
    must(page.url().includes('q=blazer'), 'Search query in URL')
    await page.getByRole('button', { name: 'Filtros e ordenação' }).click()
    await page.getByLabel('Cor').last().selectOption('Preto')
    await page.getByRole('button', { name: 'Aplicar filtros' }).last().click()
    must(page.url().includes('a.cor=Preto'), 'Catalog filter in URL')
    await page.goto(origin + product)
    await page.getByRole('button', { name: 'Próxima foto' }).click()
    must(await page.getByRole('button', { name: 'Mostrar foto 2' }).getAttribute('aria-pressed') === 'true', 'Gallery advances')
    await page.getByRole('button', { name: 'Ampliar foto do produto' }).click()
    must(await page.getByRole('dialog', { name: 'Foto ampliada' }).isVisible(), 'Zoom opens')
    await page.keyboard.press('Escape')
    await page.getByRole('button', { name: 'Preto', exact: true }).click()
    await page.getByRole('button', { name: 'GG', exact: true }).click()
    must(await page.getByText('Variação esgotada').isVisible(), 'Sold-out variant messaging')
    must(await page.getByRole('button', { name: 'Adicionar à sacola' }).isDisabled(), 'Sold-out variant cannot be added')
    await page.getByRole('button', { name: 'M', exact: true }).click()
    await page.getByRole('button', { name: 'Bege', exact: true }).click()
    must(await page.getByRole('button', { name: 'GG', exact: true }).getAttribute('aria-disabled') === 'true', 'Nonexistent combination')
    must(await page.getByText(/299,90/).count() > 0, 'Variant price updates')
    await page.getByRole('button', { name: 'Favoritar: Blazer Alfaiataria Premium' }).click()
    await page.getByRole('button', { name: 'Adicionar à sacola' }).click()
    await page.getByRole('dialog', { name: 'Sua sacola' }).getByRole('link', { name: 'Ver sacola' }).click()
    await page.getByRole('combobox').selectOption('2')
    await page.getByLabel('Calcule o frete estimado').fill('06700-453')
    await page.getByRole('button', { name: 'Calcular' }).click()
    await page.getByText('Entrega padrão · Grátis').waitFor()
    await page.getByRole('button', { name: 'Finalizar compra' }).click()
    await page.getByText('A finalização da compra ainda não está disponível.').waitFor()
    await page.reload()
    await page.getByRole('combobox').waitFor()
    must(await page.getByRole('combobox').inputValue() === '2', 'Cart persists across reload')
    await page.getByRole('button', { name: 'Remover Blazer Alfaiataria Premium' }).click()
    await page.getByText('Sua sacola está vazia.').waitFor()
    await page.goto(origin + '/favoritos/')
    await page.getByRole('button', { name: 'Remover dos favoritos: Blazer Alfaiataria Premium' }).waitFor()
    await page.close()
    assert.deepEqual(errors, [])
    const noJs = await openPage({ javaScriptEnabled: false })
    for (const [path, title, status] of [
      ['/', 'A elegância de ser você.', 200], ['/categoria/blazers/', 'Blazers', 200],
      [product, 'Blazer Alfaiataria Premium', 200], ['/produto/inexistente/', 'Página não encontrada', 404],
    ]) {
      const response = await noJs.goto(origin + path)
      assert.equal(response.status(), status)
      must(await noJs.getByRole('heading', { name: title, exact: true }).isVisible(), 'HTML should present ' + title)
      must(/^https?:\/\//.test(await noJs.locator('meta[property="og:image"]').getAttribute('content')), 'Absolute OG image')
      assert.equal(await noJs.locator('link[rel=canonical]').count(), status === 404 ? 0 : 1)
    }
    await noJs.getByRole('link', { name: 'Voltar à loja' }).click()
    await noJs.getByRole('heading', { level: 1, name: 'Loja de moda feminina' }).waitFor()
    console.log('Playwright: 5 viewports, motion, teclado, busca, filtro, galeria, compra, favoritos, frete e HTML sem JavaScript.')
  } finally { await browser.close() }
}
run().catch(error => { console.error(error); process.exitCode = 1 })
