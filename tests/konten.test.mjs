import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { toImages, searchItems, searchNear, ringkasan, deskripsiPencarian } from '../src/lib/konten.js'
import { KONTEN } from '../src/lib/data-konten.js'
import { TITIK } from '../src/lib/peta.js'
import { TYPES } from '../src/lib/kategori.js'

test('toImages reads every stored format', () => {
  assert.deepEqual(toImages(null), [])
  assert.deepEqual(toImages('a.jpg'), ['a.jpg'])
  assert.deepEqual(toImages('a.jpg|||b.jpg'), ['a.jpg', 'b.jpg'])
  assert.deepEqual(toImages('a.jpg, b.jpg'), ['a.jpg', 'b.jpg'])
  assert.deepEqual(toImages('["a.jpg","b.jpg"]'), ['a.jpg', 'b.jpg'])
})

test('searchItems needs every word, in any field and any case', () => {
  const ids = (query) => searchItems(KONTEN, query).map((item) => item.id)
  assert.equal(ids('  ').length, KONTEN.length)
  assert.deepEqual(ids('CILONGOK curug'), ['curug-cipendok'])
  assert.deepEqual(ids('kuliner mendo'), ['mendoan'])
  assert.deepEqual(ids('curug tempe'), [])
  assert.deepEqual(ids('getuk'), ['gethuk-goreng'])
  assert.deepEqual(searchNear(KONTEN, 'mendoan enak di').map((item) => item.id), ['mendoan'])
  assert.deepEqual(searchNear(KONTEN, 'xyz'), [])
})

test('every entry has a unique address, a source, and photos that exist with alt text', () => {
  assert.equal(new Set(KONTEN.map((item) => item.id)).size, KONTEN.length)
  for (const { id, type, title, subtitle, description, sumber, images } of KONTEN) {
    assert.ok(TYPES.includes(type) && title && subtitle && description && sumber.length, id)
    for (const { src, alt } of images) assert.ok(alt && existsSync(`public${src}`), `${id}: ${src}`)
  }
})

test('setiap tempat wisata ada di tepat satu titik peta, dan semua isi titik dikenal', () => {
  const isi = TITIK.flatMap((titik) => titik.isi)
  assert.equal(new Set(isi).size, isi.length)
  assert.deepEqual(isi.filter((id) => !KONTEN.some((item) => item.id === id)), [])
  assert.deepEqual(KONTEN.filter((item) => item.type === 'wisata' && !isi.includes(item.id)).map((item) => item.id), [])
})

test('ringkasan berisi kalimat utuh dan cukup pendek untuk hasil pencarian', () => {
  assert.equal(ringkasan('Satu. Dua dua.\n\nTiga tiga tiga.', 15), 'Satu. Dua dua.')
  for (const item of KONTEN) {
    const teks = deskripsiPencarian(item)
    assert.ok(teks.endsWith('.') && teks.length >= 50 && teks.length <= 170, `${item.id}: ${teks.length} ${teks}`)
  }
})
