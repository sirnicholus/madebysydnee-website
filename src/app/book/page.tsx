import Link from 'next/link'
import { PageIntro } from '../../Editorial'
import { Arrow } from '../../Marks'
import { pageMetadata } from '../../pageMetadata'

export const metadata = pageMetadata('/book', 'Book', 'Find the booking handoff or send the studio an inquiry about your next ritual.')

export default function Book() {
  const raw = process.env.NEXT_PUBLIC_BOOKING_URL
  const provider = raw && URL.canParse(raw) && new URL(raw).protocol === 'https:' ? raw : null
  return <div className="shell py-section">
    <PageIntro label="Book / The ritual desk" title="Book your ritual" copy={provider
      ? 'Continue to the booking provider to arrange your visit.'
      : 'Tell the studio what you have in mind. Sending an inquiry does not reserve an appointment.'} />
    <div className="page-actions">
      {provider ? <a className="book-button" href={provider}>Continue to booking <Arrow /></a>
        : <Link className="book-button" href="/contact">Send an inquiry <Arrow /></Link>}
      <Link className="text-link" href="/policies">Studio policies</Link>
    </div>
  </div>
}
