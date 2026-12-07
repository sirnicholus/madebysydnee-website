import { StrictMode, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { SiteHeader, EditorialHero, StudioBand, SectionIntro, ServiceCard, GalleryGrid, EditorialQuote, BookingCTA, SiteFooter } from './Editorial.jsx'
import { InquiryForm } from './InquiryForm.jsx'
import { plates, studio } from './content.js'
import './site.css'

function App() {
  const dialog = useRef(null)
  const book = () => dialog.current.showModal()
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <SiteHeader onBook={book} />
    <main id="main">
      <EditorialHero onBook={book} />
      <StudioBand />
      <section id="services" aria-labelledby="services-title" className="shell py-section">
        <SectionIntro label="01 / Studio services" title="The ritual index" id="services-title" />
        <div className="service-list">
          {studio.services.length ? studio.services.map((service, i) => <ServiceCard key={service.title} {...service} number={String(i + 1).padStart(2, '0')} onBook={book} />) :
            <ServiceCard number="01" title="Service inquiries" cta="Ask the studio" onBook={book} />}
        </div>
      </section>
      <section id="gallery" aria-labelledby="gallery-title" className="gallery-section py-section"><div className="shell">
        <SectionIntro label="02 / The gallery" title="Portrait studies" id="gallery-title" />
        <GalleryGrid items={plates} />
      </div></section>
      <section id="studio" aria-labelledby="studio-title" className="studio-section shell py-section">
        <SectionIntro label="03 / The studio" title="Made by Sydnee" id="studio-title" />
        <p className="body-copy">An independent hair studio with a focus on texture and individuality. The Crown Series looks closer at the details that make a look your own.</p>
        <EditorialQuote quote={studio.quote} />
      </section>
      <BookingCTA onBook={book} />
    </main>
    <SiteFooter />
    <InquiryForm dialogRef={dialog} />
  </>
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
