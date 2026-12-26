import test from 'node:test'
import assert from 'node:assert/strict'
import { toImages, toItem } from '../src/lib/konten.js'

test('reads every stored image format', () => {
  assert.deepEqual(toImages('a ||| b'), ['a', 'b'])
  assert.deepEqual(toImages('a,b'), ['a', 'b'])
  assert.deepEqual(toImages('["a","b"]'), ['a', 'b'])
  assert.deepEqual(toImages(null), [])
})

test('falls back to the first image', () => {
  const item = toItem({ id: 1, nama: 'x', gambar_url: 'a|||b' }, 0)
  assert.equal(item.number, '01')
  assert.equal(item.images.cta, 'a')
})
