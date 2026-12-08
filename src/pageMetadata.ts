import type { Metadata } from 'next'

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = process.env.NEXT_PUBLIC_SITE_URL && new URL(path, process.env.NEXT_PUBLIC_SITE_URL).href
  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    ...(url && { alternates: { canonical: url } }),
    openGraph: { type: 'website', siteName: 'MADEBYSYDNEE', title, description, ...(url && { url }) },
  }
}
