// Publish only supplied, approved services, quotes, and account URLs here.
export const studio = {
  about: 'An independent hair studio with a focus on texture and individuality. The Crown Series looks closer at the details that make a look your own.',
  privacy: 'Your name, email, and message are saved by the studio to respond to your request. Please leave sensitive personal details out of your inquiry.',
  /** @type {{title: string, summary?: string, metadata?: string[], cta?: string}[]} */
  services: [],
  /** @type {{approved: boolean, text: string, attribution?: string} | null} */
  quote: null,
  /** @type {{label: string, href: string}[]} */
  socialLinks: [],
  legalLinks: [{ label: 'Policies', href: '/policies' }, { label: 'Privacy', href: '/privacy' }],
}

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
]

export const heroPhotos = [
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

// Add portfolio photos here without changing the two home portraits.
export const plates = [
  {
    src: '/images/work-loc-parting.webp',
    alt: 'Dark locs lifted to reveal a row of neatly parted roots at the back of the head.',
    title: 'The crown portrait',
    category: 'Portrait',
    width: 620,
    height: 636,
  },
  {
    src: '/images/work-auburn-loc-ponytail.webp',
    alt: 'Side view of auburn locs gathered into a high ponytail, with geometric parts above the ear.',
    title: 'A study in texture',
    category: 'Detail',
    width: 805,
    height: 876,
  },
]
