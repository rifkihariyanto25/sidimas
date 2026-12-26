// gambar_url holds one address, several joined with "|||" or ",", or a JSON array.
export function toImages(value) {
  if (!value) return []
  if (value.startsWith('[')) {
    try {
      return JSON.parse(value)
    } catch {
      return [value]
    }
  }
  const separator = value.includes('|||') ? '|||' : ','
  return value.split(separator).map((url) => url.trim()).filter(Boolean)
}

export function toItem(row, index) {
  const sliderImages = toImages(row.gambar_url)
  const image = (i) => sliderImages[i] || sliderImages[0] || ''
  return {
    id: row.id,
    number: String(index + 1).padStart(2, '0'),
    title: row.nama,
    subtitle: row.subtittle || '',
    description: row.deskripsi || '',
    sliderImages,
    images: { diamond: image(2), cta: image(3) },
    ctaTitle: 'Taukah Kamu?',
    ctaDescription: row.funfact || row.deskripsi?.substring(0, 100) || '',
  }
}
