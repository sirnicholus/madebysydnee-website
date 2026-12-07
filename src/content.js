// Publish only supplied, approved services, quotes, and account URLs here.
export const studio = {
  services: [],
  quote: null,
  socialLinks: [],
  legalLinks: [{ label: 'Inquiry privacy', href: '#privacy' }],
}

export const navigation = [
  { label: 'Home', id: 'home' },
  { label: 'Services', id: 'services' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Studio', id: 'studio' },
]

export const plates = [
  {
    src: '/images/crown-portrait.webp',
    alt: 'Portrait of a woman wearing long, dark locs with warm brown highlights and layered gold necklaces.',
    title: 'The crown portrait',
    category: 'Portrait',
    width: 308,
    height: 316,
  },
  {
    src: '/images/crown-detail.webp',
    alt: 'Black-and-white detail of layered locs framing one eye and the cheek.',
    title: 'A study in texture',
    category: 'Detail',
    width: 170,
    height: 185,
  },
]
