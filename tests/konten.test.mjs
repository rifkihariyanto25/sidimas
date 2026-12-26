import test from 'node:test'
import assert from 'node:assert/strict'
import { toImages, toItem, searchItems } from '../src/lib/konten.js'

test('toImages reads every stored format', () => {
  assert.deepEqual(toImages(null), [])
  assert.deepEqual(toImages('a.jpg'), ['a.jpg'])
  assert.deepEqual(toImages('a.jpg|||b.jpg'), ['a.jpg', 'b.jpg'])
  assert.deepEqual(toImages('a.jpg, b.jpg'), ['a.jpg', 'b.jpg'])
  assert.deepEqual(toImages('["a.jpg","b.jpg"]'), ['a.jpg', 'b.jpg'])
})

test('toItem fills empty columns', () => {
  const item = toItem({ id: 1, nama: 'Curug', deskripsi: null, gambar_url: null }, 'wisata')
  assert.equal(item.title, 'Curug')
  assert.equal(item.description, '')
  assert.deepEqual(item.images, [])
})

test('searchItems needs every word, in any field and any case', () => {
  const items = [
    toItem({ id: 1, nama: 'Curug Cipendok', deskripsi: 'Air terjun di Cilongok' }, 'wisata'),
    toItem({ id: 2, nama: 'Mendoan', deskripsi: 'Tempe goreng' }, 'kuliner'),
  ]
  const ids = (query) => searchItems(items, query).map((item) => item.id)
  assert.deepEqual(ids('  '), [1, 2])
  assert.deepEqual(ids('CILONGOK curug'), [1])
  assert.deepEqual(ids('kuliner'), [2])
  assert.deepEqual(ids('curug tempe'), [])
})
