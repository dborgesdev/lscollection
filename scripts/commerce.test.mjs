import { test } from 'node:test'
import assert from 'node:assert/strict'
import { canBuy, money, selectedVariation } from '../src/commerce.ts'
import { cartService, catalog, filteredProducts, shipping } from '../src/services.ts'
import { resolveRoute } from '../src/routing.ts'

test('distinguishes stock, missing combinations and variation prices', () => {
  const blazer = catalog.bySlug('blazer-alfaiataria-premium')
  assert.equal(selectedVariation(blazer, { cor: 'Bege' }), undefined)
  assert.equal(selectedVariation(blazer, { cor: 'Bege', tamanho: 'GG' }), undefined)
  assert.equal(canBuy(selectedVariation(blazer, { cor: 'Preto', tamanho: 'GG' })), false)
  assert.equal(selectedVariation(blazer, { cor: 'Bege', tamanho: 'M' }).price.amountMinor, 29990)
})
test('uses the most specific compatible option before a wildcard', () => {
  const product = catalog.bySlug('blazer-alfaiataria-premium')
  const exact = selectedVariation(product, { cor: 'Preto', tamanho: 'M' })
  const wildcard = { ...exact, id: 'wildcard', attributes: { cor: '', tamanho: 'M' } }
  assert.equal(selectedVariation({ ...product, variations: [wildcard, exact] }, { cor: 'Preto', tamanho: 'M' }).id, exact.id)
})
test('reconciles cart prices, applies stock limits and removes by key', () => {
  const blazer = catalog.bySlug('blazer-alfaiataria-premium')
  const selection = { cor: 'Preto', tamanho: 'M' }
  const initial = cartService.add([], blazer, selection, 3)
  const next = cartService.add(initial, blazer, selection, 3)
  assert.equal(next[0].quantity, 5)
  assert.equal(cartService.read([{ ...next[0], unitPrice: money(1) }]).subtotal.amountMinor, 144950)
  assert.deepEqual(cartService.update(next, next[0].key, 0), [])
  assert.equal(cartService.add([], blazer, { cor: 'Preto', tamanho: 'GG' }, 1).length, 0)
})
test('supports simple, promotional and completely sold-out products', () => {
  const simple = catalog.bySlug('colete-alfaiataria-lina')
  assert.equal(cartService.add([], simple, {}, 1).length, 1)
  assert.equal(catalog.bySlug('saia-midi-aurora').variations[0].salePrice.amountMinor, 17990)
  assert.equal(catalog.bySlug('vestido-midi-noite').purchasable, false)
})
test('filters variants and computes shipping consistently across the threshold', () => {
  assert.equal(filteredProducts(catalog.list(), new URLSearchParams('q=CALCA')).some(product => product.id === 'calca'), true)
  assert.equal(filteredProducts(catalog.list(), new URLSearchParams('q=blazer&a.cor=Bege&a.tamanho=GG')).length, 0)
  assert.equal(shipping.quote('06700-453', money(39899)).price.amountMinor, 1590)
  assert.equal(shipping.quote('06700-453', money(39900)).price.amountMinor, 0)
  assert.equal(shipping.quote('123', money(0)), undefined)
})
test('resolves category, collection, product and unknown URLs', () => {
  assert.equal(resolveRoute('/categoria/calcas/').kind, 'catalog')
  assert.equal(resolveRoute('/colecao/ls-exclusive/').kind, 'catalog')
  assert.equal(resolveRoute('/produto/blazer-alfaiataria-premium/').kind, 'product')
  assert.equal(resolveRoute('/produto/ausente/').kind, 'missing')
})
