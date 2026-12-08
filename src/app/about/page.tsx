import { BookingCTA, EditorialQuote, PageIntro } from '../../Editorial'
import { studio } from '../../content'
import { pageMetadata } from '../../pageMetadata'

export const metadata = pageMetadata('/about', 'About', 'Get to know MADEBYSYDNEE and the studio’s focus on texture and individuality.')

export default function About() {
  return <>
    <div className="studio-section shell py-section">
      <PageIntro label="About / The studio" title="Made by Sydnee" />
      <div><p className="body-copy">{studio.about}</p><EditorialQuote quote={studio.quote} /></div>
    </div>
    <BookingCTA />
  </>
}
