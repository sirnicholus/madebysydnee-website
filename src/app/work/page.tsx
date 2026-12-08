import { BookingCTA, GalleryGrid, PageIntro } from '../../Editorial'
import { plates } from '../../content'
import { pageMetadata } from '../../pageMetadata'

export const metadata = pageMetadata('/work', 'Work', 'View the Crown Series gallery: portraits and detail studies from MADEBYSYDNEE.')

export default function Work() {
  return <>
    <div className="gallery-section py-section"><div className="shell">
      <PageIntro label="Work / The gallery" title="Portrait studies" />
      <GalleryGrid items={plates} />
    </div></div>
    <BookingCTA />
  </>
}
