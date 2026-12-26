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

export function toItem(row, type) {
  return {
    id: row.id,
    type,
    title: row.nama,
    subtitle: row.subtittle || '',
    description: row.deskripsi || '',
    funfact: row.funfact || '',
    images: toImages(row.gambar_url),
    createdAt: row.created_at || '',
  }
}

// Every word of the query must appear somewhere in the item.
export function searchItems(items, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  return items.filter((item) => {
    const text = `${item.title} ${item.subtitle} ${item.description} ${item.type}`.toLowerCase()
    return words.every((word) => text.includes(word))
  })
}
