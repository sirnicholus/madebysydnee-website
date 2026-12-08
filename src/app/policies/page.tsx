import Link from 'next/link'
import { PageIntro } from '../../Editorial'
import { pageMetadata } from '../../pageMetadata'

export const metadata = pageMetadata('/policies', 'Policies', 'Find studio policy information and ask a question before booking.')

export default function Policies() {
  return <div className="shell py-section">
    <PageIntro label="Studio / Policies" title="Studio policies" copy="Studio policies haven’t been published yet. If you have a question before booking, ask the studio." />
    <div className="page-actions"><Link href="/contact" className="text-link">Ask about a policy ↗</Link></div>
  </div>
}
