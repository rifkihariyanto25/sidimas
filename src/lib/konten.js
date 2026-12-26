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

// Every word of the query must appear somewhere in the item.
export function searchItems(items, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  return items.filter((item) => {
    const text = `${item.title} ${item.subtitle} ${item.description} ${item.type}`.toLowerCase()
    return words.every((word) => text.includes(word))
  })
}
