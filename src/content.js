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
    src: '/images/hero-sydnee.webp',
    alt: 'Sydnee with shoulder-length dark curls against a pale cream backdrop.',
    title: 'The crown portrait',
    category: 'Portrait',
    width: 806,
    height: 796,
  },
  {
    src: '/images/hero-loc-detail.webp',
    alt: 'Black-and-white close-up of a hand lifting thick locs to show the geometric parting at the crown.',
    title: 'A study in texture',
    category: 'Detail',
    width: 459,
    height: 459,
  },
]

// Append new photos in upload order. GalleryItem numbers each Fig. from its position.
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
  {
    src: '/images/work-high-ponytail-profile.webp',
    alt: 'Side profile of dark locs swept into a high ponytail, with narrow rows above the ear and one loc framing the face.',
    title: 'The high ponytail',
    category: 'Portrait',
    width: 806,
    height: 770,
  },
  {
    src: '/images/work-high-ponytail-back.webp',
    alt: 'Rear view of the high ponytail, showing thick locs falling from the crown to the nape.',
    title: 'Gathered at the crown',
    category: 'Detail',
    width: 710,
    height: 775,
  },
  {
    src: '/images/work-crossed-parts-overhead.webp',
    alt: 'Overhead view of locs crossing between geometric parts and ending in loose curls.',
    title: 'Crossing lines',
    category: 'Detail',
    width: 720,
    height: 710,
  },
  {
    src: '/images/work-crossed-parts-curls.webp',
    alt: 'Side and back view of the crisscross pattern, with loose dark curls gathered at the nape.',
    title: 'The curl finish',
    category: 'Portrait',
    width: 636,
    height: 808,
  },
  {
    src: '/images/work-honey-tips-overhead.webp',
    alt: 'Overhead view of a straight center part with paired rows of dark locs and honey-colored ends.',
    title: 'Down the center',
    category: 'Detail',
    width: 668,
    height: 778,
  },
  {
    src: '/images/work-honey-tips-profile.webp',
    alt: 'Three-quarter rear view of dark locs swept back into rounded honey-colored tips above an orange collar.',
    title: 'Honey-tipped locs',
    category: 'Portrait',
    width: 704,
    height: 682,
  },
  {
    src: '/images/work-honey-tips-back.webp',
    alt: 'Back view of the parted rows converging above the nape, where golden loc tips curl outward.',
    title: 'The rear detail',
    category: 'Detail',
    width: 777,
    height: 754,
  },
  {
    src: '/images/work-auburn-row-detail.webp',
    alt: 'Close-up of parallel twists and clean parts above the ear, leading into an auburn loc ponytail.',
    title: 'Auburn in detail',
    category: 'Detail',
    width: 801,
    height: 817,
  },
]
