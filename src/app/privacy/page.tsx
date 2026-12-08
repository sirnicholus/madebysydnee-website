import Link from 'next/link'
import { PageIntro } from '../../Editorial'
import { studio } from '../../content'
import { pageMetadata } from '../../pageMetadata'

export const metadata = pageMetadata('/privacy', 'Privacy', 'Read how the studio uses the information you send through its inquiry form.')

export default function Privacy() {
  return <div className="shell py-section">
    <PageIntro label="Studio / Privacy" title="Inquiry privacy" copy={studio.privacy} />
    <div className="page-actions"><Link href="/contact" className="text-link">Go to the inquiry form ↗</Link></div>
  </div>
}
