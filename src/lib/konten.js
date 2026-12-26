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

// `kataLain` holds other spellings people type, such as "getuk" for gethuk.
const textOf = (item) => `${item.title} ${item.subtitle} ${item.description} ${item.type} ${item.kataLain || ''}`.toLowerCase()
const wordsOf = (query) => query.toLowerCase().split(/\s+/).filter(Boolean)

// Every word of the query must appear somewhere in the item.
export const searchItems = (items, query) =>
  items.filter((item) => wordsOf(query).every((word) => textOf(item).includes(word)))

// For when nothing matches: items whose name has at least one of the words. Short words like "di" match too much.
export const searchNear = (items, query) =>
  items.filter((item) => wordsOf(query).some((word) => word.length > 2 && `${item.title} ${item.kataLain || ''}`.toLowerCase().includes(word)))
