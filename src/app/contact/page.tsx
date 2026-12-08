import Link from 'next/link'
import { PageIntro } from '../../Editorial'
import { InquiryForm } from '../../InquiryForm'
import { pageMetadata } from '../../pageMetadata'

export const metadata = pageMetadata('/contact', 'Contact', 'Send a private inquiry about a service or booking to MADEBYSYDNEE.')

export default function Contact() {
  return <div className="shell contact-page py-section">
    <div><PageIntro label="Contact / Inquiry desk" title="Contact the studio" copy="Tell us what you have in mind. All fields are required." />
      <Link href="/privacy" className="text-link">How we use your inquiry</Link>
    </div>
    <InquiryForm />
  </div>
}
