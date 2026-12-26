// Panel admin tidak perlu muncul di hasil pencarian.
export const metadata = { title: 'Admin', alternates: { canonical: null }, robots: { index: false, follow: false } }

export default function AdminLayout({ children }) {
  return children
}
