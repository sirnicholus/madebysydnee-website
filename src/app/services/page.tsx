import { BookingCTA, PageIntro, ServiceCard } from '../../Editorial'
import { studio } from '../../content'
import { pageMetadata } from '../../pageMetadata'

export const metadata = pageMetadata('/services', 'Services', 'Browse the style scrolls and ask the studio about the service you have in mind.')

export default function Services() {
  return <>
    <div className="shell py-section">
      <PageIntro label="Services / The studio" title="The style scrolls" />
      <div className="service-list">
        {studio.services.length ? studio.services.map((service, i) =>
          <ServiceCard key={service.title} {...service} number={String(i + 1).padStart(2, '0')} />)
          : <ServiceCard number="01" title="Service inquiries" cta="Ask the studio" href="/contact" />}
      </div>
    </div>
    <BookingCTA />
  </>
}
