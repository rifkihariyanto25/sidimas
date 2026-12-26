import { SITUS } from '@/lib/seo'

export default function robots() {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITUS}/sitemap.xml` }
}
