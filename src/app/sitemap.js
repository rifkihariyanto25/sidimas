import { KONTEN } from '@/lib/data-konten'
import { TYPES } from '@/lib/kategori'
import { SITUS } from '@/lib/seo'

export default function sitemap() {
  return [
    ...['', ...TYPES.map((type) => `/${type}`), '/cari'].map((path) => ({ url: SITUS + path })),
    ...KONTEN.map(({ type, id, images }) => ({ url: `${SITUS}/${type}/${id}`, images: images.map(({ src }) => SITUS + src) })),
  ]
}
