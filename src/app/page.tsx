import Link from 'next/link'
import { EditorialHero, StudioBand } from '../Editorial'
import { LegacySectionLinks } from '../LegacySectionLinks'
import { pageMetadata } from '../pageMetadata'

export const metadata = pageMetadata('/', 'MADEBYSYDNEE — Fix Your Crown', 'Explore The Crown Series, get to know the studio, and inquire about your next ritual.')

export default function Home() {
  return <>
    <LegacySectionLinks />
    <EditorialHero />
    <StudioBand />
    <nav className="shell home-index" aria-label="Explore the studio">
      <Link href="/services"><span className="eyebrow">01 / Services</span>The styling index ↗</Link>
      <Link href="/work"><span className="eyebrow">02 / Work</span>Portrait studies ↗</Link>
      <Link href="/about"><span className="eyebrow">03 / About</span>Made by Sydnee ↗</Link>
    </nav>
  </>
}
