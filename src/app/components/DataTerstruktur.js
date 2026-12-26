// Data schema.org supaya mesin pencari mengenali jenis isi halaman. `<` diganti agar teks tidak bisa menutup tag script.
export default function DataTerstruktur({ data }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
