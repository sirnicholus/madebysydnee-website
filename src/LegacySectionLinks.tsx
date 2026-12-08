'use client'

import { useEffect } from 'react'

const destinations: Record<string, string> = {
  '#studio': '/about', '#services': '/services', '#gallery': '/work', '#privacy': '/privacy',
}

// Fragments are not sent to the server. Keep old shared homepage links useful.
export function LegacySectionLinks() {
  useEffect(() => {
    const redirect = () => {
      const path = destinations[location.hash]
      if (path) location.replace(path + location.search)
    }
    redirect()
    window.addEventListener('hashchange', redirect)
    return () => window.removeEventListener('hashchange', redirect)
  }, [])
  return null
}
